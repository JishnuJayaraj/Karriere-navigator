import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    // Parse the request body
    const body = await request.json();
    
    // Forward the request to the external API
    const response = await fetch('https://job-search-api.hr4you.org/search', {
      method: 'POST',
      headers: {
        'Authorization': 'Oothaish2eu2ahyaechao9eethefiiki',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    });
    
    // Check if the request was successful
    if (!response.ok) {
      throw new Error(`External API responded with status: ${response.status}`);
    }
    
    // Parse and return the response
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error('Error in job search proxy:', error);
    return NextResponse.json(
      { error: 'Failed to fetch job postings', message: error.message },
      { status: 500 }
    );
  }
}