"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/badge"
import { Button } from "@/components/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/card"
import { Star, ArrowUpRight, ArrowLeft } from "lucide-react"
import type { Job, Skill, JobRecommendation, JobPosting } from "./career-canvas"
import { searchJobPostings } from "@/services/api"
import { JobDetail } from "./job-detail"

interface JobMatchResultsProps {
  currentJob: Job | null
  skills: Skill[]
  recommendations: JobRecommendation[]
  onJobSelect: (jobName: string) => void
  selectedJobPosting: string | null
}

export function JobMatchResults({
  currentJob,
  skills,
  recommendations,
  onJobSelect,
  selectedJobPosting,
}: JobMatchResultsProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [jobPostings, setJobPostings] = useState<JobPosting[]>([])
  const [selectedJob, setSelectedJob] = useState<JobPosting | null>(null)
  const [isLoadingDetail, setIsLoadingDetail] = useState(false)

  // Combine current job with recommendations and filter out duplicates
  const allJobs = currentJob
    ? [
        { name: currentJob.de, score: 1.0 },
        ...recommendations.filter((rec) => rec.name !== currentJob.de),
      ]
    : recommendations;

  // Remove any duplicate jobs by name
  const uniqueJobs = allJobs.reduce<JobRecommendation[]>((acc, current) => {
    const x = acc.find(item => item.name === current.name);
    if (!x) {
      return acc.concat([current]);
    } else {
      // If duplicate exists, keep the one with the higher score
      if (current.score > x.score) {
        return acc.map(item => item.name === current.name ? current : item);
      }
      return acc;
    }
  }, []);

  // Load job postings when a job is selected
  useEffect(() => {
    if (!selectedJobPosting) {
      setSelectedJob(null)
      setJobPostings([])
      return
    }

    const fetchJobPostings = async () => {
      setIsLoadingDetail(true)
      try {
        const result = await searchJobPostings(selectedJobPosting)

        if (result && result.jobs && Array.isArray(result.jobs)) {
          setJobPostings(result.jobs)

          // Select the first job posting if available
          if (result.jobs.length > 0) {
            setSelectedJob(result.jobs[0])
          } else {
            setSelectedJob(null)
          }
        } else {
          console.error("Invalid response format from job search API:", result)
          setJobPostings([])
          setSelectedJob(null)
        }
      } catch (error) {
        console.error("Error fetching job postings:", error)
        setJobPostings([])
        setSelectedJob(null)
      } finally {
        setIsLoadingDetail(false)
      }
    }

    fetchJobPostings()
  }, [selectedJobPosting])

  const handleBackToList = () => {
    onJobSelect("")
  }

  return (
    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg rounded-2xl shadow-xl p-6 md:p-8">
      {!selectedJobPosting ? (
        // Job recommendations list view
        <>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center">
                <Star className="h-6 w-6 text-yellow-500 mr-2 fill-yellow-500" />
                Ihre Karrieremöglichkeiten
              </h2>
              <p className="text-slate-600 dark:text-slate-300 mt-1">
                Basierend auf Ihrem Profil als <span className="font-medium">{currentJob?.de}</span> mit {skills.length}{" "}
                Fähigkeiten
              </p>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                <Card key={i} className="border border-slate-200 dark:border-slate-700">
                  <CardHeader className="pb-4 space-y-2">
                    <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-3/4 animate-pulse"></div>
                    <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2 animate-pulse"></div>
                  </CardHeader>
                  <CardFooter>
                    <div className="h-9 bg-slate-200 dark:bg-slate-700 rounded w-full animate-pulse"></div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {uniqueJobs.slice(0, 9).map((job, index) => (
                <motion.div
                  key={`${job.name}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Card className="border border-slate-200 dark:border-slate-700 overflow-hidden group hover:shadow-md transition-all duration-200">
                    <CardHeader className="pb-4">
                      <CardTitle className="text-xl text-slate-800 dark:text-slate-100">{job.name}</CardTitle>
                      {job.name === currentJob?.de && (
                        <CardDescription className="text-green-600 dark:text-green-400 font-medium">
                          Ihr aktueller Beruf
                        </CardDescription>
                      )}
                    </CardHeader>

                    <CardFooter>
                      <Button
                        onClick={() => onJobSelect(job.name)}
                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 group-hover:shadow-sm flex items-center justify-center gap-2"
                      >
                        Stellenangebote anzeigen
                        <ArrowUpRight className="h-4 w-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </>
      ) : (
        // Job detail view
        <div>
          <Button variant="outline" onClick={handleBackToList} className="mb-6 flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Zurück zur Übersicht
          </Button>

          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">
              Stellenangebote für: {selectedJobPosting}
            </h2>
            <p className="text-slate-600 dark:text-slate-300">{jobPostings.length} Stellenangebote gefunden</p>
          </div>

          {isLoadingDetail ? (
            <div className="flex justify-center items-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-2 border-indigo-300 dark:border-indigo-700 border-t-indigo-500 dark:border-t-indigo-500"></div>
              <span className="ml-3 text-lg text-slate-600 dark:text-slate-400">Lade Stellenangebote...</span>
            </div>
          ) : jobPostings.length > 0 ? (
            <div className="space-y-6">
              <JobDetail jobPosting={selectedJob} allPostings={jobPostings} onSelectPosting={setSelectedJob} />
            </div>
          ) : (
            <div className="text-center py-12 bg-slate-50 dark:bg-slate-800/50 rounded-lg">
              <p className="text-lg text-slate-600 dark:text-slate-400">
                Keine Stellenangebote für "{selectedJobPosting}" gefunden.
              </p>
              <p className="mt-2 text-slate-500 dark:text-slate-500">
                Versuchen Sie es mit einem anderen Beruf oder ändern Sie Ihre Suchkriterien.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
