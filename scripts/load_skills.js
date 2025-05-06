// scripts/load-skills.js
require('dotenv').config({ path: '.env' }); // Load environment variables
const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error("Error: Supabase URL or Service Role Key not found in .env");
  console.error("Please ensure you have a .env file in the project root with:");
  console.error("NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL");
  console.error("SUPABASE_SERVICE_ROLE_KEY=YOUR_SUPABASE_SERVICE_ROLE_KEY");
  process.exit(1);
}

// --- Configuration ---
const JSON_FILE_PATH = path.join(__dirname, '..', 'data', 'skills.json'); // Path to your JSON file
const SUPABASE_TABLE_NAME = 'new_skills_table'; // <<< CHANGE THIS if you used a different table name in Step 1 (SQL creation)
const BATCH_SIZE = 500; // Insert data in batches
// --------------------

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
        // Required when using service_role key
        persistSession: false 
    }
});

async function loadSkills() {
  console.log(`Reading skills from ${JSON_FILE_PATH}...`);
  let skillsData;
  try {
    const fileContent = fs.readFileSync(JSON_FILE_PATH, 'utf8');
    skillsData = JSON.parse(fileContent);
  } catch (error) {
    console.error(`Error reading or parsing JSON file: ${error.message}`);
    process.exit(1);
  }

  if (!Array.isArray(skillsData)) {
    console.error('Error: JSON data is not an array.');
    process.exit(1);
  }

  console.log(`Found ${skillsData.length} skills in the JSON file.`);
  console.log(`Preparing to insert into Supabase table: ${SUPABASE_TABLE_NAME}`);

  // Optional: Clear existing data (Uncomment and use with extreme caution!)
  /*
  console.warn(`WARNING: Deleting ALL existing data from ${SUPABASE_TABLE_NAME} in 5 seconds... (Ctrl+C to cancel)`);
  await new Promise(resolve => setTimeout(resolve, 5000)); // Pause for safety
  console.log(`Deleting existing data from ${SUPABASE_TABLE_NAME}...`);
  const { error: deleteError } = await supabase.from(SUPABASE_TABLE_NAME).delete().neq('id', 0); // Delete all rows
  if (deleteError) {
    console.error(`Error deleting existing data: ${deleteError.message}`);
    process.exit(1);
  }
  console.log('Existing data deleted.');
  */

  let insertedCount = 0;
  let failedCount = 0;
  for (let i = 0; i < skillsData.length; i += BATCH_SIZE) {
    const batch = skillsData.slice(i, i + BATCH_SIZE);
    const currentBatchNumber = i / BATCH_SIZE + 1;
    console.log(`Inserting batch ${currentBatchNumber} (${batch.length} skills)...`);

    // Map JSON keys to table columns - ensure they match your SQL table definition
    const batchToInsert = batch.map(skill => ({
      en: skill.en,         // JSON 'en' -> Table 'en'
      de: skill.de,         // JSON 'de' -> Table 'de'
      description: skill.description // JSON 'description' -> Table 'description'
    }));

    const { error } = await supabase
      .from(SUPABASE_TABLE_NAME)
      .insert(batchToInsert, { returning: 'minimal' }); // Use returning: 'minimal' for performance

    if (error) {
      console.error(`Error inserting batch ${currentBatchNumber} (starting at index ${i}):`, error.message);
      // Log details if available
      if (error.details) console.error("Details:", error.details);
      if (error.hint) console.error("Hint:", error.hint);
      failedCount += batch.length; // Assume whole batch failed on error
      // Decide if you want to stop or continue on error
      // console.log("Stopping due to error."); process.exit(1); 
      console.log("Continuing to next batch despite error...");
    } else {
      insertedCount += batch.length;
      console.log(`Batch ${currentBatchNumber} inserted successfully.`);
    }
  }

  console.log(`\n----- Loading Complete -----`);
  console.log(`Total skills in JSON: ${skillsData.length}`);
  console.log(`Successfully inserted: ${insertedCount}`);
  if (failedCount > 0) {
      console.warn(`Failed to insert: ${failedCount} (check errors above)`);
  }
  console.log(`--------------------------`);
}

loadSkills().catch(error => {
    console.error("\nUnhandled error during script execution:", error);
});