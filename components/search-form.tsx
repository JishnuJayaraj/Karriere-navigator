"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import { Badge } from "@/components/ui/badge"
import { X, Plus, Loader2 } from "lucide-react"
import { Command, CommandEmpty, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

// Types for our API responses
interface JobSuggestion {
  id: string
  title: string
}

interface CompetencySuggestion {
  id: string
  name: string
}

export function SearchForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [jobTitle, setJobTitle] = useState("")
  const [jobSuggestions, setJobSuggestions] = useState<JobSuggestion[]>([])
  const [isLoadingJobs, setIsLoadingJobs] = useState(false)
  const [showJobSuggestions, setShowJobSuggestions] = useState(false)

  const [competencyInput, setCompetencyInput] = useState("")
  const [selectedCompetencies, setSelectedCompetencies] = useState<CompetencySuggestion[]>([])
  const [competencySuggestions, setCompetencySuggestions] = useState<CompetencySuggestion[]>([])
  const [relatedCompetencies, setRelatedCompetencies] = useState<CompetencySuggestion[]>([])
  const [isLoadingCompetencies, setIsLoadingCompetencies] = useState(false)
  const [showCompetencySuggestions, setShowCompetencySuggestions] = useState(false)

  const [showRelatedPopover, setShowRelatedPopover] = useState(false)
  const [activeCompetency, setActiveCompetency] = useState<CompetencySuggestion | null>(null)

  const competencyInputRef = useRef<HTMLInputElement>(null)

  // Fetch job title suggestions when user types
  useEffect(() => {
    if (jobTitle.trim().length < 2) {
      setJobSuggestions([])
      return
    }

    const fetchJobSuggestions = async () => {
      setIsLoadingJobs(true)
      try {
        // Replace with your actual API endpoint
        // const response = await fetch(`/api/job-suggestions?query=${encodeURIComponent(jobTitle)}`)
        // const data = await response.json()
        // setJobSuggestions(data)

        // Mock API response for demonstration
        setTimeout(() => {
          const mockSuggestions = [
            { id: "1", title: "Software Engineer" },
            { id: "2", title: "Software Developer" },
            { id: "3", title: "Software Architect" },
            { id: "4", title: "Frontend Developer" },
            { id: "5", title: "Backend Developer" },
          ].filter((job) => job.title.toLowerCase().includes(jobTitle.toLowerCase()))

          setJobSuggestions(mockSuggestions)
          setIsLoadingJobs(false)
        }, 500)
      } catch (error) {
        console.error("Error fetching job suggestions:", error)
        setIsLoadingJobs(false)
      }
    }

    const debounce = setTimeout(() => {
      fetchJobSuggestions()
    }, 300)

    return () => clearTimeout(debounce)
  }, [jobTitle])

  // Fetch competency suggestions based on job title
  useEffect(() => {
    if (!jobTitle || jobTitle.trim().length < 2) {
      return
    }

    const fetchCompetencySuggestions = async () => {
      setIsLoadingCompetencies(true)
      try {
        // Replace with your actual API endpoint
        // const response = await fetch(`/api/competency-suggestions?jobTitle=${encodeURIComponent(jobTitle)}`)
        // const data = await response.json()
        // setCompetencySuggestions(data)

        // Mock API response for demonstration
        setTimeout(() => {
          const mockSuggestions = [
            { id: "1", name: "JavaScript" },
            { id: "2", name: "React" },
            { id: "3", name: "TypeScript" },
            { id: "4", name: "Node.js" },
            { id: "5", name: "REST API" },
            { id: "6", name: "GraphQL" },
            { id: "7", name: "Git" },
            { id: "8", name: "CI/CD" },
          ]

          setCompetencySuggestions(mockSuggestions)
          setIsLoadingCompetencies(false)
        }, 700)
      } catch (error) {
        console.error("Error fetching competency suggestions:", error)
        setIsLoadingCompetencies(false)
      }
    }

    const debounce = setTimeout(() => {
      fetchCompetencySuggestions()
    }, 500)

    return () => clearTimeout(debounce)
  }, [jobTitle])

  // Fetch related competencies when a competency is selected
  const fetchRelatedCompetencies = async (competency: CompetencySuggestion) => {
    try {
      // Replace with your actual API endpoint
      // const response = await fetch(`/api/related-competencies?competencyId=${competency.id}`)
      // const data = await response.json()
      // setRelatedCompetencies(data)

      // Mock API response for demonstration
      setTimeout(() => {
        const mockRelated = {
          JavaScript: [
            { id: "9", name: "ES6" },
            { id: "10", name: "Webpack" },
            { id: "11", name: "Babel" },
          ],
          React: [
            { id: "12", name: "Redux" },
            { id: "13", name: "React Router" },
            { id: "14", name: "React Hooks" },
          ],
          TypeScript: [
            { id: "15", name: "Type Definitions" },
            { id: "16", name: "Interfaces" },
            { id: "17", name: "Generics" },
          ],
          "Node.js": [
            { id: "18", name: "Express" },
            { id: "19", name: "MongoDB" },
            { id: "20", name: "API Development" },
          ],
        }[competency.name] || [
          { id: "21", name: "Agile" },
          { id: "22", name: "Scrum" },
          { id: "23", name: "Kanban" },
        ]

        setRelatedCompetencies(mockRelated)
      }, 300)
    } catch (error) {
      console.error("Error fetching related competencies:", error)
    }
  }

  // Fix the handleSelectJob function to load competencies when a job is selected
  const handleSelectJob = (job: JobSuggestion) => {
    setJobTitle(job.title)
    setShowJobSuggestions(false)

    // Explicitly fetch competency suggestions when a job is selected
    setIsLoadingCompetencies(true)
    // In a real app, you would call your API here
    // fetchCompetencySuggestions(job.title)

    // Mock API response for demonstration
    setTimeout(() => {
      const mockSuggestions = [
        { id: "1", name: "JavaScript" },
        { id: "2", name: "React" },
        { id: "3", name: "TypeScript" },
        { id: "4", name: "Node.js" },
        { id: "5", name: "REST API" },
        { id: "6", name: "GraphQL" },
        { id: "7", name: "Git" },
        { id: "8", name: "CI/CD" },
      ]

      setCompetencySuggestions(mockSuggestions)
      setIsLoadingCompetencies(false)
    }, 700)
  }

  const handleAddCompetency = (competency: CompetencySuggestion) => {
    if (!selectedCompetencies.some((c) => c.id === competency.id)) {
      setSelectedCompetencies([...selectedCompetencies, competency])
      setCompetencyInput("")
      fetchRelatedCompetencies(competency)
      setActiveCompetency(competency)
      setShowRelatedPopover(true)
    }
    setShowCompetencySuggestions(false)
  }

  const handleRemoveCompetency = (id: string) => {
    setSelectedCompetencies(selectedCompetencies.filter((c) => c.id !== id))
    if (activeCompetency && activeCompetency.id === id) {
      setShowRelatedPopover(false)
      setActiveCompetency(null)
    }
  }

  // Update the handleShowRelated function to better position the popover
  const handleShowRelated = (competency: CompetencySuggestion) => {
    setActiveCompetency(competency)
    fetchRelatedCompetencies(competency)

    // Close and reopen to ensure proper positioning
    setShowRelatedPopover(false)
    setTimeout(() => {
      setShowRelatedPopover(true)
    }, 10)
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsLoading(true)

    // Prepare data for submission
    const formData = {
      jobTitle,
      competencies: selectedCompetencies.map((c) => c.name),
    }

    // Simulate API call to backend service
    setTimeout(() => {
      console.log("Submitting data:", formData)

      // In a real app, you would send the data to your backend
      // const response = await fetch('/api/job-search', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData)
      // })

      setIsLoading(false)

      // Update URL with search parameters
      const params = new URLSearchParams()
      if (jobTitle) params.set("job", jobTitle)
      if (selectedCompetencies.length > 0) {
        params.set("skills", selectedCompetencies.map((c) => c.name).join(","))
      }

      router.push(`/?${params.toString()}`)
    }, 1500)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Job Title Input with Suggestions */}
      <div className="space-y-2">
        <label htmlFor="jobTitle" className="text-sm font-medium leading-none">
          Current Job Title
        </label>
        <div className="relative">
          <Input
            id="jobTitle"
            value={jobTitle}
            onChange={(e) => {
              setJobTitle(e.target.value)
              setShowJobSuggestions(true)
            }}
            onFocus={() => jobTitle.trim().length >= 2 && setShowJobSuggestions(true)}
            placeholder="e.g. Software Engineer, Marketing Manager"
            className="w-full"
          />

          {showJobSuggestions && jobTitle.trim().length >= 2 && (
            <div className="absolute z-10 w-full mt-1 bg-white rounded-md border shadow-lg">
              {isLoadingJobs ? (
                <div className="p-2 text-center text-sm text-gray-500">
                  <Loader2 className="h-4 w-4 animate-spin mx-auto" />
                  <span>Loading suggestions...</span>
                </div>
              ) : jobSuggestions.length > 0 ? (
                <ul className="max-h-60 overflow-auto py-1">
                  {jobSuggestions.map((job) => (
                    <li
                      key={job.id}
                      onClick={() => handleSelectJob(job)}
                      className="px-3 py-2 text-sm cursor-pointer hover:bg-gray-100"
                    >
                      {job.title}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="p-2 text-center text-sm text-gray-500">No suggestions found</div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Competencies Input with Suggestions */}
      <div className="space-y-2">
        <label htmlFor="competencies" className="text-sm font-medium leading-none">
          Your Skills & Competencies
        </label>

        <div className="border rounded-md p-2 min-h-[120px] bg-white">
          {/* Selected Competencies */}
          <div className="flex flex-wrap gap-2 mb-2">
            {selectedCompetencies.map((competency) => (
              <Badge
                key={competency.id}
                variant="secondary"
                className="pl-2 pr-1 py-1 flex items-center gap-1 cursor-default group"
              >
                <span>{competency.name}</span>
                <button
                  type="button"
                  onClick={() => handleRemoveCompetency(competency.id)}
                  className="h-4 w-4 rounded-full inline-flex items-center justify-center hover:bg-gray-200"
                >
                  <X className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  onClick={() => handleShowRelated(competency)}
                  className="h-4 w-4 rounded-full inline-flex items-center justify-center hover:bg-gray-200 ml-1"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>

          {/* Competency Input */}
          <div className="relative">
            <Input
              ref={competencyInputRef}
              value={competencyInput}
              onChange={(e) => {
                setCompetencyInput(e.target.value)
                setShowCompetencySuggestions(true)
              }}
              onFocus={() => setShowCompetencySuggestions(true)}
              placeholder={selectedCompetencies.length > 0 ? "Add more skills..." : "Type to add skills..."}
              className="border-0 shadow-none focus-visible:ring-0 p-0 text-sm"
            />

            {/* Competency Suggestions */}
            {showCompetencySuggestions && competencyInput.trim().length > 0 && (
              <div className="absolute z-10 w-full mt-1 bg-white rounded-md border shadow-lg">
                {isLoadingCompetencies ? (
                  <div className="p-2 text-center text-sm text-gray-500">
                    <Loader2 className="h-4 w-4 animate-spin mx-auto" />
                    <span>Loading suggestions...</span>
                  </div>
                ) : (
                  <ul className="max-h-60 overflow-auto py-1">
                    {competencySuggestions
                      .filter(
                        (c) =>
                          c.name.toLowerCase().includes(competencyInput.toLowerCase()) &&
                          !selectedCompetencies.some((sc) => sc.id === c.id),
                      )
                      .map((competency) => (
                        <li
                          key={competency.id}
                          onClick={() => handleAddCompetency(competency)}
                          className="px-3 py-2 text-sm cursor-pointer hover:bg-gray-100"
                        >
                          {competency.name}
                        </li>
                      ))}
                    {competencySuggestions.filter(
                      (c) =>
                        c.name.toLowerCase().includes(competencyInput.toLowerCase()) &&
                        !selectedCompetencies.some((sc) => sc.id === c.id),
                    ).length === 0 && (
                      <li className="px-3 py-2 text-sm text-gray-500">No matching competencies found</li>
                    )}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Related Competencies Popover */}
        {activeCompetency && (
          <Popover open={showRelatedPopover} onOpenChange={setShowRelatedPopover}>
            <PopoverTrigger asChild>
              <div className="hidden">Trigger</div>
            </PopoverTrigger>
            <PopoverContent className="w-[300px] p-0" align="center" side="right" alignOffset={0} sideOffset={5}>
              <div className="p-2 bg-muted/50 border-b">
                <h4 className="text-sm font-medium">Related to {activeCompetency.name}</h4>
              </div>
              <Command>
                <CommandList>
                  {relatedCompetencies.length > 0 ? (
                    relatedCompetencies
                      .filter((c) => !selectedCompetencies.some((sc) => sc.id === c.id))
                      .map((competency) => (
                        <CommandItem key={competency.id} onSelect={() => handleAddCompetency(competency)}>
                          <Plus className="mr-2 h-4 w-4" />
                          {competency.name}
                        </CommandItem>
                      ))
                  ) : (
                    <CommandEmpty>No related competencies found</CommandEmpty>
                  )}
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        )}
      </div>

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Searching...
          </>
        ) : (
          "Find New Opportunities"
        )}
      </Button>
    </form>
  )
}

