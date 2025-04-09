"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles, User, Briefcase, Lightbulb, ArrowRight, Loader2, AlertCircle, TrendingUp, ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Job, Skill } from "./career-canvas"
import ReactMarkdown from 'react-markdown'

interface ProfileSummaryProps {
  currentJob: Job | null
  skills: Skill[]
  onContinue: () => void
  profileSummary: {
    summary: string;
    searchResults?: any[];
  } | null;
  skillGaps: {
    skillGaps: string[];
    searchResults?: any[];
  } | null;
  industryTrends: {
    industryTrends: string[];
    searchResults?: any[];
  } | null;
  isLoading: boolean;
  onRefresh: () => void;
}

export function ProfileSummary({
  currentJob,
  skills,
  onContinue,
  profileSummary,
  skillGaps,
  industryTrends,
  isLoading,
  onRefresh
}: ProfileSummaryProps) {
  const [showAllSkills, setShowAllSkills] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);
  
  // Function to toggle showing all skills
  const toggleShowAllSkills = () => {
    setShowAllSkills(!showAllSkills);
  };

  // Function to toggle showing search results
  const toggleShowSearchResults = () => {
    setShowSearchResults(!showSearchResults);
  };
  
  // Determine which skills to display based on showAllSkills state
  const displayedSkills = showAllSkills
    ? skills.map(skill => skill.de)
    : skills.slice(0, 5).map(skill => skill.de);
  
  // Function to render search results if available
  const renderSearchResults = (results?: any[]) => {
    if (!results || results.length === 0) return null;
    
    return (
      <div className="mt-4">
        <div 
          className="flex items-center text-sm text-blue-600 cursor-pointer mb-2" 
          onClick={toggleShowSearchResults}
        >
          <span>Google Search Results</span>
          {showSearchResults ? <ChevronUp className="h-4 w-4 ml-1" /> : <ChevronDown className="h-4 w-4 ml-1" />}
        </div>
        
        {showSearchResults && (
          <div className="bg-slate-50 p-3 rounded-md text-sm">
            {results.map((result, index) => (
              <div key={index} className="mb-3">
                <p className="font-medium">{result.query}</p>
                {result.searchResults && (
                  <ul className="list-disc list-inside mt-1 text-xs text-slate-600">
                    {result.searchResults.slice(0, 3).map((sr: any, idx: number) => (
                      <li key={idx}>{sr.title}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <CardHeader className="pb-4">
        <div className="flex justify-between items-center">
          <CardTitle className="text-2xl font-bold flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-brand" />
            MYPEGASUS Profil-Analyse
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <Loader2 className="h-12 w-12 text-brand animate-spin mb-4" />
            <p className="text-lg font-medium">Analysiere dein Profil...</p>
            <p className="text-sm text-white/60 mt-2">Dies kann einen Moment dauern</p>
          </div>
        ) : profileSummary ? (
          <div className="space-y-8">
            {/* Profile Summary */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <User className="h-5 w-5 text-brand" />
                <h3 className="text-lg font-medium text-white">Profil-Übersicht</h3>
              </div>
              <div className="flex items-center gap-2 mb-4">
                <Briefcase className="h-4 w-4 text-white/60" />
                <span className="text-white/80">{currentJob?.de}</span>
              </div>
              <div className="text-white/80 prose prose-invert prose-sm max-w-none min-h-[300px]">
                <ReactMarkdown>
                  {profileSummary.summary}
                </ReactMarkdown>
              </div>
              {renderSearchResults(profileSummary.searchResults)}
            </div>

            {/* Two-column layout for skill gaps and industry trends */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Skill Gaps */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-amber-400" />
                  <h3 className="text-lg font-medium text-white">Skill-Lücken</h3>
                </div>
                <ul className="space-y-3">
                  {skillGaps && skillGaps.skillGaps.map((gap, index) => (
                    <li key={index} className="flex items-start gap-2 text-white/80">
                      <div className="min-w-5 mt-1">
                        <div className="h-2 w-2 rounded-full bg-amber-400"></div>
                      </div>
                      <ReactMarkdown>{gap}</ReactMarkdown>
                    </li>
                  ))}
                </ul>
                {skillGaps && renderSearchResults(skillGaps.searchResults)}
              </div>

              {/* Industry Trends */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-brand-400" />
                  <h3 className="text-lg font-medium text-white">Industrie-Trends</h3>
                </div>
                <ul className="space-y-3">
                  {industryTrends && industryTrends.industryTrends.map((trend, index) => (
                    <li key={index} className="flex items-start gap-2 text-white/80">
                      <div className="min-w-5 mt-1">
                        <div className="h-2 w-2 rounded-full bg-brand-400"></div>
                      </div>
                      <ReactMarkdown>{trend}</ReactMarkdown>
                    </li>
                  ))}
                </ul>
                {industryTrends && renderSearchResults(industryTrends.searchResults)}
              </div>
            </div>

            {/* Continue Button */}
            <div className="pt-4 flex justify-center">
              <Button 
                onClick={onContinue} 
                size="lg"
                className="bg-brand-500 hover:bg-brand-600 text-white px-10 py-6 h-auto text-lg rounded-full shadow-[0_0_15px_rgba(249,115,22,0.3)] hover:shadow-[0_0_20px_rgba(249,115,22,0.5)] transition-all duration-300 group flex items-center gap-3"
              >
                <span>Weiter zu passenden Jobs</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12">
            <AlertCircle className="h-12 w-12 text-amber-400 mb-4" />
            <p className="text-lg font-medium">Keine Profildaten verfügbar</p>
            <p className="text-sm text-white/60 mt-2">Bitte wähle einen Job und Fähigkeiten aus</p>
          </div>
        )}
      </CardContent>
    </motion.div>
  )
}
