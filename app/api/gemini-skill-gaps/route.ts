import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    // Get the API key from environment variables
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not defined in environment variables');
    }
    
    // Parse the request body
    const requestData = await request.json();
    
    // Get the user's profile information from the request
    const userProfileText = requestData.contents[0].parts[0].text;
    
    // Prepare the request body for the Gemini API
    const geminiRequestBody = {
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: userProfileText
            }
          ]
        }
      ],
      systemInstruction: {
        parts: [
          {
            text: "Analyze the user's current job and competencies to identify the top 5-7 missing skills, focusing on the most impactful missing skills and on emerging skills relevant to the industry and role evolution.\n\n# Output Format\n\n- List EXACTLY 5 skill gaps in bullet points.\n- ONLY use bullet points with a dash (-) at the beginning of each line.\n- List only the names of the skills, without definitions or descriptions.\n- Each skill should be on a new line.\n- Do not include any introductory text or explanations.\n\n# Example Output\n- Skill 1\n- Skill 2\n- Skill 3\n- Skill 4\n- Skill 5"
          }
        ]
      },
      generationConfig: {
        responseMimeType: "text/plain"
      },
      tools: [
        {
          googleSearch: {}
        }
      ]
    };
    
    // Make a direct REST API call to Gemini
    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(geminiRequestBody)
      }
    );
    
    if (!geminiResponse.ok) {
      const errorData = await geminiResponse.json();
      console.error('Gemini API error:', errorData);
      throw new Error(`Gemini API responded with status: ${geminiResponse.status}`);
    }
    
    // Parse the Gemini API response
    const geminiData = await geminiResponse.json();
    
    // Extract the text from the response
    let responseText = '';
    if (geminiData.candidates && geminiData.candidates[0] && geminiData.candidates[0].content) {
      const content = geminiData.candidates[0].content;
      if (content.parts && content.parts[0] && content.parts[0].text) {
        responseText = content.parts[0].text;
      }
    }
    
    // Extract skill gaps using a more robust approach
    const skillGaps = extractBulletPoints(responseText);
    
    // Return the skill gaps
    return NextResponse.json({
      skillGaps
    });
  } catch (error) {
    console.error('Error in Gemini Skill Gaps API route:', error);
    return NextResponse.json(
      { error: 'Failed to generate skill gaps' },
      { status: 500 }
    );
  }
}

// Helper function to extract bullet points from text
function extractBulletPoints(text: string): string[] {
  // Default empty array if extraction fails
  const defaultResult: string[] = [];
  
  try {
    // First, check if there's any introductory text before the bullet points
    // and remove it to ensure we only get the bullet points
    const cleanedText = text.replace(/^[\s\S]*?(?=\s*[-*•]\s+|\s*\d+\.\s+)/m, '');
    
    // Try to extract bullet points using regex
    const bulletPointRegex = /[-*•]\s+([^\n]+)|\d+\.\s+([^\n]+)/g;
    let match;
    const bulletPoints = [];
    
    while ((match = bulletPointRegex.exec(cleanedText)) !== null) {
      // Get the matched content (either group 1 or group 2)
      const content = (match[1] || match[2]).trim();
      bulletPoints.push(content);
    }
    
    if (bulletPoints.length > 0) {
      return bulletPoints;
    }
    
    // If no bullet points found, split by newlines and clean up
    const lines = cleanedText.split(/\r?\n/).map(line => {
      // Remove any bullet point markers or numbers at the start of the line
      return line.replace(/^\s*[-*•]\s*|^\s*\d+[\.\)\s]+/, '').trim();
    }).filter(line => line.length > 0);
    
    return lines.length > 0 ? lines : defaultResult;
  } catch (parseError) {
    console.error('Error extracting bullet points:', parseError);
    
    // Last resort: just split by newlines and return non-empty lines
    try {
      const lines = text.split(/\r?\n/).map(line => line.trim()).filter(line => line.length > 0);
      return lines.length > 0 ? lines : defaultResult;
    } catch (e) {
      return defaultResult;
    }
  }
}
