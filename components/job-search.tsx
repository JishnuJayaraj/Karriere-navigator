"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Search, CheckCircle2 } from "lucide-react"
import type { Job } from "./career-canvas"
import { searchJobs } from "@/app/actions"

interface JobSearchProps {
  onJobSelect: (job: Job | null) => void
  onComplete?: () => void
}

export function JobSearch({ onJobSelect, onComplete }: JobSearchProps) {
  const [query, setQuery] = useState("")
  const [suggestions, setSuggestions] = useState<Job[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim().length < 2) {
        setSuggestions([])
        setIsLoading(false)
        return
      }

      const fetchSuggestions = async () => {
        setIsLoading(true)
        try {
          const results = await searchJobs(query);
          // Transform the results to match the Job type
          const transformedResults = results.map(item => ({
            de: item.de,
            en: item.de, // Use German title as English title for now
            skills: [] // Initialize with empty skills array
          }));
          setSuggestions(transformedResults);
        } catch (error) {
          console.error("Failed to fetch job suggestions:", error);
          setSuggestions([]); 
        } finally {
          setIsLoading(false)
        }
      };

      fetchSuggestions();
    }, 300); 

    return () => clearTimeout(timer) 
  }, [query])

  const handleSelectJob = (job: Job) => {
    setSelectedJob(job)
    setQuery(job.de)
    setShowSuggestions(false)
    onJobSelect(job)
    if (onComplete) {
      onComplete()
    }
  }

  const handleInputFocus = () => {
    if (query.trim().length >= 2) {
      setShowSuggestions(true)
    }
  }

  return (
    <div className="relative">
      <div className="relative">
        <Input
          ref={inputRef}
          type="text"
          placeholder="Geben Sie Ihren aktuellen Beruf ein..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setShowSuggestions(true)
            if (selectedJob && e.target.value !== selectedJob.de) {
              setSelectedJob(null)
              onJobSelect(null)
            }
          }}
          onFocus={handleInputFocus}
          className={`pl-10 py-6 h-auto text-lg bg-white/10 dark:bg-slate-800/20 border-white/20 dark:border-slate-700/50 rounded-xl transition-all duration-200 text-white placeholder:text-white/50 focus:bg-white/20 focus:border-brand-500/50 ${
            selectedJob ? "pr-10 border-brand-500/70" : ""
          }`}
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50" />

        {selectedJob && <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-brand-500" />}
      </div>

      <AnimatePresence>
        {showSuggestions && query.trim().length >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute z-10 mt-1 w-full bg-slate-800/90 backdrop-blur-md rounded-xl shadow-lg border border-white/10 overflow-hidden"
          >
            {isLoading ? (
              <div className="p-4 text-center text-white/70">
                <div className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-white/30 border-t-brand-400 mr-2"></div>
                Suche läuft...
              </div>
            ) : suggestions.length > 0 ? (
              <ul className="max-h-60 overflow-auto py-1 scrollbar-thin">
                {suggestions.map((job, index) => (
                  <motion.li
                    key={job.de}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2, delay: index * 0.03 }}
                    onClick={() => handleSelectJob(job)}
                    className="px-4 py-3 hover:bg-brand-500/20 cursor-pointer text-white/90 transition-colors"
                  >
                    {job.de}
                  </motion.li>
                ))}
              </ul>
            ) : (
              <div className="p-4 text-center text-white/70">Keine passenden Berufe gefunden</div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
