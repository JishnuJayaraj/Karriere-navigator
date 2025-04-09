"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { CalendarIcon, X } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { de } from "date-fns/locale"
import { cn } from "@/lib/utils"

interface JobFiltersProps {
    onFilterChange: (filters: any) => void
    currentFilters: {
      employmentTypes: string[]
      contractTypes: string[]
      location: string
      dateFrom: string
      dateTo: string
    }
  }
  
  export function JobFilters({ onFilterChange, currentFilters }: JobFiltersProps) {
    const [filters, setFilters] = useState(currentFilters)
    const [fromDate, setFromDate] = useState<Date | undefined>(
      currentFilters.dateFrom ? new Date(currentFilters.dateFrom) : undefined,
    )
    const [toDate, setToDate] = useState<Date | undefined>(
      currentFilters.dateTo ? new Date(currentFilters.dateTo) : undefined,
    )
  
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
  
    // Update filters when date changes
    useEffect(() => {
      setFilters((prevFilters) => {
        const newFilters = { ...prevFilters }
  
        if (fromDate) {
          newFilters.dateFrom = format(fromDate, "yyyy-MM-dd")
        } else {
          newFilters.dateFrom = ""
        }
  
        if (toDate) {
          newFilters.dateTo = format(toDate, "yyyy-MM-dd")
        } else {
          newFilters.dateTo = ""
        }
  
        return newFilters
      })
    }, [fromDate, toDate])
  
    // Handle employment type checkbox changest handleEmploymentTypeChange = (typeId: string, checked: boolean) => {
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
        dateFrom: "",
        dateTo: "",
      }
      setFilters(emptyFilters)
      setFromDate(undefined)
      setToDate(undefined)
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
  
            {/* Location and Date Filters */}
            <div className="space-y-4">
              <div>
                <Label className="text-white mb-2 block">Standort</Label>
                <Input
                  placeholder="z.B. Berlin, München"
                  value={filters.location}
                  onChange={handleLocationChange}
                  className="bg-white/10 border-white/20 text-white"
                />
              </div>
  
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <Label className="text-white mb-2 block">Von</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal bg-white/10 border-white/20 text-white",
                          !fromDate && "text-white/50",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {fromDate ? format(fromDate, "dd.MM.yyyy") : "Datum wählen"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-slate-900 border-slate-800">
                      <Calendar
                        mode="single"
                        selected={fromDate}
                        onSelect={setFromDate}
                        initialFocus
                        locale={de}
                        className="bg-slate-900"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
  
                <div>
                  <Label className="text-white mb-2 block">Bis</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal bg-white/10 border-white/20 text-white",
                          !toDate && "text-white/50",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {toDate ? format(toDate, "dd.MM.yyyy") : "Datum wählen"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-slate-900 border-slate-800">
                      <Calendar
                        mode="single"
                        selected={toDate}
                        onSelect={setToDate}
                        initialFocus
                        locale={de}
                        className="bg-slate-900"
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
            </div>
          </div>
  
          <Button onClick={applyFilters} className="w-full mt-6 bg-brand-500 hover:bg-brand-600">
            Filter anwenden
          </Button>
        </CardContent>
      </Card>
    )
  }
  
  