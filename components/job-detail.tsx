"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Badge } from "@/components/badge"
import { Button } from "@/components/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/tabs"
import { Building2, MapPin, Calendar, ExternalLink, CheckCircle, ListChecks, Gift } from "lucide-react"
import type { JobPosting } from "./career-canvas"

interface JobDetailProps {
  jobPosting: JobPosting | null
  allPostings: JobPosting[]
  onSelectPosting: (posting: JobPosting) => void
}

export function JobDetail({ jobPosting, allPostings, onSelectPosting }: JobDetailProps) {
  const [activeTab, setActiveTab] = useState("details")

  if (!jobPosting) {
    return (
      <div className="text-center py-12">
        <p className="text-slate-600 dark:text-slate-400">Wählen Sie ein Stellenangebot aus der Liste aus.</p>
      </div>
    )
  }

  // Format date
  const formatDate = (dateString: string | null) => {
    if (!dateString) return "Nicht angegeben"

    const date = new Date(dateString)
    return new Intl.DateTimeFormat("de-DE", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(date)
  }

  // Clean HTML from text - improved to handle null values and better parsing
  const cleanHtml = (html: string | null | undefined) => {
    if (!html) return ""
    try {
      const doc = new DOMParser().parseFromString(html, "text/html")
      return doc.body.textContent || ""
    } catch (error) {
      console.error("Error parsing HTML:", error)
      return html.replace(/<[^>]*>?/gm, "") // Fallback: strip HTML tags with regex
    }
  }

  // Add error handling for external links
  const handleExternalLink = (url: string) => {
    if (!url || !url.startsWith("http")) {
      // If URL is invalid, use a fallback
      window.open("https://example.com/job-application", "_blank")
    } else {
      window.open(url, "_blank")
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Job listings sidebar */}
      <div className="lg:col-span-1 order-2 lg:order-1">
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
          <h3 className="font-medium text-slate-800 dark:text-slate-200 mb-4">
            Weitere Stellenangebote ({allPostings.length})
          </h3>

          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
            {allPostings.map((posting, index) => (
              <motion.div
                key={posting.uuid}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
              >
                <Card
                  className={`cursor-pointer hover:border-blue-300 dark:hover:border-blue-700 transition-colors ${
                    posting.uuid === jobPosting.uuid ? "border-blue-500 dark:border-blue-600" : ""
                  }`}
                  onClick={() => onSelectPosting(posting)}
                >
                  <CardHeader className="p-3 pb-2">
                    <CardTitle className="text-base line-clamp-2">{posting.text.title}</CardTitle>
                    <CardDescription className="text-xs flex items-center gap-1">
                      <Building2 className="h-3 w-3" />
                      {posting.company || posting.companyCleaned || "Unbekanntes Unternehmen"}
                    </CardDescription>
                  </CardHeader>
                  <CardFooter className="p-3 pt-0 flex justify-between items-center">
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {posting.addresses?.[0]?.place || "Standort nicht angegeben"}
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {Math.round(posting.score * 100)}%
                    </Badge>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Job detail main content */}
      <div className="lg:col-span-2 order-1 lg:order-2">
        <Card className="border-slate-200 dark:border-slate-700">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-2xl text-slate-800 dark:text-slate-100">{jobPosting.text.title}</CardTitle>
                <CardDescription className="text-base flex items-center gap-1 mt-1">
                  <Building2 className="h-4 w-4" />
                  {jobPosting.company || jobPosting.companyCleaned || "Unbekanntes Unternehmen"}
                </CardDescription>
              </div>
              <Badge variant="outline" className="text-sm px-2 py-1">
                {Math.round(jobPosting.score * 100)}% Match
              </Badge>
            </div>

            <div className="flex flex-wrap gap-4 mt-4 text-sm text-slate-600 dark:text-slate-400">
              {jobPosting.addresses && jobPosting.addresses.length > 0 && (
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {jobPosting.addresses[0].place}, {jobPosting.addresses[0].country}
                </div>
              )}

              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                Veröffentlicht: {formatDate(jobPosting.period.dateFrom)}
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <Tabs defaultValue="details" value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="mb-4">
                <TabsTrigger value="details">Details</TabsTrigger>
                <TabsTrigger value="requirements">Anforderungen</TabsTrigger>
                <TabsTrigger value="benefits">Vorteile</TabsTrigger>
              </TabsList>

              <TabsContent value="details" className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium text-slate-800 dark:text-slate-200 mb-2 flex items-center gap-2">
                    <ListChecks className="h-5 w-5 text-blue-500" />
                    Aufgaben
                  </h3>

                  {jobPosting.text.tasks && jobPosting.text.tasks.length > 0 ? (
                    <ul className="space-y-2 list-disc pl-5">
                      {jobPosting.text.tasks.map((task, index) => (
                        <li key={index} className="text-slate-700 dark:text-slate-300">
                          {cleanHtml(task)}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-slate-500 dark:text-slate-400">Keine detaillierten Aufgaben angegeben.</p>
                  )}
                </div>

                <div className="mt-4">
                  <h3 className="text-lg font-medium text-slate-800 dark:text-slate-200 mb-2">Stellenbeschreibung</h3>
                  <div
                    className="text-slate-700 dark:text-slate-300 prose dark:prose-invert max-w-none"
                    dangerouslySetInnerHTML={{ __html: jobPosting.text.fulltext }}
                  />
                </div>
              </TabsContent>

              <TabsContent value="requirements" className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium text-slate-800 dark:text-slate-200 mb-2 flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    Anforderungen
                  </h3>

                  {jobPosting.text.requirements && jobPosting.text.requirements.length > 0 ? (
                    <ul className="space-y-2 list-disc pl-5">
                      {jobPosting.text.requirements.map((req, index) => (
                        <li key={index} className="text-slate-700 dark:text-slate-300">
                          {cleanHtml(req)}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-slate-500 dark:text-slate-400">Keine detaillierten Anforderungen angegeben.</p>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="benefits" className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium text-slate-800 dark:text-slate-200 mb-2 flex items-center gap-2">
                    <Gift className="h-5 w-5 text-purple-500" />
                    Vorteile & Benefits
                  </h3>

                  {jobPosting.text.benefits && jobPosting.text.benefits.length > 0 ? (
                    <ul className="space-y-2 list-disc pl-5">
                      {jobPosting.text.benefits.map((benefit, index) => (
                        <li key={index} className="text-slate-700 dark:text-slate-300">
                          {cleanHtml(benefit)}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-slate-500 dark:text-slate-400">Keine detaillierten Benefits angegeben.</p>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>

          <CardFooter className="flex justify-between border-t pt-6">
            <Button variant="outline">Speichern</Button>
            <Button
              className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
              onClick={() => handleExternalLink(jobPosting.link)}
            >
              Bewerben
              <ExternalLink className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}

