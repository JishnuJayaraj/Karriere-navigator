"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/badge"
import { Input } from "@/components/input"
import { X, Plus, Sparkles, Info } from "lucide-react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/popover"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/tooltip"
import type { Job, Skill } from "./career-canvas"
import skillsData from "@/data/skills.json"

interface CompetencyCloudProps {
  selectedJob: Job | null
  onSkillChange: (skills: Skill[]) => void
}

export function CompetencyCloud({ selectedJob, onSkillChange }: CompetencyCloudProps) {
  const [selectedSkills, setSelectedSkills] = useState<Skill[]>([])
  const [suggestedSkills, setSuggestedSkills] = useState<Skill[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [activeSkill, setActiveSkill] = useState<Skill | null>(null)
  const [relatedSkills, setRelatedSkills] = useState<Skill[]>([])
  const [showRelatedPopover, setShowRelatedPopover] = useState(false)
  const [allSkills, setAllSkills] = useState<Skill[]>([])
  const popoverTriggerRef = useRef<HTMLButtonElement>(null)

  // Initialize all skills from the JSON data
  useEffect(() => {
    setAllSkills(skillsData)
  }, [])

  // Load skills when job changes
  useEffect(() => {
    if (!selectedJob) {
      setSuggestedSkills([])
      setSelectedSkills([])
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

  const handleAddSkill = (skill: Skill) => {
    if (!selectedSkills.some((s) => s.de === skill.de)) {
      const newSkills = [...selectedSkills, skill]
      setSelectedSkills(newSkills)

      // Find related skills
      findRelatedSkills(skill)
      setActiveSkill(skill)
      setShowRelatedPopover(true)
    }
  }

  const handleRemoveSkill = (skillName: string) => {
    setSelectedSkills(selectedSkills.filter((s) => s.de !== skillName))
    if (activeSkill?.de === skillName) {
      setShowRelatedPopover(false)
      setActiveSkill(null)
    }
  }

  const findRelatedSkills = (skill: Skill) => {
    // For this demo, we'll use a simple algorithm to find related skills
    // In a real app, this would come from your API

    // Get random skills that aren't already selected
    const availableSkills = allSkills.filter(
      (s) => !selectedSkills.some((selected) => selected.de === s.de) && s.de !== skill.de,
    )

    // Take 3-5 random skills as "related"
    const count = Math.floor(Math.random() * 3) + 3
    const randomSkills = availableSkills.sort(() => 0.5 - Math.random()).slice(0, count)

    setTimeout(() => {
      setRelatedSkills(randomSkills)
    }, 300)
  }

  const handleShowRelated = (skill: Skill) => {
    setActiveSkill(skill)
    findRelatedSkills(skill)
    setShowRelatedPopover(true)
  }

  // Filter skills based on search term
  const getFilteredSkills = () => {
    if (!searchTerm.trim()) {
      return suggestedSkills.filter((skill) => !selectedSkills.some((s) => s.de === skill.de))
    }

    return allSkills.filter(
      (skill) =>
        skill.de.toLowerCase().includes(searchTerm.toLowerCase()) && !selectedSkills.some((s) => s.de === skill.de),
    )
  }

  const filteredSkills = getFilteredSkills()

  return (
    <div className="space-y-4">
      {selectedJob ? (
        <>
          <div className="relative">
            <Input
              type="text"
              placeholder="Nach Fähigkeiten suchen..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 py-6 h-auto text-lg bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-xl"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          </div>

          <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-200 dark:border-slate-700 p-4 min-h-[200px]">
            <div className="flex flex-wrap gap-2 mb-4">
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
                            className="pl-3 pr-1 py-1.5 text-base flex items-center gap-1 group bg-indigo-100 hover:bg-indigo-200 text-indigo-700 dark:bg-indigo-900/50 dark:hover:bg-indigo-800/60 dark:text-indigo-300 border-0"
                          >
                            <span>{skill.de}</span>
                            {skill.description && (
                              <Info className="h-3 w-3 text-indigo-500 dark:text-indigo-400 opacity-70" />
                            )}
                            <button
                              type="button"
                              onClick={() => handleRemoveSkill(skill.de)}
                              className="h-5 w-5 rounded-full inline-flex items-center justify-center hover:bg-indigo-200 dark:hover:bg-indigo-800 transition-colors"
                            >
                              <X className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleShowRelated(skill)}
                              ref={skill.de === activeSkill?.de ? popoverTriggerRef : null}
                              className="h-5 w-5 rounded-full inline-flex items-center justify-center hover:bg-indigo-200 dark:hover:bg-indigo-800 transition-colors ml-1"
                            >
                              <Plus className="h-3 w-3" />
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

            {selectedSkills.length === 0 && !isLoading && (
              <div className="text-center py-8 text-slate-500 dark:text-slate-400">
                <Sparkles className="h-8 w-8 mx-auto mb-2 text-indigo-500 dark:text-indigo-400" />
                <p>Wählen Sie Fähigkeiten aus den Vorschlägen unten</p>
              </div>
            )}

            {isLoading ? (
              <div className="flex justify-center items-center h-20">
                <div className="inline-block animate-spin rounded-full h-6 w-6 border-2 border-indigo-300 dark:border-indigo-700 border-t-indigo-500 dark:border-t-indigo-500"></div>
                <span className="ml-2 text-slate-600 dark:text-slate-400">Lade Fähigkeiten...</span>
              </div>
            ) : (
              <div className="mt-4">
                <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">
                  {searchTerm ? "Passende Fähigkeiten:" : "Empfohlene Fähigkeiten für Ihren Beruf:"}
                </h3>
                <div className="flex flex-wrap gap-2">
                  <AnimatePresence>
                    {filteredSkills.map((skill, index) => (
                      <motion.div
                        key={skill.de}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2, delay: index * 0.03 }}
                      >
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Badge
                                variant="outline"
                                className="py-1.5 px-3 text-base cursor-pointer hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors flex items-center gap-1"
                                onClick={() => handleAddSkill(skill)}
                              >
                                {skill.de}
                                {skill.description && <Info className="h-3 w-3 text-slate-400 dark:text-slate-500" />}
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

                  {filteredSkills.length === 0 && searchTerm && (
                    <p className="text-sm text-slate-500 dark:text-slate-400 py-2">
                      Keine passenden Fähigkeiten gefunden
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Related Skills Popover */}
          {activeSkill && (
            <Popover open={showRelatedPopover} onOpenChange={setShowRelatedPopover}>
              <PopoverTrigger asChild>
                <button ref={popoverTriggerRef} className="hidden">
                  Trigger
                </button>
              </PopoverTrigger>
              <PopoverContent
                className="w-[300px] p-0 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-lg"
                side="right"
                align="start"
                sideOffset={5}
              >
                <div className="p-3 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 rounded-t-lg">
                  <h4 className="text-sm font-medium flex items-center">
                    <Sparkles className="h-4 w-4 mr-2 text-indigo-500 dark:text-indigo-400" />
                    Verwandte Fähigkeiten zu <span className="font-bold ml-1">{activeSkill.de}</span>
                  </h4>
                </div>
                <div className="p-3">
                  <div className="flex flex-wrap gap-2">
                    <AnimatePresence>
                      {relatedSkills.map((skill, index) => (
                        <motion.div
                          key={skill.de}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ duration: 0.2, delay: index * 0.05 }}
                        >
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Badge
                                  variant="outline"
                                  className="py-1 px-2 cursor-pointer hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors flex items-center"
                                  onClick={() => handleAddSkill(skill)}
                                >
                                  <Plus className="h-3 w-3 mr-1" />
                                  {skill.de}
                                  {skill.description && (
                                    <Info className="h-3 w-3 ml-1 text-slate-400 dark:text-slate-500" />
                                  )}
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

                    {relatedSkills.length === 0 && (
                      <p className="text-sm text-slate-500 dark:text-slate-400 py-2">
                        Keine verwandten Fähigkeiten gefunden
                      </p>
                    )}
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          )}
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
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}

