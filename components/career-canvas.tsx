"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { JobSearch } from "@/components/job-search"
import { CompetencyCloud } from "@/components/competency-cloud"
import { JobMatchResults } from "@/components/job-match-results"
import { Button } from "@/components/button"
import { ArrowRight } from "lucide-react"
import { getJobRecommendations } from "@/services/api"

export interface Job {
  en: string
  de: string
  skills: string[]
}

export interface Skill {
  en: string
  de: string
  description: string | null
}

export interface JobRecommendation {
  name: string
  score: number
}

export interface JobPosting {
  uuid: string
  link: string
  company: string
  companyCleaned: string
  text: {
    title: string
    titleCleaned: string
    fulltext: string
    tasks: string[]
    requirements: string[]
    benefits: string[]
  }
  period: {
    dateFrom: string
    dateTo: string | null
  }
  addresses: Array<{
    place: string
    country: string
    zipCode: string
    coordinates: {
      lat: number
      lon: number
    }
  }>
  score: number
}

export function CareerCanvas() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const [selectedSkills, setSelectedSkills] = useState<Skill[]>([])
  const [showResults, setShowResults] = useState(false)
  const [isSearching, setIsSearching] = useState(false)
  const [jobRecommendations, setJobRecommendations] = useState<JobRecommendation[]>([])
  const [selectedJobPosting, setSelectedJobPosting] = useState<string | null>(null)

  const handleJobSelect = (job: Job | null) => {
    setSelectedJob(job)
    // Reset results view when job changes
    setShowResults(false)
    setJobRecommendations([])
    setSelectedJobPosting(null)

    // Reset skills when job changes
    setSelectedSkills([])
  }

  const handleSkillChange = (skills: Skill[]) => {
    setSelectedSkills(skills)
  }

  const handleSearch = async () => {
    if (!selectedJob || selectedSkills.length === 0) return

    setIsSearching(true)

    try {
      // Get job recommendations from API
      const recommendations = await getJobRecommendations(
        selectedJob.de,
        selectedSkills.map((skill) => skill.de),
      )

      setJobRecommendations(recommendations)
      setShowResults(true)
    } catch (error) {
      console.error("Error getting job recommendations:", error)
    } finally {
      setIsSearching(false)
    }
  }

  const handleJobPostingSelect = (jobName: string) => {
    setSelectedJobPosting(jobName)
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <header className="text-center mb-12">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 mb-4">
            KarriereKompass
          </h1>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Entdecken Sie Ihren idealen Karriereweg basierend auf Ihren Fähigkeiten und Erfahrungen
          </p>
        </motion.div>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg rounded-2xl shadow-xl p-6 md:p-8 mb-8"
      >
        {/* Row 1: Job Selection */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-6 flex items-center text-slate-800 dark:text-slate-100">
            <span className="bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 w-8 h-8 rounded-full inline-flex items-center justify-center mr-3">
              1
            </span>
            Was machen Sie derzeit?
          </h2>
          <JobSearch onJobSelect={handleJobSelect} />
        </div>

        {/* Row 2: Skills Selection */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-6 flex items-center text-slate-800 dark:text-slate-100">
            <span className="bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300 w-8 h-8 rounded-full inline-flex items-center justify-center mr-3">
              2
            </span>
            Ihre Fähigkeiten & Kompetenzen
          </h2>
          <CompetencyCloud selectedJob={selectedJob} onSkillChange={handleSkillChange} />
        </div>

        <div className="mt-8 text-center">
          <Button
            onClick={handleSearch}
            disabled={!selectedJob || selectedSkills.length === 0 || isSearching}
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-6 h-auto text-lg group"
          >
            {isSearching ? (
              <span className="flex items-center">
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Suche nach passenden Jobs...
              </span>
            ) : (
              <span className="flex items-center">
                Karrieremöglichkeiten finden
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
            )}
          </Button>
        </div>
      </motion.div>

      <AnimatePresence>
        {showResults && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            <JobMatchResults
              currentJob={selectedJob}
              skills={selectedSkills}
              recommendations={jobRecommendations}
              onJobSelect={handleJobPostingSelect}
              selectedJobPosting={selectedJobPosting}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
