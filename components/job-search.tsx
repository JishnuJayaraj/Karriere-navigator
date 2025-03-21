"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Input } from "@/components/input"
import { Search, CheckCircle2 } from "lucide-react"
import type { Job } from "./career-canvas"
import jobsData from "@/data/jobs.json"

interface JobSearchProps {
  onJobSelect: (job: Job | null) => void
}

export function JobSearch({ onJobSelect }: JobSearchProps) {
  const [query, setQuery] = useState("")
  const [suggestions, setSuggestions] = useState<Job[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([])
      return
    }

    setIsLoading(true)

    // Simulate API call with the JSON data
    const timer = setTimeout(() => {
      const filtered = jobsData.filter((job) => job.de.toLowerCase().includes(query.toLowerCase()))
      setSuggestions(filtered)
      setIsLoading(false)
    }, 300)

    return () => clearTimeout(timer)
  }, [query])

  const handleSelectJob = (job: Job) => {
    setSelectedJob(job)
    setQuery(job.de)
    setShowSuggestions(false)
    onJobSelect(job)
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
          className={`pl-10 py-6 h-auto text-lg bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl transition-all duration-200 ${
            selectedJob ? "pr-10 border-green-500 dark:border-green-500" : ""
          }`}
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />

        {selectedJob && <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-green-500" />}
      </div>

      <AnimatePresence>
        {showSuggestions && query.trim().length >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute z-10 mt-1 w-full bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden"
          >
            {isLoading ? (
              <div className="p-4 text-center text-slate-500 dark:text-slate-400">
                <div className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-slate-300 dark:border-slate-600 border-t-slate-500 dark:border-t-slate-400 mr-2"></div>
                Suche läuft...
              </div>
            ) : suggestions.length > 0 ? (
              <ul className="max-h-60 overflow-auto py-1">
                {suggestions.map((job, index) => (
                  <motion.li
                    key={job.de}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2, delay: index * 0.03 }}
                    onClick={() => handleSelectJob(job)}
                    className="px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer text-slate-700 dark:text-slate-200 transition-colors"
                  >
                    {job.de}
                  </motion.li>
                ))}
              </ul>
            ) : (
              <div className="p-4 text-center text-slate-500 dark:text-slate-400">Keine passenden Berufe gefunden</div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

