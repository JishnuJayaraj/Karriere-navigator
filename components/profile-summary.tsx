"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { CardContent, CardHeader, CardTitle } from "@/components/card"
import { Badge } from "@/components/badge"
import { Sparkles, User, Briefcase, Lightbulb, ArrowRight, Loader2 } from "lucide-react"
import { Button } from "@/components/button"
import type { Job, Skill } from "./career-canvas"

interface ProfileSummaryProps {
  currentJob: Job | null
  skills: Skill[]
  onContinue: () => void
}

export function ProfileSummary({ currentJob, skills, onContinue }: ProfileSummaryProps) {
  const [summary, setSummary] = useState<string>("")
  const [strengths, setStrengths] = useState<string[]>([])
  const [opportunities, setOpportunities] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!currentJob || skills.length === 0) return

    // Simulate API call to generate summary
    setIsLoading(true)
    const timer = setTimeout(() => {
      generateProfileSummary(currentJob, skills)
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [currentJob, skills])

  // Mock function to generate profile summary
  // In a real implementation, this would call an AI API
  const generateProfileSummary = (job: Job, userSkills: Skill[]) => {
    const skillNames = userSkills.map((skill) => skill.de).join(", ")

    // Generate summary based on job and skills
    const summaryText = `Als erfahrene/r ${job.de} verfügen Sie über ein vielseitiges Kompetenzprofil. Ihre Fähigkeiten in ${skillNames.split(", ").slice(0, 3).join(", ")} und weiteren Bereichen machen Sie zu einem wertvollen Fachexperten. Basierend auf Ihrem Profil sehen wir großes Potenzial für Ihre berufliche Weiterentwicklung in verwandten Berufsfeldern.`

    setSummary(summaryText)

    // Generate strengths
    const strengthsList = [
      `Fundierte Expertise als ${job.de}`,
      `Starke ${userSkills[0]?.de || "technische"} Kompetenzen`,
      `Vielseitiges Skillset mit ${userSkills.length} Kernkompetenzen`,
      `Erfahrung in komplexen Fachbereichen`,
    ]
    setStrengths(strengthsList)

    // Generate opportunities
    const opportunitiesList = [
      "Potenzial für Führungspositionen in Ihrem Fachbereich",
      "Möglichkeit zur Spezialisierung in Wachstumsbereichen",
      "Gute Aussichten für berufliche Weiterentwicklung",
      "Chancen in angrenzenden Berufsfeldern mit Ihren Kernkompetenzen",
    ]
    setOpportunities(opportunitiesList)
  }

  if (!currentJob || skills.length === 0) {
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-black/30 backdrop-blur-xl rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-8 md:p-10 border border-white/10"
    >
      <CardHeader className="px-0 pt-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-brand-500/20 p-2 rounded-full">
            <Sparkles className="h-6 w-6 text-brand-400" />
          </div>
          <CardTitle className="text-2xl font-bold text-white">Ihr KI-generiertes Profil</CardTitle>
        </div>
      </CardHeader>

      <CardContent className="px-0 pb-0">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <Loader2 className="h-12 w-12 text-brand-400 animate-spin mb-4" />
            <p className="text-white/70 text-lg">Analysiere Ihr Profil...</p>
            <p className="text-white/50 text-sm mt-2">Unsere KI erstellt eine personalisierte Zusammenfassung</p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Profile Overview */}
            <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10">
              <div className="flex items-start gap-4">
                <div className="bg-brand-500/20 p-3 rounded-full mt-1">
                  <User className="h-6 w-6 text-brand-400" />
                </div>
                <div>
                  <h3 className="text-xl font-medium text-white mb-2">Profil-Übersicht</h3>
                  <p className="text-white/80 leading-relaxed">{summary}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <Badge className="bg-brand-500/20 text-brand-300 border-brand-500/30 px-3 py-1">
                      {currentJob.de}
                    </Badge>
                    {skills.slice(0, 5).map((skill, index) => (
                      <Badge key={index} className="bg-white/10 text-white/90 border-white/20 px-3 py-1">
                        {skill.de}
                      </Badge>
                    ))}
                    {skills.length > 5 && (
                      <Badge className="bg-white/5 text-white/70 border-white/10 px-3 py-1">
                        +{skills.length - 5} weitere
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Two-column layout for strengths and opportunities */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Strengths */}
              <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-green-500/20 p-2 rounded-full">
                    <Briefcase className="h-5 w-5 text-green-400" />
                  </div>
                  <h3 className="text-lg font-medium text-white">Ihre Stärken</h3>
                </div>
                <ul className="space-y-3">
                  {strengths.map((strength, index) => (
                    <li key={index} className="flex items-start gap-2 text-white/80">
                      <div className="min-w-5 mt-1">
                        <div className="h-2 w-2 rounded-full bg-green-400"></div>
                      </div>
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Opportunities */}
              <div className="bg-white/5 backdrop-blur-md rounded-xl p-6 border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-brand-500/20 p-2 rounded-full">
                    <Lightbulb className="h-5 w-5 text-brand-400" />
                  </div>
                  <h3 className="text-lg font-medium text-white">Karriere-Chancen</h3>
                </div>
                <ul className="space-y-3">
                  {opportunities.map((opportunity, index) => (
                    <li key={index} className="flex items-start gap-2 text-white/80">
                      <div className="min-w-5 mt-1">
                        <div className="h-2 w-2 rounded-full bg-brand-400"></div>
                      </div>
                      {opportunity}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Continue Button */}
            <div className="flex justify-center mt-6">
              <Button
                onClick={onContinue}
                size="lg"
                className="bg-brand-500 hover:bg-brand-600 text-white px-10 py-7 h-auto text-lg rounded-full shadow-[0_0_15px_rgba(249,115,22,0.3)] hover:shadow-[0_0_20px_rgba(249,115,22,0.5)] transition-all duration-300 group"
              >
                <span className="flex items-center">
                  Karrieremöglichkeiten entdecken
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </span>
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </motion.div>
  )
}
