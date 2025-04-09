"use client"

import { useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Building2, MapPin, Briefcase, Clock } from "lucide-react"

interface Job {
  id: string
  title: string
  company: string
  location: string
  type: string
  salary: string
  posted: string
  skills: string[]
  match: number
}

export function JobResults() {
  const searchParams = useSearchParams()
  const jobQuery = searchParams.get("job")
  const skillsQuery = searchParams.get("skills")

  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (jobQuery || skillsQuery) {
      setLoading(true)

      // Simulate API call to get job recommendations
      setTimeout(() => {
        // Mock data - in a real app, this would come from your backend
        setJobs([
          {
            id: "1",
            title: "Senior Frontend Developer",
            company: "TechCorp Inc.",
            location: "San Francisco, CA (Remote)",
            type: "Full-time",
            salary: "$120,000 - $150,000",
            posted: "2 days ago",
            skills: ["React", "TypeScript", "CSS", "UI/UX"],
            match: 95,
          },
          {
            id: "2",
            title: "Product Manager",
            company: "InnovateSoft",
            location: "New York, NY",
            type: "Full-time",
            salary: "$110,000 - $140,000",
            posted: "1 week ago",
            skills: ["Product Strategy", "Agile", "User Research", "Analytics"],
            match: 88,
          },
          {
            id: "3",
            title: "Data Scientist",
            company: "DataDriven Co.",
            location: "Boston, MA (Hybrid)",
            type: "Full-time",
            salary: "$130,000 - $160,000",
            posted: "3 days ago",
            skills: ["Python", "Machine Learning", "SQL", "Data Visualization"],
            match: 82,
          },
        ])
        setLoading(false)
      }, 1500)
    }
  }, [jobQuery, skillsQuery])

  if (!jobQuery && !skillsQuery) {
    return (
      <div className="text-center py-8">
        <h3 className="text-lg font-medium text-gray-900">Ready to discover new opportunities?</h3>
        <p className="mt-2 text-gray-600">
          Enter your current job or skills above to get personalized job recommendations.
        </p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-medium text-gray-900">Finding matches...</h3>
        </div>
        {[1, 2, 3].map((i) => (
          <Card key={i}>
            <CardHeader className="pb-2">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent className="pb-2">
              <div className="flex flex-wrap gap-2 mb-4">
                <Skeleton className="h-5 w-16" />
                <Skeleton className="h-5 w-20" />
                <Skeleton className="h-5 w-24" />
              </div>
              <Skeleton className="h-4 w-full" />
            </CardContent>
            <CardFooter>
              <Skeleton className="h-5 w-28" />
            </CardFooter>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-gray-900">Recommended Jobs ({jobs.length})</h3>
        <p className="text-sm text-gray-500">Based on your profile</p>
      </div>

      {jobs.map((job) => (
        <Card key={job.id} className="overflow-hidden">
          <div className="absolute top-0 right-0 p-2">
            <Badge
              variant="outline"
              className={`font-semibold ${
                job.match > 90
                  ? "bg-green-50 text-green-700 border-green-200"
                  : job.match > 80
                    ? "bg-blue-50 text-blue-700 border-blue-200"
                    : "bg-orange-50 text-orange-700 border-orange-200"
              }`}
            >
              {job.match}% Match
            </Badge>
          </div>

          <CardHeader>
            <CardTitle className="text-xl">{job.title}</CardTitle>
            <CardDescription className="flex items-center gap-1">
              <Building2 className="h-3.5 w-3.5" />
              {job.company}
            </CardDescription>
          </CardHeader>

          <CardContent className="pb-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-500 mb-4">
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
                Posted {job.posted}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {job.skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="font-normal">
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>

          <CardFooter className="pt-2">
            <Button variant="outline" size="sm" className="mr-2">
              Save
            </Button>
            <Button size="sm">View Job</Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}

// Importing Button here to avoid circular dependency
import { Button } from "@/components/ui/button"

