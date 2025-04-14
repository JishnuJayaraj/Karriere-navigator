"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

interface JobFiltersProps {
  onFilterChange: (filters: any) => void
  currentFilters: {
    employmentTypes: string[]
    contractTypes: string[]
    location: string
  }
}

export function JobFilters({ onFilterChange, currentFilters }: JobFiltersProps) {
  const [filters, setFilters] = useState(currentFilters)

  // Employment type options
  const employmentTypes = [
    { id: "FULL_TIME", label: "Vollzeit" },
    { id: "PART_TIME", label: "Teilzeit" },
    { id: "MINI_JOB", label: "Minijob" },
  ]

  // Contract type options
  const contractTypes = [
    { id: "PERMANENT", label: "Unbefristet" },
    { id: "TEMPORARY", label: "Befristet" },
  ]

  // Handle employment type checkbox changes
  const handleEmploymentTypeChange = (typeId: string, checked: boolean) => {
    const newEmploymentTypes = checked
      ? [...filters.employmentTypes, typeId]
      : filters.employmentTypes.filter((id) => id !== typeId)

    setFilters({
      ...filters,
      employmentTypes: newEmploymentTypes,
    })
  }

  // Handle contract type checkbox changes
  const handleContractTypeChange = (typeId: string, checked: boolean) => {
    const newContractTypes = checked
      ? [...filters.contractTypes, typeId]
      : filters.contractTypes.filter((id) => id !== typeId)

    setFilters({
      ...filters,
      contractTypes: newContractTypes,
    })
  }

  // Handle location input change
  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({
      ...filters,
      location: e.target.value,
    })
  }

  // Apply filters
  const applyFilters = () => {
    onFilterChange(filters)
  }

  // Reset filters
  const resetFilters = () => {
    const emptyFilters = {
      employmentTypes: [],
      contractTypes: [],
      location: "",
    }
    setFilters(emptyFilters)
    onFilterChange(emptyFilters)
  }

  return (
    <Card className="bg-white/5 border-white/10">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg text-white flex justify-between items-center">
          <span>Stellenangebote filtern</span>
          <Button variant="ghost" size="sm" onClick={resetFilters} className="h-8 text-white/70 hover:text-white">
            <X className="h-4 w-4 mr-1" />
            Zurücksetzen
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Employment Type Filter */}
          <div>
            <Label className="text-white mb-2 block">Beschäftigungsart</Label>
            <div className="space-y-2">
              {employmentTypes.map((type) => (
                <div key={type.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`employment-${type.id}`}
                    checked={filters.employmentTypes.includes(type.id)}
                    onCheckedChange={(checked) => handleEmploymentTypeChange(type.id, checked as boolean)}
                    className="data-[state=checked]:bg-brand-500 data-[state=checked]:border-brand-500"
                  />
                  <label
                    htmlFor={`employment-${type.id}`}
                    className="text-sm text-white/80 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {type.label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Contract Type Filter */}
          <div>
            <Label className="text-white mb-2 block">Vertragsart</Label>
            <div className="space-y-2">
              {contractTypes.map((type) => (
                <div key={type.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`contract-${type.id}`}
                    checked={filters.contractTypes.includes(type.id)}
                    onCheckedChange={(checked) => handleContractTypeChange(type.id, checked as boolean)}
                    className="data-[state=checked]:bg-brand-500 data-[state=checked]:border-brand-500"
                  />
                  <label
                    htmlFor={`contract-${type.id}`}
                    className="text-sm text-white/80 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {type.label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Location Filter */}
          <div>
            <Label className="text-white mb-2 block">Standort</Label>
            <Input
              placeholder="z.B. Berlin, München"
              value={filters.location}
              onChange={handleLocationChange}
              className="bg-white/10 border-white/20 text-white"
            />
          </div>
        </div>

        <Button onClick={applyFilters} className="w-full mt-6 bg-brand-500 hover:bg-brand-600">
          Filter anwenden
        </Button>
      </CardContent>
    </Card>
  )
}