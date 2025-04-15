"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Star, ArrowUpRight, ArrowLeft, CheckCircle, Plus, AlertCircle, Building2, Filter } from "lucide-react"
import type { Job, Skill, JobRecommendation, JobPosting } from "./career-canvas"
import { searchJobPostings } from "@/services/api"
import { JobDetail } from "./job-detail"
import { JobDetailMobileListSidebar } from "./job-detail-mobile-list"
import Image from "next/image"
import { JobFilters } from "./job-filters"
import { getJobSkills } from "@/app/actions";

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
  const [showFilters, setShowFilters] = useState(false)
  const [filters, setFilters] = useState({
    employmentTypes: [] as string[],
    contractTypes: [] as string[],
    location: "",
    dateFrom: "",
    dateTo: "",
  })
  const [isMobile, setIsMobile] = useState(false)

  // Check viewport width for mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024) // Adjust breakpoint as needed
    }
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])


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
        // Build filter array based on selected filters
        const filterArray = []

        // Add employment type filter if any selected
        if (filters.employmentTypes.length > 0) {
          filterArray.push({
            field: "classifications.employmentTypes",
            in: [...filters.employmentTypes],
            type: "text",
          })
        }

        // Add contract type filter if any selected
        if (filters.contractTypes.length > 0) {
          filterArray.push({
            field: "classifications.contractTypes",
            in: [...filters.contractTypes],
            type: "text",
          })
        }

        // Add location filter if specified
        if (filters.location) {
          filterArray.push({
            field: "addresses.place",
            is: filters.location,
            type: "text",
          })
        }

        // Add date filter if specified
        if (filters.dateFrom || filters.dateTo) {
          const dateFilter: any = {
            field: "period.dateFrom",
            type: "date",
          }

          if (filters.dateFrom) {
            dateFilter.from = filters.dateFrom
          }

          if (filters.dateTo) {
            dateFilter.to = filters.dateTo
          }

          filterArray.push(dateFilter)
        }
        const result = await searchJobPostings(selectedJobPosting, 1, 20, filterArray)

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
  }, [selectedJobPosting, JSON.stringify(filters)])

  const handleBackToList = () => {
    onJobSelect("")
  }

  // Define the type for filters based on the state structure
  type JobFilterState = {
    employmentTypes: string[];
    contractTypes: string[];
    location: string;
    dateFrom: string;
    dateTo: string;
  };

  const handleFilterChange = (newFilters: JobFilterState) => {
    setFilters(newFilters)
  }

  const toggleFilters = () => {
    setShowFilters(!showFilters)
  }

  return (
    <div className="bg-black/30 backdrop-blur-xl rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-6 md:p-8 border border-white/10">
      {!selectedJobPosting ? (
        // Job recommendations list view
        <>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center">
                <Star className="h-6 w-6 text-brand-400 mr-2 fill-brand-400/30" />
                Ihre Karrieremöglichkeiten
              </h2>
              <p className="text-white/70 mt-1">
                Basierend auf Ihrem Profil als <span className="font-medium text-white">{currentJob?.de}</span> mit{" "}
                {skills.length} Fähigkeiten
              </p>
            </div>
            <div className="flex items-center bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
              <Image src="/images/brand-icon.png" alt="Powered by Mypegasus AI" width={20} height={20} className="mr-2" />
              <span className="text-sm text-white/70">Powered by MYPEGASUS</span>
            </div>
          </div>

          {isLoading ? (
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="border border-white/10 bg-white/5">
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/3 p-6">
                      <div className="h-6 bg-white/10 rounded w-3/4 animate-pulse mb-2"></div>
                      <div className="h-4 bg-white/10 rounded w-1/2 animate-pulse"></div>
                    </div>
                    <div className="md:w-2/3 p-6 border-t md:border-t-0 md:border-l border-white/10">
                      <div className="h-4 bg-white/10 rounded w-full animate-pulse mb-4"></div>
                      <div className="h-4 bg-white/10 rounded w-full animate-pulse"></div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {allJobs.map((job, index) => (
                <motion.div
                  key={job.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <ExpandedJobCard
                    job={job}
                    currentJob={currentJob}
                    userSkills={skills}
                    onSelectJob={() => {
                      console.log('Selected job for postings:', job.name);
                      onJobSelect(job.name);
                    }}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </>
      ) : (
        // Job detail view
        <div>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <Button
              variant="outline"
              onClick={handleBackToList}
              className="flex items-center gap-2 bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Zurück zur Übersicht
            </Button>

            <Button
              variant="outline"
              onClick={toggleFilters}
              className="flex items-center gap-2 bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white"
            >
              <Filter className="h-4 w-4" />
              Filter {showFilters ? "ausblenden" : "anzeigen"}
            </Button>
          </div>

          <div className="mb-6">
            <h2 className="text-2xl font-bold text-white mb-2">Stellenangebote für: {selectedJobPosting}</h2>
            <p className="text-white/70">{jobPostings.length} Stellenangebote gefunden</p>
          </div>

          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6"
            >
              <JobFilters onFilterChange={handleFilterChange} currentFilters={filters} />
            </motion.div>
          )}

          {isLoadingDetail ? (
            <div className="flex justify-center items-center py-12">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-2 border-brand-300/30 border-t-brand-400"></div>
              <span className="ml-3 text-lg text-white/70">Lade Stellenangebote...</span>
            </div>
          ) : jobPostings.length > 0 ? (
            <div className="space-y-6">
              {isMobile ? (
                <JobDetailMobileListSidebar jobPosting={selectedJob} allPostings={jobPostings} onSelectPosting={setSelectedJob} />
              ) : (
                <JobDetail jobPosting={selectedJob} allPostings={jobPostings} onSelectPosting={setSelectedJob} />
              )}            
            </div>
          ) : (
            <div className="text-center py-12 bg-white/5 rounded-lg border border-white/10">
              <p className="text-lg text-white/70">Keine Stellenangebote für "{selectedJobPosting}" gefunden.</p>
              <p className="mt-2 text-white/50">
                Versuchen Sie es mit einem anderen Beruf oder ändern Sie Ihre Suchkriterien.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// New expanded job card component that shows one card per row
function ExpandedJobCard({
  job,
  currentJob,
  userSkills,
  onSelectJob,
}: {
  job: JobRecommendation
  currentJob: Job | null
  userSkills: Skill[]
  onSelectJob: () => void
}) {
  const [targetSkills, setTargetSkills] = useState<string[]>([]);
  const [isLoadingSkills, setIsLoadingSkills] = useState(false);

  // Get user's current skills as string array
  const userSkillNames = userSkills.map((skill) => skill.de)

  // Fetch target job skills when job name changes
  useEffect(() => {
    const fetchSkills = async () => {
      if (!job.name) return;
      setIsLoadingSkills(true);
      try {
        const skills = await getJobSkills(job.name);
        setTargetSkills(skills);
      } catch (error) {
        console.error(`Failed to fetch skills for job ${job.name}:`, error);
        setTargetSkills([]); // Set empty on error
      } finally {
        setIsLoadingSkills(false);
      }
    };
    fetchSkills();
  }, [job.name]);

  // Find matching and missing skills
  const matchingSkills = targetSkills.filter((skill: string) => userSkillNames.includes(skill))
  const missingSkills = targetSkills.filter((skill: string) => !userSkillNames.includes(skill))

  // Determine if this is the current job
  const isCurrentJob = job.name === currentJob?.de

  return (
    <Card className="border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden group hover:shadow-md transition-all duration-200 hover:bg-white/10">
      <div className="flex flex-col md:flex-row">
        {/* Left side - Job info */}
        <div className="md:w-1/3 p-6 relative">
          <h3 className="text-xl font-medium text-white mb-2">{job.name}</h3>

          {isCurrentJob ? (
            <p className="text-brand-400 font-medium flex items-center gap-1 mb-4">
              <Building2 className="h-4 w-4" />
              Ihr aktueller Beruf
            </p>
          ) : (
            <div className="mb-4">
              <span className="bg-brand-500/20 text-brand-400 font-medium px-3 py-1 rounded-full border border-brand-500/30 drop-shadow-[0_0_3px_rgba(249,115,22,0.3)]">
                {Math.round(job.score * 100)}%
              </span>
            </div>
          )}

          <Button 
            onClick={(e) => {
              e.preventDefault();
              // Show email popover before showing job postings
              // We'll implement this in CareerCanvas
              onSelectJob();
            }} 
            className="w-full bg-brand-500 hover:bg-brand-600 group-hover:shadow-sm mt-4"
          >
            Stellenangebote anzeigen
            <ArrowUpRight className="h-4 w-4 ml-1" />
          </Button>
        </div>

        {/* Right side - Skills comparison */}
        <div className="md:w-2/3 p-6 border-t md:border-t-0 md:border-l border-white/10 bg-white/5 backdrop-blur-md">
          {isCurrentJob ? (
            <div className="h-full flex items-center justify-center">
              <p className="text-white/70 text-center">
                Entdecken Sie neue Karrieremöglichkeiten basierend auf Ihren aktuellen Fähigkeiten.
              </p>
            </div>
          ) : isLoadingSkills ? (
            // Add loading state for skills
            <div className="h-full flex items-center justify-center">
              <div className="inline-block animate-spin rounded-full h-5 w-5 border-2 border-white/30 border-t-brand-400 mr-2"></div>
              <p className="text-white/70">Lade Fähigkeiten-Vergleich...</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Matching skills section */}
              <div>
                <h4 className="text-sm font-medium text-white/80 mb-3 flex items-center">
                  <CheckCircle className="h-4 w-4 mr-2 text-green-400" />
                  Ihre passenden Fähigkeiten
                </h4>

                {matchingSkills.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {matchingSkills.map((skill: string, i: number) => (
                      <Badge key={i} variant="outline" className="bg-green-500/5 text-green-400/90 border-green-500/20">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-white/60 text-sm">Keine übereinstimmenden Fähigkeiten gefunden.</p>
                )}
              </div>

              {/* Missing skills section */}
              <div>
                <h4 className="text-sm font-medium text-white/80 mb-3 flex items-center">
                  <Plus className="h-4 w-4 mr-2 text-brand-400" />
                  Benötigte zusätzliche Fähigkeiten
                </h4>

                {missingSkills.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {missingSkills.map((skill: string, i: number) => (
                      <Badge key={i} variant="outline" className="bg-brand-500/5 text-brand-400/90 border-brand-500/20">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <p className="text-white/60 text-sm">Keine zusätzlichen Fähigkeiten erforderlich.</p>
                )}
              </div>

              {/* Show message only if not loading and no skills info found */}
              {!isLoadingSkills && matchingSkills.length === 0 && missingSkills.length === 0 && (
                <div className="flex items-center gap-2 text-sm text-white/70">
                  <AlertCircle className="h-4 w-4 text-brand-400" />
                  <p>Keine Fähigkeitsinformationen verfügbar.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}
