import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    // Parse the request body
    const body = await request.json();
    
    // Forward the request to the external API
    const response = await fetch('https://stage.central-engine.greple.ai/profile-recommendations', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(body)
    });
    
    // Check if the request was successful
    if (!response.ok) {
      throw new Error(`Central Engine API responded with status: ${response.status}`);
    }
    
    // Parse and return the response
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error in skill recommendations proxy:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return NextResponse.json(
      { error: 'Failed to fetch skill recommendations', message: errorMessage },
      { status: 500 }
    );
  }
}