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
            text: "Analyze the user's current job and competencies to provide a concise summary of the potential career advancement paths like horizontal and vertical mobility options within emerging job markets in the industry.\n\n# Output Format\n\n Maintain a professional tone and include insights that are supportive and encouraging and respond in a single paragraph.\n\n# Notes\n\n-  Offer supportive, forward-looking, and strategically insightful career guidance in a professional and encouraging tone.\n- Balance the length to be within 300-400 words while maintaining clarity."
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
    
    // Simply return the response text as the summary
    return NextResponse.json({
      summary: responseText.trim()
    });
  } catch (error) {
    console.error('Error in Gemini Profile API route:', error);
    return NextResponse.json(
      { error: 'Failed to generate profile summary' },
      { status: 500 }
    );
  }
}
