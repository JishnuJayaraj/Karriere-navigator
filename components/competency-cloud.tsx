"use client"

import type React from "react"
import { useRef, useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/badge"
import { Input } from "@/components/input"
import { X, Sparkles, Info } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/tooltip"
import type { Job, Skill } from "./career-canvas"
import skillsData from "@/data/skills.json"
import { getSkillRecommendations } from "@/services/api"

// Now modify the CompetencyCloud component
interface CompetencyCloudProps {
  selectedJob: Job | null
  onSkillChange: (skills: Skill[]) => void
}

export function CompetencyCloud({ selectedJob, onSkillChange }: CompetencyCloudProps) {
  const [selectedSkills, setSelectedSkills] = useState<Skill[]>([])
  const [suggestedSkills, setSuggestedSkills] = useState<Skill[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [allSkills, setAllSkills] = useState<Skill[]>([])
  const [isLoadingRecommendations, setIsLoadingRecommendations] = useState(false)
  const [recommendedSkills, setRecommendedSkills] = useState<Skill[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  // Initialize all skills from the JSON data
  useEffect(() => {
    setAllSkills(skillsData)
  }, [])

  // Load skills when job changes
  useEffect(() => {
    if (!selectedJob) {
      setSuggestedSkills([])
      setSelectedSkills([])
      setRecommendedSkills([])
      return
    }

    setIsLoading(true)

    // Find skills from the job's skills array
    const jobSkillNames = selectedJob.skills || []

    // Map skill names to full skill objects
    const mappedSkills = jobSkillNames.map((skillName) => {
      const skillObj = skillsData.find((s) => s.de === skillName)
      return skillObj || { en: "", de: skillName, description: null }
    })

    setTimeout(() => {
      setSuggestedSkills(mappedSkills)
      setIsLoading(false)
    }, 500)
  }, [selectedJob])

  // Update parent component when selected skills change
  useEffect(() => {
    onSkillChange(selectedSkills)
  }, [selectedSkills, onSkillChange])

  // Function to update skill recommendations based on selected skills
  const updateSkillRecommendations = async () => {
    if (selectedSkills.length === 0) {
      setRecommendedSkills([])
      return
    }

    setIsLoadingRecommendations(true)
    try {
      // Get skill recommendations from API
      const skillNames = selectedSkills.map((skill) => skill.de)
      const recommendations = await getSkillRecommendations(skillNames)

      // Map recommendation names to full skill objects
      const mappedRecommendations = recommendations
        .map((rec) => {
          const skillObj = allSkills.find((s) => s.de === rec.name)
          return skillObj || { en: "", de: rec.name, description: null }
        })
        // Filter out skills that are already selected
        .filter((skill) => !selectedSkills.some((s) => s.de === skill.de))

      setRecommendedSkills(mappedRecommendations)
    } catch (error) {
      console.error("Error updating skill recommendations:", error)
    } finally {
      setIsLoadingRecommendations(false)
    }
  }

  // Update recommendations whenever selected skills change
  useEffect(() => {
    updateSkillRecommendations()
  }, [selectedSkills])

  const handleAddSkill = (skill: Skill) => {
    if (!selectedSkills.some((s) => s.de === skill.de)) {
      const newSkills = [...selectedSkills, skill]
      setSelectedSkills(newSkills)
    }
  }

  const handleRemoveSkill = (skillName: string) => {
    setSelectedSkills(selectedSkills.filter((s) => s.de !== skillName))
  }

  // Filter skills based on search term
  const getFilteredSkills = () => {
    if (!searchTerm.trim()) {
      return []
    }

    return allSkills.filter(
      (skill) =>
        skill.de.toLowerCase().includes(searchTerm.toLowerCase()) && !selectedSkills.some((s) => s.de === skill.de),
    )
  }

  const filteredSkills = getFilteredSkills()

  // Get job-specific skills that haven't been selected yet
  const getJobSpecificSkills = () => {
    return suggestedSkills.filter((skill) => !selectedSkills.some((s) => s.de === skill.de))
  }

  const jobSpecificSkills = getJobSpecificSkills()

  const handleInputFocus = () => {
    if (searchTerm.trim().length >= 2) {
      setShowSuggestions(true)
    }
  }

  const handleSelectSkill = (skill: Skill) => {
    handleAddSkill(skill)
    setSearchTerm("")
    setShowSuggestions(false)
    inputRef.current?.focus()
  }

  return (
    <div className="space-y-4">
      {selectedJob ? (
        <>
          <div className="relative">
            <Input
              ref={inputRef}
              type="text"
              placeholder="Nach Fähigkeiten suchen..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value)
                if (e.target.value.trim().length >= 2) {
                  setShowSuggestions(true)
                } else {
                  setShowSuggestions(false)
                }
              }}
              onFocus={handleInputFocus}
              onBlur={() => {
                // Delay hiding suggestions to allow for clicks on the suggestions
                setTimeout(() => setShowSuggestions(false), 200)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchTerm.trim() && filteredSkills.length > 0) {
                  handleSelectSkill(filteredSkills[0])
                  e.preventDefault()
                }
              }}
              className="pl-10 py-6 h-auto text-lg bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />

            <AnimatePresence>
              {showSuggestions && searchTerm.trim().length >= 2 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute z-10 mt-1 w-full bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden"
                >
                  {filteredSkills.length > 0 ? (
                    <ul className="max-h-60 overflow-auto py-1">
                      {filteredSkills.slice(0, 10).map((skill, index) => (
                        <motion.li
                          key={skill.de}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.2, delay: index * 0.03 }}
                          onClick={() => handleSelectSkill(skill)}
                          className="px-4 py-3 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer text-slate-700 dark:text-slate-200 transition-colors flex items-center justify-between"
                        >
                          <span>{skill.de}</span>
                          {skill.description && (
                            <TooltipProvider>
                              <Tooltip>
                                <TooltipTrigger>
                                  <Info className="h-4 w-4 text-slate-400" />
                                </TooltipTrigger>
                                <TooltipContent side="left" className="max-w-xs">
                                  <p>{skill.description}</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          )}
                        </motion.li>
                      ))}
                    </ul>
                  ) : (
                    <div className="p-4 text-center text-slate-500 dark:text-slate-400">
                      Keine passenden Fähigkeiten gefunden
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-200 dark:border-slate-700 p-4 min-h-[200px]">
            {/* Selected Skills Section - with distinct styling */}
            {selectedSkills.length > 0 && (
              <div className="mb-6">
                <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-3">
                  Ihre ausgewählten Fähigkeiten:
                </h3>
                <div className="flex flex-wrap gap-2">
                  <AnimatePresence>
                    {selectedSkills.map((skill) => (
                      <motion.div
                        key={skill.de}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.2 }}
                      >
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Badge
                                variant="secondary"
                                className="pl-3 pr-1 py-1.5 text-base flex items-center gap-1 group bg-blue-100 hover:bg-blue-200 text-blue-700 dark:bg-blue-900/50 dark:hover:bg-blue-800/60 dark:text-blue-300 border-0"
                              >
                                <span>{skill.de}</span>
                                {skill.description && (
                                  <Info className="h-3 w-3 text-blue-500 dark:text-blue-400 opacity-70" />
                                )}
                                <button
                                  type="button"
                                  onClick={() => handleRemoveSkill(skill.de)}
                                  className="h-5 w-5 rounded-full inline-flex items-center justify-center hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </Badge>
                            </TooltipTrigger>
                            {skill.description && (
                              <TooltipContent side="top" className="max-w-xs">
                                <p>{skill.description}</p>
                              </TooltipContent>
                            )}
                          </Tooltip>
                        </TooltipProvider>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            )}

            {selectedSkills.length === 0 && !isLoading && (
              <div className="text-center py-8 text-slate-500 dark:text-slate-400">
                <Sparkles className="h-8 w-8 mx-auto mb-2 text-indigo-500 dark:text-indigo-400" />
                <p>Wählen Sie Fähigkeiten aus den Vorschlägen unten</p>
              </div>
            )}

            {/* Unified Suggestions Section */}
            {!isLoading ? (
              <div>
                {/* Recommended Skills Section - with improved layout */}
                <div className="mb-4">
                  <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-3 flex items-center">
                    {searchTerm ? (
                      "Passende Fähigkeiten:"
                    ) : (
                      <>
                        <Sparkles className="h-4 w-4 mr-1 text-indigo-500 dark:text-indigo-400" />
                        Empfohlene Fähigkeiten:
                      </>
                    )}
                  </h3>

                  {/* Loading indicator for recommendations */}
                  {selectedSkills.length > 0 && isLoadingRecommendations && (
                    <div className="flex items-center h-8 text-sm text-slate-500 dark:text-slate-400 mb-3">
                      <div className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-indigo-300 dark:border-indigo-700 border-t-indigo-500 dark:border-t-indigo-500 mr-2"></div>
                      Aktualisiere Empfehlungen...
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    <AnimatePresence>
                      {/* Show search results if searching */}
                      {searchTerm ? (
                        filteredSkills.length > 0 ? (
                          filteredSkills.slice(0, 10).map((skill, index) => (
                            <motion.div
                              key={skill.de}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 10 }}
                              transition={{ duration: 0.2, delay: index * 0.03 }}
                            >
                              <SkillBadge skill={skill} onAdd={handleAddSkill} />
                            </motion.div>
                          ))
                        ) : (
                          <p className="text-sm text-slate-500 dark:text-slate-400 py-2">
                            Keine passenden Fähigkeiten gefunden
                          </p>
                        )
                      ) : (
                        // Show combined suggestions when not searching
                        <>
                          {/* Job-specific skills first */}
                          {jobSpecificSkills.map((skill, index) => (
                            <motion.div
                              key={`job-${skill.de}`}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 10 }}
                              transition={{ duration: 0.2, delay: index * 0.03 }}
                            >
                              <SkillBadge skill={skill} onAdd={handleAddSkill} variant="job" />
                            </motion.div>
                          ))}
                        </>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Recommended Skills Section - only show when not searching */}
                {!searchTerm && recommendedSkills.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-3 flex items-center">
                      <Sparkles className="h-4 w-4 mr-1 text-green-500 dark:text-green-400" />
                      Basierend auf Ihren Fähigkeiten empfohlen:
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      <AnimatePresence>
                        {recommendedSkills.map((skill, index) => (
                          <motion.div
                            key={`rec-${skill.de}`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            transition={{ duration: 0.2, delay: index * 0.03 }}
                          >
                            <SkillBadge skill={skill} onAdd={handleAddSkill} variant="recommended" />
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex justify-center items-center h-20">
                <div className="inline-block animate-spin rounded-full h-6 w-6 border-2 border-indigo-300 dark:border-indigo-700 border-t-indigo-500 dark:border-t-indigo-500"></div>
                <span className="ml-2 text-slate-600 dark:text-slate-400">Lade Fähigkeiten...</span>
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-200 dark:border-slate-700 p-6 text-center">
          <div className="text-slate-400 dark:text-slate-500 mb-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mx-auto"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <path d="M12 17h.01" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-1">Wählen Sie zuerst einen Beruf</h3>
          <p className="text-slate-500 dark:text-slate-400">
            Ihre Fähigkeiten werden hier angezeigt, nachdem Sie Ihren aktuellen Beruf ausgewählt haben
          </p>
        </div>
      )}
    </div>
  )
}

// Reusable skill badge component with different variants
function SkillBadge({
  skill,
  onAdd,
  variant = "default",
}: {
  skill: Skill
  onAdd: (skill: Skill) => void
  variant?: "default" | "job" | "recommended"
}) {
  // Different styling based on variant
  const getBadgeClasses = () => {
    switch (variant) {
      case "job":
        return "py-1.5 px-3 text-base cursor-pointer border-indigo-200 dark:border-indigo-800/50 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-indigo-900/20 dark:hover:bg-indigo-900/30 dark:text-indigo-300 transition-colors flex items-center gap-1"
      case "recommended":
        return "py-1.5 px-3 text-base cursor-pointer border-green-200 dark:border-green-800/50 bg-green-50 hover:bg-green-100 text-green-700 dark:bg-green-900/20 dark:hover:bg-green-900/30 dark:text-green-300 transition-colors flex items-center gap-1"
      default:
        return "py-1.5 px-3 text-base cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1"
    }
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Badge variant="outline" className={getBadgeClasses()} onClick={() => onAdd(skill)}>
            {variant === "recommended" && <Sparkles className="h-3 w-3 mr-1 text-green-500 dark:text-green-400" />}
            {skill.de}
            {skill.description && <Info className="h-3 w-3 ml-1 text-slate-400 dark:text-slate-500" />}
          </Badge>
        </TooltipTrigger>
        {skill.description && (
          <TooltipContent side="top" className="max-w-xs">
            <p>{skill.description}</p>
          </TooltipContent>
        )}
      </Tooltip>
    </TooltipProvider>
  )
}

// Import Search icon
function Search(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </svg>
  )
}
