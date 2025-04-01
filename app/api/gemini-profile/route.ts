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
            text: "Analysieren Sie die derzeitige Tätigkeit und die Kompetenzen des Nutzers, um eine prägnante Zusammenfassung der potenziellen Karrierepfade wie horizontale und vertikale Mobilitätsoptionen in aufstrebenden Arbeitsmärkten in der Branche des Nutzers zu erstellen.\n\n# Ausgabeformat\n\n Behalten Sie einen professionellen Ton bei und fassen Sie Erkenntnisse, die unterstützend und ermutigend sind, in einem einzigen Absatz zusammen.\n\n# Anmerkungen\n\n- Bieten Sie unterstützende, zukunftsorientierte und strategisch aufschlussreiche Karriereberatung in einem professionellen und ermutigenden Ton an.\n- Die Länge sollte zwischen 200 und 300 Wörtern liegen, wobei die Klarheit erhalten bleiben sollte."
          }
        ]
      },
      generationConfig: {
        responseMimeType: "text/plain"
      }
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
