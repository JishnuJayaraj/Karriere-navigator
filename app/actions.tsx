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
  try {
    const { data, error } = await supabase
      .from('skills')
      .select('name_en, name_de, description') // Select specific columns
      .order('name_de', { ascending: true }); // Optional: order by German name

    if (error) {
      console.error("Supabase error fetching skills:", error);
      // Re-throw or return an empty array/error indicator
      throw new Error("Failed to fetch skills from database."); 
    }

    // Map to the expected { en, de, description } structure if needed,
    // or adjust the component to use { name_en, name_de, description }
    // Here, we map it back for minimal component changes:
    const skills = data.map(skill => ({
      en: skill.name_en,
      de: skill.name_de,
      description: skill.description
    }));

    return skills;
  } catch (error: any) {
    console.error("Error in getAllSkills function:", error);
    // Depending on how the component handles errors, you might return [] or re-throw
    return []; // Return empty array on error for simplicity here
  }
}

// --- Add function to search jobs by German name ---
export async function searchJobs(query: string) {
  if (!query || query.trim().length < 2) {
    return []; // Return empty if query is too short
  }

  try {
    const searchTerm = `%${query.trim().toLowerCase()}%`; // Prepare for ILIKE
    
    // Log the query we're about to make for debugging
    console.log("Searching jobs with term:", searchTerm);
    
    // Just get the jobs that match the search term - we'll fetch skills separately
    const { data, error } = await supabase
      .from('jobs')
      .select('id, title_de') // Only select ID and German title
      .ilike('title_de', searchTerm) // Search on German title
      .limit(10); // Limit results for suggestions

    if (error) {
      // Log the full error object for debugging
      console.error("Supabase error searching jobs:", error);
      console.error("Error details:", JSON.stringify(error, null, 2));
      // Return empty array instead of throwing
      return [];
    }

    // Log success and data count
    console.log(`Found ${data?.length || 0} jobs matching "${query}"`);
    if (data && data.length > 0) {
      console.log("Sample job data structure:", Object.keys(data[0]));
    }

    // Simplified structure with just German names
    // We don't fetch skills here - they'll be fetched when needed
    const jobs = data.map(job => ({
      id: job.id, // Include the ID for later skill fetching
      de: job.title_de, // German title only
      name: job.title_de // For compatibility with existing components
    }));

    return jobs;
  } catch (error: any) {
    // Log the full error for debugging
    console.error("Error in searchJobs function:", error);
    console.error("Error stack:", error.stack);
    return []; // Return empty array on error
  }
}

// --- Add function to get skills for a specific job ---
export async function getJobSkills(jobNameDe: string): Promise<string[]> {
  if (!jobNameDe) {
    return [];
  }

  try {
    // First, find the job ID from the job name
    const { data: jobData, error: jobError } = await supabase
      .from('jobs')
      .select('id')
      .eq('title_de', jobNameDe) // Find the job by German title
      .single(); // Expect only one result

    if (jobError) {
      console.error("Supabase error finding job ID:", jobError);
      return []; // Return empty array if job not found
    }

    const jobId = jobData.id;
    console.log(`Found job ID ${jobId} for job name: ${jobNameDe}`);
    
    // Now fetch all skills for this job using the junction table
    // Define a type for the expected response
    type SkillJoinResult = {
      skills: {
        id: number;
        name_de: string;
      }
    }[];
    
    const { data: skillsData, error: skillsError } = await supabase
      .from('job_skills') // Use the junction table
      .select(`
        skills (
          id,
          name_de
        )
      `) // Join with skills table to get skill names
      .eq('job_id', jobId) as { data: SkillJoinResult | null, error: any }; // Filter by job ID and type assertion

    if (skillsError || !skillsData) {
      console.error("Supabase error fetching job skills:", skillsError);
      return []; // Return empty array on error or if no data
    }

    console.log(`Found ${skillsData.length} skills for job: ${jobNameDe}`);
    
    // Extract skill names from the nested structure
    // Log the structure to debug if there's at least one skill
    if (skillsData.length > 0) {
      console.log('First skill data item:', skillsData[0]);
    } else {
      console.log('No skills found for this job');
      return []; // Return empty array if no skills found
    }
    
    // Handle different possible data structures
    const skills = skillsData.map(item => {
      // Check the structure and extract the skill name accordingly
      if (item.skills && typeof item.skills === 'object') {
        return item.skills.name_de;
      } else {
        console.warn('Unexpected skill data structure:', item);
        return '';
      }
    }).filter(Boolean); // Remove any empty strings
    return skills;

  } catch (error: any) {
    console.error(`Error in getJobSkills function for ${jobNameDe}:`, error);
    return []; // Return empty array on error
  }
}
