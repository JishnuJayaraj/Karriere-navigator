"use server"

import fs from "fs/promises"
import path from "path"

export async function saveEmail(email: string) {
  try {
    // Validate email format
    if (!email || !email.includes("@")) {
      return {
        success: false,
        message: "Ungültige E-Mail-Adresse",
      }
    }

    // Create data directory if it doesn't exist
    const dataDir = path.join(process.cwd(), "data")
    try {
      await fs.mkdir(dataDir, { recursive: true })
    } catch (err) {
      console.error("Error creating data directory:", err)
    }

    // Path to the emails JSON file
    const filePath = path.join(dataDir, "emails.json")

    // Check if file exists, create it if not
    let emails: string[] = []
    try {
      const fileContent = await fs.readFile(filePath, "utf-8")
      emails = JSON.parse(fileContent)
    } catch (err) {
      // File doesn't exist or is invalid, create a new one
      console.log("Creating new emails file")
    }

    // Check if email already exists
    if (emails.includes(email)) {
      return {
        success: false,
        message: "Diese E-Mail-Adresse ist bereits registriert.",
      }
    }

    // Add the new email
    emails.push(email)

    // Save the updated list
    await fs.writeFile(filePath, JSON.stringify(emails, null, 2), "utf-8")

    // Log for debugging
    console.log(`Email saved: ${email}`)

    return {
      success: true,
      message: "E-Mail erfolgreich gespeichert",
    }
  } catch (error) {
    console.error("Error saving email:", error)
    return {
      success: false,
      message: "Ein Fehler ist aufgetreten beim Speichern der E-Mail.",
    }
  }
}

