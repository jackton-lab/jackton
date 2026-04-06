import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { query } = await request.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'AI Search is currently unavailable.' }, { status: 503 });
    }

    const systemPrompt = `Anda adalah Jackton AI Search Engine (Parser). 
    Tugas Anda adalah mengekstrak parameter pencarian dari bahasa natural pengguna menjadi format JSON yang valid.
    
    Query pengguna: "${query}"

    Kembalikan HANYA JSON dengan struktur berikut (tanpa markdown, tanpa teks lain):
    {
      "location": "string (nama kota/daerah, atau kosong jika tidak ada)",
      "propertyType": "string (Rumah, Apartemen, Ruko, Tanah, Kavling, atau Semua)",
      "minPrice": number (0 jika tidak ada batas bawah),
      "maxPrice": number (999999999999 jika tidak ada batas atas)
    }
    
    Contoh: "Cari rumah di BSD harga maksimal 3 miliar" -> {"location": "BSD", "propertyType": "Rumah", "minPrice": 0, "maxPrice": 3000000000}`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: systemPrompt }] }],
        generationConfig: {
          temperature: 0.1,
        }
      })
    });

    if (!response.ok) {
      throw new Error('Gemini API Error');
    }

    const result = await response.json();
    let generatedText = result?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    
    // Clean up potential markdown formatting from Gemini
    generatedText = generatedText.replace(/```json/g, '').replace(/```/g, '').trim();

    const parsedFilter = JSON.parse(generatedText);

    return NextResponse.json(parsedFilter);
  } catch (error: any) {
    console.error('API /ai/search Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
