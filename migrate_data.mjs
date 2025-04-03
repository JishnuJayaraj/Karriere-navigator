// migrate_data.mjs
import dotenv from 'dotenv';
dotenv.config(); // This loads variables from .env into process.env

import { createClient } from '@supabase/supabase-js';
import fs from 'fs/promises';
import path from 'path';

// ---===[ Configuration - Replace with your values ]===---
const NEXT_PUBLIC_SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'YOUR_SUPABASE_PROJECT_URL'; // Or get from .env
const NEXT_PUBLIC_SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY'; // Or get from .env
const JOBS_FILE_PATH = './data/jobs.json';     // Adjust path if needed
const SKILLS_FILE_PATH = './data/skills.json'; // Adjust path if needed
const EMAILS_FILE_PATH = './data/emails.json'; // Adjust path if needed

// Choose which skill name from jobs.json->skills array to use for lookup
// Options: 'de' or 'en'. Ensure this matches the name you want to use as the primary key in your skills map
const SKILL_LOOKUP_KEY_IN_JOBS_JSON = 'de';
// ---==============================================---

// ---===[ Helper Functions ]===---
const BATCH_SIZE = 100; // Adjust batch size if needed (e.g., for memory or rate limits)

async function batchInsert(supabase, tableName, data) {
    if (!data || data.length === 0) {
        console.log(`No data provided for batch insert into ${tableName}.`);
        return [];
    }
    console.log(`Attempting to insert ${data.length} rows into ${tableName}...`);
    const insertedRows = [];
    for (let i = 0; i < data.length; i += BATCH_SIZE) {
        const batch = data.slice(i, i + BATCH_SIZE);
        const { data: result, error } = await supabase
            .from(tableName)
            .insert(batch)
            .select(); // Important: select() returns the inserted rows with their IDs

        if (error) {
            console.error(`Error inserting batch into ${tableName} (rows ${i + 1}-${i + batch.length}):`, error.message);
            // Optional: Decide if you want to stop the whole script on one batch error
            // throw new Error(`Failed batch insert into ${tableName}: ${error.message}`);
        } else {
            console.log(`Successfully inserted batch into ${tableName} (rows ${i + 1}-${i + batch.length}). Got ${result?.length || 0} rows back.`);
            if (result) {
                insertedRows.push(...result);
            }
        }
    }
    console.log(`Finished batch insert for ${tableName}. Total rows returned: ${insertedRows.length}`);
    return insertedRows; // Return the actual inserted rows with IDs
}

async function readFile(filePath) {
    try {
        const absolutePath = path.resolve(filePath);
        const jsonData = await fs.readFile(absolutePath, 'utf-8');
        const dataArray = JSON.parse(jsonData);
        if (!Array.isArray(dataArray)) {
            throw new Error(`Data in ${filePath} is not a JSON array.`);
        }
        return dataArray;
    } catch (error) {
        console.error(`Failed to read or parse ${filePath}:`, error);
        throw error; // Stop the script if a file can't be read
    }
}
// ---=======================---


// ---===[ Main Migration Logic ]===---
async function runMigrations() {
    if (!NEXT_PUBLIC_SUPABASE_URL || !NEXT_PUBLIC_SUPABASE_ANON_KEY || NEXT_PUBLIC_SUPABASE_URL.includes('YOUR_SUPABASE')) {
         console.error("ERROR: Supabase URL or Key is not configured correctly in the script or environment variables.");
         return;
    }
    const supabase = createClient(NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY);
    console.log("Supabase client initialized.");

    // --- 1. Migrate Skills ---
    console.log("\n--- Starting Skills Migration ---");
    const skillsData = await readFile(SKILLS_FILE_PATH);
    const skillsToInsert = skillsData.map(skill => ({
        name_en: skill.en,
        name_de: skill.de,
        description: skill.description
    })).filter(s => s.name_de); // Ensure there's a German name to use as a key

    // Insert skills and get back the rows with IDs assigned by Supabase
    const insertedSkills = await batchInsert(supabase, 'skills', skillsToInsert);

    // Create a map for quick lookup of skill ID by its German name
    // This is CRUCIAL for linking jobs to skills later
    const skillNameToIdMap = new Map();
    insertedSkills.forEach(skill => {
        // Assuming skill.name_de is unique, otherwise the last one wins.
        // Handle potential duplicates if necessary (e.g., by checking if the key exists)
        if (skill.name_de) {
           skillNameToIdMap.set(skill.name_de, skill.id);
        } else {
            console.warn(`Inserted skill missing 'name_de', cannot add to map: ${JSON.stringify(skill)}`)
        }
    });
    console.log(`Created skill map. ${skillNameToIdMap.size} skills mapped.`);
    console.log("--- Finished Skills Migration ---");


    // --- 2. Migrate Emails ---
    console.log("\n--- Starting Emails Migration ---");
    const emailData = await readFile(EMAILS_FILE_PATH);
    const emailsToInsert = emailData
        .filter(email => typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) // Basic validation
        .map(email => ({ email_address: email }));
    await batchInsert(supabase, 'emails', emailsToInsert);
    console.log("--- Finished Emails Migration ---");


    // --- 3. Migrate Jobs and Link Skills ---
    console.log("\n--- Starting Jobs Migration ---");
    const jobsData = await readFile(JOBS_FILE_PATH);
    const jobsToInsert = jobsData.map(job => ({
        title_en: job.en,
        title_de: job.de
        // Add other job-specific fields here if you added columns to the 'jobs' table
    }));

    // Insert jobs and get back the rows with IDs
    const insertedJobs = await batchInsert(supabase, 'jobs', jobsToInsert);
    console.log(`Inserted ${insertedJobs.length} jobs.`);

    // Prepare links for the job_skills table
    const jobSkillLinksToInsert = [];
    insertedJobs.forEach((insertedJob, index) => {
        const originalJobData = jobsData[index]; // Get corresponding job from original JSON

        if (!originalJobData || !Array.isArray(originalJobData.skills)) {
            console.warn(`Skipping skill linking for job ID ${insertedJob.id} (index ${index}) due to missing or invalid skills array.`);
            return;
        }

        originalJobData.skills.forEach(skillName => {
            // Look up the skill ID using the name from the JSON
            // Using the German name ('de') based on SKILL_LOOKUP_KEY_IN_JOBS_JSON
            const skillId = skillNameToIdMap.get(skillName);

            if (skillId) {
                jobSkillLinksToInsert.push({
                    job_id: insertedJob.id,
                    skill_id: skillId
                });
            } else {
                // This skill name from jobs.json wasn't found in the skills map
                // It might mean:
                // 1. The skill wasn't present in skills.json
                // 2. There was a typo in the skill name in jobs.json
                // 3. The lookup key ('de' vs 'en') is mismatched
                console.warn(`Skill name "${skillName}" from job "${originalJobData.de || originalJobData.en}" (Job ID: ${insertedJob.id}) not found in skills map. Skipping link.`);
            }
        });
    });

    console.log(`\n--- Starting Job-Skills Link Migration ---`);
    // Insert the links into the job_skills table
    await batchInsert(supabase, 'job_skills', jobSkillLinksToInsert);
    console.log("--- Finished Job-Skills Link Migration ---");

    console.log("\n--- All Migrations Attempted ---");
}
// ---===========================---

// Run the main function
runMigrations().catch(error => {
    console.error("\nMigration script failed with an unhandled error:", error);
    process.exit(1); // Exit with an error code
});