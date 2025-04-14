"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { JobSearch } from "@/components/job-search"
import { CompetencyCloud } from "@/components/competency-cloud"
import { JobMatchResults } from "@/components/job-match-results"
import { ProfileSummary } from "@/components/profile-summary"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronDown, Loader2 } from "lucide-react"
import { getJobRecommendations, generateProfileSummaryWithAI } from "@/services/api"
import Image from "next/image"
import { EmailSignup } from "@/components/email-signup"
import { EmailSignupPopover } from "@/components/email-signup-popover"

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
  const [showProfileSummary, setShowProfileSummary] = useState(false)
  const [isSearching, setIsSearching] = useState(false)
  const [jobRecommendations, setJobRecommendations] = useState<JobRecommendation[]>([])
  const [selectedJobPosting, setSelectedJobPosting] = useState<string | null>(null)
  const [selectedJobPostingTemp, setSelectedJobPostingTemp] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const [showEmailSignup, setShowEmailSignup] = useState(false)
  const [showEmailPopover, setShowEmailPopover] = useState(false)

  // State for profile data
  const [profileSummary, setProfileSummary] = useState<{
    summary: string;
    searchResults?: any[];
  } | null>(null);
  
  const [skillGaps, setSkillGaps] = useState<{
    skillGaps: string[];
    searchResults?: any[];
  } | null>(null);
  
  const [industryTrends, setIndustryTrends] = useState<{
    industryTrends: string[];
    searchResults?: any[];
  } | null>(null);
  
  const [isLoadingProfile, setIsLoadingProfile] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleJobSelect = (job: Job | null) => {
    setSelectedJob(job)
    // Reset results view when job changes
    setShowResults(false)
    setShowProfileSummary(false)
    setJobRecommendations([])
    setSelectedJobPosting(null)

    // Reset skills when job changes
    setSelectedSkills([])
    
    // If a job is selected, scroll to competencies section
    if (job) {
      scrollToCompetencies()
    }
  }

  const scrollToCompetencies = () => {
    setTimeout(() => {
      const competenciesSection = document.getElementById("competencies-section")
      if (competenciesSection) {
        competenciesSection.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }, 100)
  }

  const handleSkillChange = (skills: Skill[]) => {
    setSelectedSkills(skills)
  }

  const showProfileAnalysis = () => {
    if (!selectedJob || selectedSkills.length === 0) return

    setIsSearching(true)
    
    // Show the profile summary
    setShowProfileSummary(true)
    
    // Generate the profile data
    generateProfile()

    // Scroll to profile summary
    setTimeout(() => {
      const profileElement = document.getElementById("profile-summary")
      if (profileElement) {
        profileElement.scrollIntoView({ behavior: "smooth" })
      }
    }, 100)
    
    setIsSearching(false)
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
      
      // Show email signup at the bottom after showing results
      setTimeout(() => {
        setShowEmailSignup(true)
      }, 2000)

      // Scroll to results
      setTimeout(() => {
        const resultsElement = document.getElementById("results")
        if (resultsElement) {
          resultsElement.scrollIntoView({ behavior: "smooth" })
        }
      }, 100)

    } catch (error) {
      console.error("Error getting job recommendations:", error)
    } finally {
      setIsSearching(false)
    }
  }

  const handleJobPostingSelect = (jobName: string) => {
    console.log('Job posting selected:', jobName);
    if (jobName) {
      // Store the selected job name to use after popover is closed
      setSelectedJobPostingTemp(jobName);
      
      // If you want to immediately show the job posting without the email popover
      setSelectedJobPosting(jobName);
    } else {
      // If no job name (user clicked back), just clear the selection
      setSelectedJobPosting(null);
    }
  }

  const loadJobPosting = () => {
    // Close the popover
    setShowEmailPopover(false)
    // Set the actual job posting to show
    setSelectedJobPosting(selectedJobPostingTemp)
  }

  const scrollToContent = () => {
    const contentElement = document.getElementById("content")
    if (contentElement) {
      contentElement.scrollIntoView({ behavior: "smooth" })
    }
  }

  // Function to generate profile summary with AI
  const generateProfile = async () => {
    if (!selectedJob || selectedSkills.length === 0) return;
    
    setIsLoadingProfile(true);
    try {
      const result = await generateProfileSummaryWithAI(
        selectedJob.de,
        selectedSkills.map(skill => skill.de)
      );
      
      setProfileSummary(result.profileSummary || {
        summary: '',
        searchResults: []
      });
      
      setSkillGaps(result.skillGaps || {
        skillGaps: [],
        searchResults: []
      });
      
      setIndustryTrends(result.industryTrends || {
        industryTrends: [],
        searchResults: []
      });
    } catch (error) {
      console.error("Error generating profile summary:", error);
    } finally {
      setIsLoadingProfile(false);
      
      // Show email popover after profile is loaded with a delay
      setTimeout(() => {
        setShowEmailPopover(true);
      }, 2000); // 2 second delay to let user see the profile first
    }
  };
  
  // Mock function to generate profile data as fallback
  const generateMockProfileData = () => {
    const skillNames = selectedSkills.map((skill) => skill.de).join(", ");

    // Generate summary based on job and skills
    const summaryText = `Als erfahrene/r ${selectedJob?.de} verfügen Sie über ein vielseitiges Kompetenzprofil. Ihre Fähigkeiten in ${skillNames.split(", ").slice(0, 3).join(", ")} und weiteren Bereichen machen Sie zu einem wertvollen Fachexperten. Basierend auf Ihrem Profil sehen wir großes Potenzial für Ihre berufliche Weiterentwicklung in verwandten Berufsfeldern.`;

    setProfileSummary({
      summary: summaryText,
      searchResults: []
    });

    // Generate skill gaps
    setSkillGaps({
      skillGaps: [
        "Kenntnisse in agilen Projektmanagement-Methoden",
        "Erfahrung mit Cloud-Technologien",
        "Datenanalyse-Kompetenzen",
        "Kenntnisse in KI und maschinellem Lernen",
        "Digitale Kommunikationsstrategien"
      ],
      searchResults: []
    });

    // Generate industry trends
    setIndustryTrends({
      industryTrends: [
        "Automatisierung von Routineaufgaben",
        "Datengetriebene Entscheidungsfindung",
        "Remote-Arbeit und digitale Kollaboration",
        "KI-gestützte Prozessoptimierung",
        "Nachhaltige und umweltbewusste Praktiken"
      ],
      searchResults: []
    });
  };

  // Generate profile when job and skills are selected - COMMENTED OUT to prevent double popover
  /*
  useEffect(() => {
    if (selectedJob && selectedSkills.length > 0 && !profileSummary) {
      generateProfile();
    }
  }, [selectedJob, selectedSkills, profileSummary]);
  */

  return (
    <div className="relative">
      {/* Hero Section */}
      <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center z-10 max-w-4xl mx-auto"
        >
          <div className="flex justify-center items-center mb-6">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                duration: 0.8,
                type: "spring",
                stiffness: 100,
              }}
            >
              <a href="https://www.mypegasus.de/" target="_blank" rel="noopener noreferrer">
                <Image
                  src="/images/brand-icon.png"
                  alt="Greple Logo"
                  width={160}
                  height={160}
                  className="drop-shadow-[0_0_15px_rgba(249,115,22,0.5)] hover:opacity-90 transition-opacity"
                />
              </a>
            </motion.div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-5xl md:text-7xl font-bold mb-10 pb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-brand-300"
          >
            Karriere Navigator 
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-xl md:text-2xl text-white mb-12 max-w-3xl mx-auto"
          >
            Entdecken Sie Ihren idealen Karriereweg mit <a href="https://www.mypegasus.de/" target="_blank" rel="noopener noreferrer" className="font-bold text-brand-400 hover:text-brand-300 transition-colors">MYPEGASUS</a>
            <span className="block mt-2">Wir verbinden deine Fähigkeiten mit den besten Jobchancen und helfen dir, deine beruflichen Träume zu verwirklichen.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <Button
              onClick={scrollToContent}
              size="lg"
              className="bg-brand-500 hover:bg-brand-600 text-white px-8 py-6 h-auto text-lg rounded-full shadow-[0_0_15px_rgba(249,115,22,0.5)] hover:shadow-[0_0_20px_rgba(249,115,22,0.7)] transition-all duration-300"
            >
              Karriereweg entdecken
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer"
          onClick={scrollToContent}
        >
          <ChevronDown className="w-10 h-10 text-brand-400 animate-bounce" />
        </motion.div>

        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.15 }}
            transition={{ duration: 2 }}
            className="absolute top-20 right-[10%] w-72 h-72 rounded-full bg-gradient-to-r from-brand-500 to-brand-300 blur-3xl"
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.1 }}
            transition={{ duration: 2, delay: 0.5 }}
            className="absolute bottom-20 left-[10%] w-96 h-96 rounded-full bg-gradient-to-r from-brand-400 to-brand-200 blur-3xl"
          />
        </div>
      </div>

      {/* Main Content */}
      <div id="content" className="container mx-auto px-4 py-20 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-8 md:p-10 mb-16 border border-white/10"
        >
          <div className="space-y-12">
            <div>
              <h2 className="text-2xl font-semibold mb-6 flex items-center text-white">
                <span className="bg-brand-500/20 text-brand-400 w-10 h-10 rounded-full inline-flex items-center justify-center mr-3 border border-brand-500/30">
                  1
                </span>
                Was machen Sie derzeit?
              </h2>
              <JobSearch onJobSelect={handleJobSelect} onComplete={scrollToCompetencies} />
            </div>

            <div id="competencies-section">
              <h2 className="text-2xl font-semibold mb-6 flex items-center text-white">
                <span className="bg-brand-500/20 text-brand-400 w-10 h-10 rounded-full inline-flex items-center justify-center mr-3 border border-brand-500/30">
                  2
                </span>
                Ihre Fähigkeiten & Kompetenzen
              </h2>
              <CompetencyCloud selectedJob={selectedJob} onSkillChange={handleSkillChange} />
            </div>
          </div>

          <div className="mt-10 text-center">
            <Button
              onClick={showProfileAnalysis}
              disabled={!selectedJob || selectedSkills.length === 0 || isSearching}
              size="lg"
              className="bg-brand-500 hover:bg-brand-600 text-white px-10 py-7 h-auto text-lg rounded-full shadow-[0_0_15px_rgba(249,115,22,0.3)] hover:shadow-[0_0_20px_rgba(249,115,22,0.5)] transition-all duration-300 group"
            >
              {isSearching ? (
                <span className="flex items-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Analysiere Profil...
                </span>
              ) : (
                <span className="flex items-center">
                  Karriereanalyse starten
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </span>
              )}
            </Button>
          </div>

          <AnimatePresence>
            {showProfileSummary && (
              <motion.div
                id="profile-summary"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.7 }}
                className="mt-16 mb-24"
              >
                <ProfileSummary 
                  currentJob={selectedJob} 
                  skills={selectedSkills} 
                  onContinue={handleSearch} 
                  profileSummary={profileSummary}
                  skillGaps={skillGaps}
                  industryTrends={industryTrends}
                  isLoading={isLoadingProfile}
                  onRefresh={generateProfile}
                />
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showResults && (
              <motion.div
                id="results"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.7 }}
                className="mt-16"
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

          <AnimatePresence>
            {showEmailSignup && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="mt-16"
              >
                <EmailSignup />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Email Signup Popover */}
          <EmailSignupPopover 
            isOpen={showEmailPopover} 
            onClose={() => setShowEmailPopover(false)} 
            onContinue={loadJobPosting}
          />
        </motion.div>

        {/* Footer */}
        <footer className="py-10 text-center text-white/60">
          <div className="flex justify-center items-center mb-4">
            <Image src="/images/brand-icon.png" alt="Greple Logo" width={40} height={40} className="mr-2" />
            <p className="text-sm">Powered by MYPEGASUS {new Date().getFullYear()}</p>
          </div>
        </footer>
      </div>
    </div>
  )
}
