// API service functions for job recommendations and job search

// Function to get job recommendations based on current job and skills
export async function getJobRecommendations(currentJob: string, skills: string[]) {
    try {
      const payload = [
        {
          jobs: [
            {
              to: "1-12-2024",
              from: "1-12-2020",
              name: currentJob,
            },
          ],
          skills: skills.map((skill) => ({
            name: skill,
            weight: 2,
          })),
          target: ["jobs"],
          limit: 8,
        },
      ]
  
      try {
        // Use our proxy API route instead of calling the external API directly
        const response = await fetch("/api/skill-recommendations", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        })
  
        if (!response.ok) {
          throw new Error(`API responded with status: ${response.status}`)
        }
  
        const data = await response.json()
        return data[0]?.jobs || []
      } catch (apiError) {
        console.warn("Job recommendations API request failed, using fallback data:", apiError)
        // Return mock recommendations as fallback
        return generateMockRecommendations(currentJob)
      }
    } catch (error) {
      console.error("Error in getJobRecommendations:", error)
      // Return fallback data
      return generateMockRecommendations(currentJob)
    }
  }
  
  // Generate mock job recommendations as fallback
  function generateMockRecommendations(currentJob: string) {
    // Sample related jobs based on the current job
    const jobRecommendations: Record<string, Array<{ name: string; score: number }>> = {
      "Abwäscher/-in": [
        { name: "Küchenhilfe", score: 0.95 },
        { name: "Reinigungskraft", score: 0.92 },
        { name: "Servicekraft", score: 0.88 },
        { name: "Küchenassistent/-in", score: 0.85 },
        { name: "Hauswirtschafter/-in", score: 0.82 },
      ],
      "Spüler/-in": [
        { name: "Küchenhilfe", score: 0.95 },
        { name: "Reinigungskraft", score: 0.92 },
        { name: "Servicekraft", score: 0.88 },
        { name: "Küchenassistent/-in", score: 0.85 },
        { name: "Hauswirtschafter/-in", score: 0.82 },
      ],
      "Abwasser- und Abfallwirtschaftstechniker/-in": [
        { name: "Umwelttechniker/-in", score: 0.98 },
        { name: "Abwasserberater/-in", score: 0.95 },
        { name: "Umweltingenieur/-in", score: 0.92 },
        { name: "Recyclingtechniker/-in", score: 0.89 },
        { name: "Wasserwirtschaftstechniker/-in", score: 0.87 },
      ],
      "Abfallberater/-in": [
        { name: "Umwelttechniker/-in im Bereich Abfallrecycling", score: 0.98 },
        { name: "Abwasserberater/-in", score: 0.95 },
        { name: "Umwelttechniker/-in im Bereich Abwasserrecycling", score: 0.93 },
        { name: "Umwelttechniker/-in im Bereich Abfallentsorgung", score: 0.91 },
        { name: "Abfallwirtschafter/-in", score: 0.89 },
      ],
    }
  
    // Default recommendations if the current job is not in our mapping
    const defaultRecommendations = [
      { name: "Fachkraft für Umwelttechnik", score: 0.92 },
      { name: "Technischer Assistent/-in", score: 0.89 },
      { name: "Projektmanager/-in", score: 0.85 },
      { name: "Berater/-in für Nachhaltigkeit", score: 0.82 },
      { name: "Qualitätsmanager/-in", score: 0.79 },
    ]
  
    // Return recommendations for the current job or default recommendations
    return jobRecommendations[currentJob] || defaultRecommendations
  }
  
  // Function to get skill recommendations based on selected skills
  export async function getSkillRecommendations(skills: string[]) {
    try {
      const payload = [
        {
          jobs: [],
          skills: skills.map(skill => ({
            name: skill,
            weight: 2
          })),
          target: ["skills"],
          limit: 12
        }
      ];
  
      try {
        // Use our proxy API route instead of calling the external API directly
        const response = await fetch('/api/skill-recommendations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });
  
        if (!response.ok) {
          throw new Error(`API responded with status: ${response.status}`);
        }
  
        const data = await response.json();
        return data[0]?.skills || [];
      } catch (apiError) {
        console.warn('Skill recommendations API request failed, using fallback data:', apiError);
        // Return mock recommendations as fallback
        return generateMockSkillRecommendations(skills);
      }
    } catch (error) {
      console.error('Error in getSkillRecommendations:', error);
      // Return fallback data
      return generateMockSkillRecommendations(skills);
    }
  }
  
  // Generate mock skill recommendations as fallback
  function generateMockSkillRecommendations(skills: string[]) {
    // Sample related skills based on input skills
    const skillRecommendations: Record<string, Array<{ name: string; score: number }>> = {
      "Abwasseranalyse": [
        { name: "Wasseraufbereitung", score: 0.95 },
        { name: "Chemische Abwasserbehandlung", score: 0.92 },
        { name: "Labormethodenkenntnisse", score: 0.89 },
        { name: "Umwelttechnikkenntnisse", score: 0.87 },
        { name: "Abwasserwirtschaft", score: 0.85 }
      ],
      "Kreativität": [
        { name: "Ästhetisches Gefühl", score: 0.93 },
        { name: "Form- und Raumgefühl", score: 0.91 },
        { name: "Farbgefühl", score: 0.89 },
        { name: "Handwerkliches Geschick", score: 0.85 },
        { name: "Musikalität", score: 0.82 }
      ],
      "Organisationstalent": [
        { name: "Lehrfähigkeit", score: 0.88 },
        { name: "Akquisitionsstärke", score: 0.85 },
        { name: "Projektmanagement", score: 0.83 },
        { name: "Zeitmanagement", score: 0.81 },
        { name: "Teamführung", score: 0.79 }
      ]
    };
  
    // Default recommendations if none of the input skills match our mapping
    const defaultRecommendations = [
      { name: "Kommunikationsfähigkeit", score: 0.85 },
      { name: "Teamfähigkeit", score: 0.83 },
      { name: "Analytisches Denken", score: 0.81 },
      { name: "Problemlösungskompetenz", score: 0.79 },
      { name: "Selbstständiges Arbeiten", score: 0.77 }
    ];
  
    // Find recommendations for the first matching skill
    for (const skill of skills) {
      if (skillRecommendations[skill]) {
        return skillRecommendations[skill];
      }
    }
  
    // Return default recommendations if no matches found
    return defaultRecommendations;
  }
  
  // Function to search for job postings
  export async function searchJobPostings(jobTitle: string, page = 1, size = 10, filters: any[] = []) {
    try {
      const payload = {
        queries: [
          {
            phrase: jobTitle,
            queryType: "must",
            type: "semantic",
          },
        ],
        size,
        page,
        filters,
        sort: {
          field: "period.dateFrom",
          order: "DESC",
        },
      }
  
      try {
        // Use our proxy API route instead of calling the external API directly
        const response = await fetch("/api/job-search", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        })
  
        if (!response.ok) {
          throw new Error(`API responded with status: ${response.status}`)
        }
  
        const data = await response.json()
        return data
      } catch (apiError) {
        console.warn("API request failed, using fallback data:", apiError)
        // Return mock data as fallback when the API fails
        return generateMockJobPostings(jobTitle)
      }
    } catch (error) {
      console.error("Error in searchJobPostings:", error)
      // Return empty result with fallback data
      return generateMockJobPostings(jobTitle)
    }
  }
  
  // Generate mock job postings as fallback when the API fails
  function generateMockJobPostings(jobTitle: string) {
    const mockCompanies = [
      "TechVision GmbH",
      "InnovateSoft",
      "DataDriven GmbH",
      "EcoSolutions AG",
      "MedTech International",
      "DigitalWorks",
    ]
  
    const mockLocations = [
      { place: "Berlin", country: "DE", zipCode: "10115" },
      { place: "München", country: "DE", zipCode: "80331" },
      { place: "Hamburg", country: "DE", zipCode: "20095" },
      { place: "Frankfurt", country: "DE", zipCode: "60311" },
      { place: "Wien", country: "AT", zipCode: "1010" },
    ]
  
    const mockJobs = []
  
    // Generate 5-10 mock job postings
    const count = Math.floor(Math.random() * 6) + 5
  
    for (let i = 0; i < count; i++) {
      const company = mockCompanies[Math.floor(Math.random() * mockCompanies.length)]
      const location = mockLocations[Math.floor(Math.random() * mockLocations.length)]
      const score = 0.7 + Math.random() * 0.3 // Random score between 0.7 and 1.0
  
      mockJobs.push({
        uuid: `mock-${i}-${Date.now()}`,
        link: "https://example.com/job",
        company,
        companyCleaned: company,
        text: {
          title: `${jobTitle} (m/w/d)`,
          titleCleaned: jobTitle,
          fulltext: `<div><p>Wir suchen eine/n motivierte/n ${jobTitle} für unser wachsendes Team.</p>
                    <p>Als ${jobTitle} sind Sie verantwortlich für die Entwicklung und Umsetzung innovativer Lösungen.</p></div>`,
          tasks: [
            "Entwicklung und Implementierung neuer Lösungen",
            "Zusammenarbeit mit interdisziplinären Teams",
            "Qualitätssicherung und kontinuierliche Verbesserung",
            "Dokumentation von Prozessen und Ergebnissen",
          ],
          requirements: [
            "Abgeschlossene Ausbildung oder Studium im relevanten Bereich",
            "Mindestens 2 Jahre Berufserfahrung",
            "Teamfähigkeit und selbstständige Arbeitsweise",
            "Gute Deutsch- und Englischkenntnisse",
          ],
          benefits: [
            "Attraktives Gehalt und flexible Arbeitszeiten",
            "Weiterbildungsmöglichkeiten und Karrierechancen",
            "Modernes Arbeitsumfeld und neueste Technologien",
            "Teamevents und angenehmes Betriebsklima",
          ],
        },
        period: {
          dateFrom: new Date().toISOString().split("T")[0],
          dateTo: null,
        },
        addresses: [location].map((loc) => ({
          ...loc,
          county: null,
          street: null,
          streetNumber: null,
          coordinates: {
            lat: 50 + Math.random() * 10,
            lon: 10 + Math.random() * 10,
          },
        })),
        score,
      })
    }
  
    return { jobs: mockJobs, hits: mockJobs.length }
  }

  // Function to generate profile summary using Gemini API
  export async function generateProfileSummaryWithAI(job: string, skills: string[]) {
    try {
      // Prepare the prompt for Gemini - Profile summary
      const summaryPrompt = {
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: `Professional Profile:\nCurrent Job: ${job}\nSkills: ${skills.join(', ')}`
              }
            ]
          }
        ]
      };

      // Prepare the prompt for Gemini - Skill gaps
      const skillGapsPrompt = {
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: `Professional Profile:\nCurrent Job: ${job}\nSkills: ${skills.join(', ')}\n\nIdentify skill gaps and learning opportunities for career advancement.`
              }
            ]
          }
        ]
      };

      // Prepare the prompt for Gemini - Industry trends
      const industryTrendsPrompt = {
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: `Professional Profile:\nCurrent Job: ${job}\nSkills: ${skills.join(', ')}\n\nIdentify industry trends and technological disruptions relevant to this career path.`
              }
            ]
          }
        ]
      };

      try {
        // Make parallel API calls for summary, skill gaps, and industry trends
        const [summaryResponse, skillGapsResponse, industryTrendsResponse] = await Promise.all([
          fetch('/api/gemini-profile', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(summaryPrompt)
          }),
          fetch('/api/gemini-skill-gaps', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(skillGapsPrompt)
          }),
          fetch('/api/gemini-industry-trends', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(industryTrendsPrompt)
          })
        ]);

        if (!summaryResponse.ok) {
          throw new Error(`Summary API responded with status: ${summaryResponse.status}`);
        }

        if (!skillGapsResponse.ok) {
          throw new Error(`Skill gaps API responded with status: ${skillGapsResponse.status}`);
        }

        if (!industryTrendsResponse.ok) {
          throw new Error(`Industry trends API responded with status: ${industryTrendsResponse.status}`);
        }

        const summaryData = await summaryResponse.json();
        const skillGapsData = await skillGapsResponse.json();
        const industryTrendsData = await industryTrendsResponse.json();

        return {
          profileSummary: {
            summary: summaryData.summary || '',
            searchResults: summaryData.searchResults || []
          },
          skillGaps: {
            skillGaps: skillGapsData.skillGaps || [],
            searchResults: skillGapsData.searchResults || []
          },
          industryTrends: {
            industryTrends: industryTrendsData.industryTrends || [],
            searchResults: industryTrendsData.searchResults || []
          }
        };
      } catch (apiError) {
        console.warn('Gemini API request failed, using fallback data:', apiError);
        // Return mock data as fallback
        return generateMockProfileSummary(job, skills);
      }
    } catch (error) {
      console.error('Error in generateProfileSummaryWithAI:', error);
      // Return fallback data
      return generateMockProfileSummary(job, skills);
    }
  }

  // Generate mock profile summary as fallback
  export function generateMockProfileSummary(job: string, skills: string[]) {
    const skillNames = skills.join(", ")

    // Generate summary based on job and skills
    const summaryText = `Als erfahrene/r ${job} verfügen Sie über ein vielseitiges Kompetenzprofil. Ihre Fähigkeiten in ${skillNames.split(", ").slice(0, 3).join(", ")} und weiteren Bereichen machen Sie zu einem wertvollen Fachexperten. Basierend auf Ihrem Profil sehen wir großes Potenzial für Ihre berufliche Weiterentwicklung in verwandten Berufsfeldern.`

    // Generate strengths and opportunities
    const strengths = [
      "Fundierte Fachkenntnisse in Ihrem Berufsfeld",
      "Vielseitiges Kompetenzprofil",
      "Erfahrung in relevanten Technologien"
    ]

    const opportunities = [
      "Weiterentwicklung in Führungsrollen",
      "Spezialisierung in Wachstumsbereichen",
      "Erweiterung digitaler Kompetenzen"
    ]

    // Generate skill gaps
    const skillGaps = [
      "Kenntnisse in agilen Projektmanagement-Methoden",
      "Erfahrung mit Cloud-Technologien",
      "Datenanalyse-Kompetenzen",
      "Kenntnisse in KI und maschinellem Lernen",
      "Digitale Kommunikationsstrategien"
    ]

    // Generate industry trends
    const industryTrends = [
      "Automatisierung von Routineaufgaben",
      "Datengetriebene Entscheidungsfindung",
      "Remote-Arbeit und digitale Kollaboration",
      "KI-gestützte Prozessoptimierung",
      "Nachhaltige und umweltbewusste Praktiken"
    ]

    return {
      profileSummary: {
        summary: summaryText,
        searchResults: []
      },
      skillGaps: {
        skillGaps: skillGaps,
        searchResults: []
      },
      industryTrends: {
        industryTrends: industryTrends,
        searchResults: []
      }
    }
  }