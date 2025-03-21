"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/badge"
import { Button } from "@/components/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/card"
import { Building2, MapPin, Briefcase, Clock, Star, ArrowUpRight, Bookmark } from "lucide-react"
import type { Job, Skill } from "./career-canvas"

interface JobMatch {
  id: string
  title: string
  company: string
  location: string
  type: string
  salary: string
  posted: string
  matchPercentage: number
  skills: string[]
}

interface JobMatchResultsProps {
  job: Job | null
  skills: Skill[]
}

export function JobMatchResults({ job, skills }: JobMatchResultsProps) {
  const [matches, setMatches] = useState<JobMatch[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate API call to get job matches
    setIsLoading(true)
    setTimeout(() => {
      // Mock data - in a real app, this would come from your backend
      const mockMatches: JobMatch[] = [
        {
          id: "1",
          title: "Senior Frontend Entwickler",
          company: "TechVision GmbH",
          location: "Berlin (Remote)",
          type: "Vollzeit",
          salary: "€65.000 - €85.000",
          posted: "vor 2 Tagen",
          matchPercentage: 95,
          skills: ["JavaScript", "React", "TypeScript", "CSS"],
        },
        {
          id: "2",
          title: "Produktmanager",
          company: "InnovateSoft",
          location: "München",
          type: "Vollzeit",
          salary: "€60.000 - €75.000",
          posted: "vor 1 Woche",
          matchPercentage: 88,
          skills: ["Produktstrategie", "Agile", "Marktanalyse", "Stakeholdermanagement"],
        },
        {
          id: "3",
          title: "Data Scientist",
          company: "DataDriven GmbH",
          location: "Hamburg (Hybrid)",
          type: "Vollzeit",
          salary: "€70.000 - €90.000",
          posted: "vor 3 Tagen",
          matchPercentage: 82,
          skills: ["Python", "Machine Learning", "SQL", "Datenvisualisierung"],
        },
      ]

      setMatches(mockMatches)
      setIsLoading(false)
    }, 1000)
  }, [job, skills])

  return (
    <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg rounded-2xl shadow-xl p-6 md:p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center">
            <Star className="h-6 w-6 text-yellow-500 mr-2 fill-yellow-500" />
            Ihre Karrieremöglichkeiten
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mt-1">
            Basierend auf Ihrem Profil als <span className="font-medium">{job?.de}</span> mit {skills.length}{" "}
            Fähigkeiten
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="text-slate-600 dark:text-slate-300">
            Ergebnisse filtern
          </Button>
          <Button variant="outline" size="sm" className="text-slate-600 dark:text-slate-300">
            Suche speichern
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="border border-slate-200 dark:border-slate-700">
              <CardHeader className="pb-2 space-y-2">
                <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-3/4 animate-pulse"></div>
                <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2 animate-pulse"></div>
              </CardHeader>
              <CardContent className="pb-2">
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-16 animate-pulse"></div>
                    <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-20 animate-pulse"></div>
                  </div>
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full animate-pulse"></div>
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full animate-pulse"></div>
                </div>
              </CardContent>
              <CardFooter>
                <div className="h-9 bg-slate-200 dark:bg-slate-700 rounded w-full animate-pulse"></div>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matches.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <Card className="border border-slate-200 dark:border-slate-700 overflow-hidden group hover:shadow-md transition-all duration-200">
                <div className="absolute top-0 right-0 p-2">
                  <Badge
                    variant="outline"
                    className={`font-semibold ${
                      job.matchPercentage > 90
                        ? "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800"
                        : job.matchPercentage > 80
                          ? "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800"
                          : "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-400 dark:border-orange-800"
                    }`}
                  >
                    {job.matchPercentage}% Match
                  </Badge>
                </div>

                <CardHeader>
                  <CardTitle className="text-xl text-slate-800 dark:text-slate-100">{job.title}</CardTitle>
                  <CardDescription className="flex items-center gap-1 text-slate-600 dark:text-slate-400">
                    <Building2 className="h-3.5 w-3.5" />
                    {job.company}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pb-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-600 dark:text-slate-400 mb-4">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {job.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Briefcase className="h-3.5 w-3.5" />
                      {job.type}
                    </div>
                    <div className="flex items-center gap-1">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3.5 w-3.5"
                      >
                        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                      </svg>
                      {job.salary}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {job.posted}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {job.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="font-normal bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-0"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="pt-2">
                  <div className="flex gap-2 w-full">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Bookmark className="h-4 w-4 mr-1" />
                      Speichern
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 group-hover:shadow-sm"
                    >
                      Anzeigen
                      <ArrowUpRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

