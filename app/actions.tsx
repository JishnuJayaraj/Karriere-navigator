"use server"

import { supabase } from "@/lib/supabaseClient";

export async function saveEmail(email: string) {
  try {
    // Validate email format
    if (!email || !email.includes("@")) {
      return {
        success: false,
        message: "Ungültige E-Mail-Adresse",
      };
    }

    const { data, error } = await supabase
      .from('emails')
      .insert([{ email_address: email }])
      .select();

    if (error) {
      if (error.code === '23505') {
        return {
          success: false,
          message: "Diese E-Mail-Adresse ist bereits registriert.",
        };
      } else {
        console.error("Supabase error saving email:", error);
        throw new Error(error.message);
      }
    }

    console.log(`Email saved via Supabase: ${email}`);

    return {
      success: true,
      message: "E-Mail erfolgreich gespeichert",
    };
  } catch (error: any) {
    console.error("Error in saveEmail function:", error);
    return {
      success: false,
      message: error.message || "Ein Fehler ist aufgetreten beim Speichern der E-Mail.",
    };
  }
}

// --- Add function to fetch all skills ---
export async function getAllSkills() {
  const PAGE_SIZE = 1000; // Supabase default limit
  let allSkillsData = [];
  let page = 0;
  let moreDataAvailable = true;

  console.log("Starting to fetch all skills with pagination...");

  try {
    while (moreDataAvailable) {
      const from = page * PAGE_SIZE;
      const to = from + PAGE_SIZE - 1;

      // console.log(`Fetching skills page ${page + 1}, range ${from}-${to}`);

      const { data, error, count } = await supabase
        .from('new_skills_table')
        .select('en, de, description', { count: 'exact' }) // Request total count on the first query
        .order('de', { ascending: true })
        .range(from, to);

      if (error) {
        console.error(`Supabase error fetching skills (page ${page + 1}):`, error);
        throw new Error("Failed to fetch skills from database.");
      }

      if (data) {
        allSkillsData.push(...data);
        // console.log(`Fetched ${data.length} skills in this batch. Total fetched so far: ${allSkillsData.length}`);
      }

      // Check if we've fetched all skills based on the count (if available) or if less than PAGE_SIZE were returned
      if (count !== null && allSkillsData.length >= count) {
        moreDataAvailable = false;
        // console.log(`All ${count} skills fetched.`);
      } else if (!data || data.length < PAGE_SIZE) {
        moreDataAvailable = false;
        // console.log(`No more data to fetch. Last batch size: ${data ? data.length : 0}`);
      }

      page++;
      if (page > 20 && process.env.NODE_ENV === 'development') { // Safety break for dev to prevent infinite loops
        console.warn("getAllSkills: Exiting loop after 20 pages in development to prevent accidental infinite loops.");
        moreDataAvailable = false;
      }
    }

    console.log(`Total skills fetched after pagination: ${allSkillsData.length}`);

    const skills = allSkillsData.map(skill => ({
      en: skill.en,
      de: skill.de,
      description: skill.description
    }));

    return skills;
  } catch (error: any) {
    console.error("Error in getAllSkills function:", error);
    return []; // Return empty array on error
  }
}

// --- Add function to search jobs by German name ---
export async function searchJobs(query: string) {
  if (!query || query.trim().length < 2) {
    return []; 
  }

  try {
    const searchTerm = `%${query.trim().toLowerCase()}%`; 
    
    console.log("Searching jobs with term:", searchTerm);
    
    const { data, error } = await supabase
      .from('jobs')
      .select('id, title_de') 
      .ilike('title_de', searchTerm) 
      .limit(10); 

    if (error) {
      console.error("Supabase error searching jobs:", error);
      console.error("Error details:", JSON.stringify(error, null, 2));
      return [];
    }

    console.log(`Found ${data?.length || 0} jobs matching "${query}"`);
    if (data && data.length > 0) {
      console.log("Sample job data structure:", Object.keys(data[0]));
    }

    const jobs = data.map(job => ({
      id: job.id, 
      de: job.title_de, 
      name: job.title_de 
    }));

    return jobs;
  } catch (error: any) {
    console.error("Error in searchJobs function:", error);
    console.error("Error stack:", error.stack);
    return []; 
  }
}

// --- Add function to get skills for a specific job ---
export async function getJobSkills(jobNameDe: string): Promise<string[]> {
  if (!jobNameDe) {
    return [];
  }

  try {
    const { data: jobData, error: jobError } = await supabase
      .from('jobs')
      .select('id')
      .eq('title_de', jobNameDe) 
      .single(); 

    if (jobError) {
      console.error("Supabase error finding job ID:", jobError);
      return []; 
    }

    const jobId = jobData.id;
    console.log(`Found job ID ${jobId} for job name: ${jobNameDe}`);
    
    type SkillJoinResult = {
      skills: {
        id: number;
        name_de: string;
      }
    }[];
    
    const { data: skillsData, error: skillsError } = await supabase
      .from('job_skills') 
      .select(`
        skills (
          id,
          name_de
        )
      `) 
      .eq('job_id', jobId) as { data: SkillJoinResult | null, error: any }; 

    if (skillsError || !skillsData) {
      console.error("Supabase error fetching job skills:", skillsError);
      return []; 
    }

    console.log(`Found ${skillsData.length} skills for job: ${jobNameDe}`);
    
    const skills = skillsData.map(item => {
      if (item.skills && typeof item.skills === 'object') {
        return item.skills.name_de;
      } else {
        console.warn('Unexpected skill data structure:', item);
        return '';
      }
    }).filter(Boolean); 
    return skills;

  } catch (error: any) {
    console.error(`Error in getJobSkills function for ${jobNameDe}:`, error);
    return []; 
  }
}
