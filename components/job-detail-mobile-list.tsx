import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { JobDetailMobile } from "./job-detail-mobile-popup";
import type { JobPosting } from "./career-canvas"


interface JobDetailProps {
  jobPosting: JobPosting | null;
  allPostings: JobPosting[];
  onSelectPosting: (posting: JobPosting) => void;
}

export function JobDetailMobileListSidebar({ jobPosting, allPostings, onSelectPosting }: JobDetailProps) {
  const [selectedJob, setSelectedJob] = useState<JobPosting | null>(null);
  
  // Handle job selection
  const handleJobSelect = (posting: JobPosting) => {
    // Set the selected job for the popup
    setSelectedJob(posting);
    // Also update the parent component's selected job
    onSelectPosting(posting);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Job listings sidebar */}
      <div className="lg:col-span-1 order-2 lg:order-1">
        <div className="bg-white/5 rounded-xl p-4 border border-white/10 sticky top-4">
          <h3 className="font-medium text-white mb-4">Weitere Stellenangebote ({allPostings.length})</h3>
  
          <div className="space-y-3 max-h-[calc(100vh-200px)] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-brand-500/30 scrollbar-track-white/5">
            {allPostings.map((posting, index) => (
              <motion.div
                key={posting.uuid}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
              >
                <Card
                  className={`cursor-pointer hover:border-brand-500/50 transition-colors bg-white/5 border-white/10 ${
                    posting.uuid === (jobPosting?.uuid || selectedJob?.uuid) ? "border-brand-500/70 bg-white/10" : ""
                  }`}
                  onClick={() => handleJobSelect(posting)}
                >
                  <CardHeader className="p-3 pb-2">
                    <CardTitle className="text-base line-clamp-2 text-white">{posting.text.title}</CardTitle>
                    <CardDescription className="text-xs flex items-center gap-1 text-white/70">
                      <Building2 className="h-3 w-3" />
                      {posting.company || posting.companyCleaned || "Unbekanntes Unternehmen"}
                    </CardDescription>
                  </CardHeader>
                  <CardFooter className="p-3 pt-0 flex justify-between items-center">
                    <div className="text-xs text-white/60 flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {posting.addresses?.[0]?.place || "Standort nicht angegeben"}
                    </div>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Job Detail Popup */}
      <AnimatePresence>
        {selectedJob && (
          <JobDetailMobile 
            jobPosting={selectedJob} 
            onClose={() => setSelectedJob(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}