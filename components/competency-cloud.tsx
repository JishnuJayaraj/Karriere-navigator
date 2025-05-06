"use client"

import type React from "react"
import { useRef, useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { X, Sparkles, Info } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import type { Job, Skill } from "./career-canvas"
import { getSkillRecommendations } from "@/services/api"
import { getAllSkills, getJobSkills } from "@/app/actions"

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
  const [isLoadingAllSkills, setIsLoadingAllSkills] = useState(true)
  const [isLoadingRecommendations, setIsLoadingRecommendations] = useState(false)
  const [recommendedSkills, setRecommendedSkills] = useState<Skill[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const fetchSkills = async () => {
    setIsLoadingAllSkills(true)
    try {
      console.log("Calling getAllSkills action..."); // Log before calling
      const skills = await getAllSkills()
      if (!Array.isArray(skills)) {
        console.error("Data received from getAllSkills is not an array:", skills);
        console.log("Fetched all skills in component: INVALID DATA", skills); // Log the fetched skills array
        setAllSkills([]); // Set to empty array if not valid
      } else {
        console.log(`Fetched all skills in component (count: ${skills.length}):`, skills);
        setAllSkills(skills)
      }
    } catch (error) {
      console.error("Failed to fetch skills:", error)
      setAllSkills([])
    } finally {
      setIsLoadingAllSkills(false)
    }
  }

  useEffect(() => {
    fetchSkills()
  }, [])

  
  useEffect(() => {
    if (!selectedJob) {
      setSuggestedSkills([])
      setSelectedSkills([])
      setRecommendedSkills([])
      return
    }

    setIsLoading(true)
    
    // Fetch skills for the selected job using the getJobSkills function
    const fetchJobSkills = async () => {
      try {
        console.log('Fetching skills for job:', selectedJob.de);
        const jobSkillNames = await getJobSkills(selectedJob.de);
        console.log('Fetched job skills:', jobSkillNames);
        
        const mappedSkills = jobSkillNames.map((skillName) => {
          const skillObj = allSkills.find((s) => s.de === skillName)
          return skillObj || { en: "", de: skillName, description: null }
        })
        
        setSuggestedSkills(mappedSkills)
      } catch (error) {
        console.error('Error fetching job skills:', error);
        setSuggestedSkills([])
      } finally {
        setIsLoading(false)
      }
    };
    
    fetchJobSkills()
  }, [selectedJob])

  useEffect(() => {
    onSkillChange(selectedSkills)
  }, [selectedSkills, onSkillChange])

  const updateSkillRecommendations = async () => {
    if (selectedSkills.length === 0 || isLoadingAllSkills) {
      setRecommendedSkills([])
      return
    }

    setIsLoadingRecommendations(true)
    try {
      const skillNames = selectedSkills.map((skill) => skill.de)
      const recommendations = await getSkillRecommendations(skillNames)

      const mappedRecommendations = recommendations
        .map((rec: { name: string }) => {
          const skillObj = allSkills.find((s) => s.de === rec.name)
          return skillObj || { en: "", de: rec.name, description: null }
        })
        .filter((skill: Skill) => !selectedSkills.some((s) => s.de === skill.de))

      setRecommendedSkills(mappedRecommendations)
    } catch (error) {
      console.error("Error updating skill recommendations:", error)
    } finally {
      setIsLoadingRecommendations(false)
    }
  }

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

  const getFilteredSkills = () => {
    if (!searchTerm.trim()) {
      return []
    }

    // console.log(`Filtering with searchTerm: "${searchTerm}"`); // Uncomment for verbose logging
    return allSkills.filter((skill) => {
      const skillNameLower = skill.de.toLowerCase();
      const searchTermLower = searchTerm.toLowerCase();
      const isIncluded = skillNameLower.includes(searchTermLower);
      const isSelected = selectedSkills.some((s) => s.de === skill.de);

      // Log specifically when checking for 'personalauswahl'
      if (skillNameLower.includes('personalauswahl')) {
        console.log(`Checking skill: ${skill.de}, searchTerm: ${searchTerm}, isIncluded: ${isIncluded}, isSelected: ${isSelected}`);
      }

      return isIncluded && !isSelected;
    });
  }

  const filteredSkills = getFilteredSkills()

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
      {isLoadingAllSkills && <p className="text-center text-slate-400">Lade Fähigkeiten...</p>}

      {!isLoadingAllSkills && selectedJob ? (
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
                setTimeout(() => setShowSuggestions(false), 200)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchTerm.trim() && filteredSkills.length > 0) {
                  handleSelectSkill(filteredSkills[0])
                  e.preventDefault()
                }
              }}
              className="pl-10 py-6 h-auto text-lg bg-black/30 backdrop-blur-xl border-white/10 text-white rounded-xl"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />

            <AnimatePresence>
              {showSuggestions && searchTerm.trim().length >= 2 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute z-10 mt-1 w-full bg-black/30 backdrop-blur-xl rounded-xl shadow-lg border border-white/10 overflow-hidden"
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
                                  className="ml-2 h-5 w-5 rounded-full flex items-center justify-center bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 transition-colors"
                                  aria-label="Entfernen"
                                  title="Diese Kompetenz entfernen"
                                >
                                  <span className="text-white font-bold text-lg leading-none select-none">×</span>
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

            {!isLoading ? (
              <div>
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

                  {selectedSkills.length > 0 && isLoadingRecommendations && (
                    <div className="flex items-center h-8 text-sm text-slate-500 dark:text-slate-400 mb-3">
                      <div className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-indigo-300 dark:border-indigo-700 border-t-indigo-500 dark:border-t-indigo-500 mr-2"></div>
                      Aktualisiere Empfehlungen...
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2">
                    <AnimatePresence>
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
                        <>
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

function SkillBadge({
  skill,
  onAdd,
  variant = "default",
}: {
  skill: Skill
  onAdd: (skill: Skill) => void
  variant?: "default" | "job" | "recommended"
}) {
  const getBadgeClasses = () => {
    switch (variant) {
      case "job":
        return "py-1.5 px-3 text-base cursor-pointer border-primary/20 dark:border-primary/30 bg-primary/10 hover:bg-primary/20 text-primary dark:bg-primary/10 dark:hover:bg-primary/20 dark:text-primary/90 transition-colors flex items-center gap-1"
      case "recommended":
        return "py-1.5 px-3 text-base cursor-pointer border-primary/20 dark:border-primary/30 bg-accent hover:bg-accent/80 text-accent-foreground dark:bg-accent/20 dark:hover:bg-accent/30 dark:text-accent-foreground/90 transition-colors flex items-center gap-1"
      default:
        return "py-1.5 px-3 text-base cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1"
    }
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Badge variant="outline" className={getBadgeClasses()} onClick={() => onAdd(skill)}>
            {variant === "recommended" && <Sparkles className="h-3 w-3 mr-1 text-primary dark:text-primary/90" />}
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
