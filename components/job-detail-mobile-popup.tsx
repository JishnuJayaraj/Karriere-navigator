import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, Building2, MapPin, ExternalLink, Calendar, ListChecks, CheckCircle, Gift 
} from "lucide-react";
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface JobDetailMobileProps {
  jobPosting: any;
  onClose: () => void;
}

export function JobDetailMobile({ jobPosting, onClose }: JobDetailMobileProps) {
  const [activeTab, setActiveTab] = useState("details");    

    // Format date
    const formatDate = (dateString: string | null) => {
        if (!dateString) return "Nicht angegeben";
        const date = new Date(dateString);

        return new Intl.DateTimeFormat("de-DE", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        }).format(date);
    };

    // Clean HTML from text
    const cleanHtml = (html: string | null | undefined) => {
        if (!html) return "";
        try {
        const doc = new DOMParser().parseFromString(html, "text/html");
        return doc.body.textContent || "";
        } catch (error) {
        console.error("Error parsing HTML:", error);
        return html.replace(/<[^>]*>?/gm, ""); // Fallback: strip HTML tags with regex
        }
    };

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
    <>
    
      {/* Backdrop overlay bg-white/5*/}
      <motion.div
        className="fixed inset-0 bg-black/70 z-40 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Popup panel */}
      <motion.div
        // className="fixed bottom-0 left-0 right-0 z-50 max-h-[90vh] overflow-hidden rounded-t-xl shadow-lg w-full"
        className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm"
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 15, stiffness: 300 }}
      >
        
        <Card className="border-white/10 bg-black/15 rounded-b-none min-h-[50vh] w-full">
          <div className="flex justify-between items-center p-4 border-b border-white/10">
            {/* <h2 className="text-lg font-semibold text-white">{jobPosting.text.title}</h2> */}

            <CardHeader>
              <div className="flex flex-col items-start">
                <Button
                  variant="ghost"
                  size="icon"
                  className="self-end text-white/70 hover:text-white hover:bg-white/10"
                  onClick={onClose}
                >
                  <X className="h-5 w-5" />
                </Button>

                <div className="mt-4">
                  <CardTitle className="text-2xl text-white">{jobPosting.text.title}</CardTitle>
                  <CardDescription className="text-base mt-2 text-white/70">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-1">
                        <Building2 className="h-4 w-4" />
                        {jobPosting.company || jobPosting.companyCleaned || "Unbekanntes Unternehmen"}
                      </div>
                      {jobPosting.addresses && jobPosting.addresses.length > 0 && (
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {jobPosting.addresses[0].place}, {jobPosting.addresses[0].country || ""}
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        Veröffentlicht: {formatDate(jobPosting.period?.dateFrom)}
                      </div>
                    </div>
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

          </div>
          <div className="overflow-y-auto max-h-[calc(90vh-50px)]">

            <CardContent>
              {/* Tabs and content */}
              <Tabs defaultValue="details" value={activeTab} onValueChange={setActiveTab} className="text-white">
                <TabsList className="mb-4">
                  <TabsTrigger
                    value="details"
                    className="text-white/80 data-[state=active]:bg-brand-500 data-[state=active]:text-white hover:bg-white/10"
                  >
                    Details
                  </TabsTrigger>
                  <TabsTrigger
                    value="requirements"
                    className="text-white/80 data-[state=active]:bg-brand-500 data-[state=active]:text-white hover:bg-white/10"
                  >
                    Anforderungen
                  </TabsTrigger>
                  <TabsTrigger
                    value="benefits"
                    className="text-white/80 data-[state=active]:bg-brand-500 data-[state=active]:text-white hover:bg-white/10"
                  >
                    Vorteile
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="details" className="space-y-4">
                    <div>
                        <h3 className="text-lg font-medium text-white mb-2 flex items-center gap-2">
                        <ListChecks className="h-5 w-5 text-brand-400" />
                        Aufgaben
                        </h3>

                        {jobPosting.text.tasks && jobPosting.text.tasks.length > 0 ? (
                        <ul className="space-y-2 list-disc pl-5">
                            {jobPosting.text.tasks.map((task: string, index: number) => (
                            <li key={index} className="text-white/80">
                                {cleanHtml(task)}
                            </li>
                            ))}
                        </ul>
                        ) : (
                        <p className="text-white/60">Keine detaillierten Aufgaben angegeben.</p>
                        )}
                    </div>
                        <div className="mt-4">
                        <h3 className="text-lg font-medium text-white mb-2">Stellenbeschreibung</h3>
                        <div
                            className="text-white/80 prose dark:prose-invert max-w-none prose-headings:text-white prose-a:text-brand-400"
                            dangerouslySetInnerHTML={{ __html: jobPosting.text.fulltext }}
                        />
                    </div>
                </TabsContent>  
                    
                <TabsContent value="requirements" className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium text-white mb-2 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-brand-400" />
                      Anforderungen
                    </h3>

                    {jobPosting.text.requirements && jobPosting.text.requirements.length > 0 ? (
                      <ul className="space-y-2 list-disc pl-5">
                        {jobPosting.text.requirements.map((req: string, index: number) => (
                          <li key={index} className="text-white/80">
                            {cleanHtml(req)}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-white/60">Keine detaillierten Anforderungen angegeben.</p>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="benefits" className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium text-white mb-2 flex items-center gap-2">
                      <Gift className="h-5 w-5 text-brand-400" />
                      Vorteile & Benefits
                    </h3>

                    {jobPosting.text.benefits && jobPosting.text.benefits.length > 0 ? (
                      <ul className="space-y-2 list-disc pl-5">
                        {jobPosting.text.benefits.map((benefit: string, index: number) => (
                          <li key={index} className="text-white/80">
                            {cleanHtml(benefit)}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-white/60">Keine detaillierten Benefits angegeben.</p>
                    )}
                  </div>
                </TabsContent>
                    <div className="mt-4">
                        <Button 
                            className="bg-brand-500 hover:bg-brand-600 w-full" 
                            onClick={() => handleExternalLink(jobPosting.link)}
                        >
                            Bewerben
                            <ExternalLink className="ml-4 h-4 w-4" />
                        </Button>
                    </div>
              </Tabs>
            </CardContent>
          </div>
        </Card>
      </motion.div>
    </>
  );
}