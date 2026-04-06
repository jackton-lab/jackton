import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { propertyName, rawDescription } = body;

    const apiKey = process.env.GEMINI_API_KEY; // Secure server-side variable
    if (!apiKey) {
      return NextResponse.json({ error: 'AI Marketing Agent is currently unavailable.' }, { status: 503 });
    }

    const prompt = `Anda adalah Senior SEO Specialist untuk properti.
    Optimalkan deskripsi berikut agar menduduki peringkat teratas di Google untuk pencarian properti nasional.
    Sisipkan kata kunci relevan secara natural.
    
    Proyek: ${propertyName}
    Deskripsi Awal: ${rawDescription}`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.7,
        }
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`Gemini API Error: ${errorData?.error?.message || 'Unknown error'}`);
    }

    const result = await response.json();
    const generatedText = result?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!generatedText) {
      return NextResponse.json({ error: 'AI returned empty response' }, { status: 500 });
    }

    return NextResponse.json({ response: generatedText.trim() });
  } catch (error: any) {
    console.error('API /ai/marketing Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
