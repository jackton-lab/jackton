import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { data } = body;

    const apiKey = process.env.GEMINI_API_KEY; // Secure server-side variable
    if (!apiKey) {
      return NextResponse.json({ error: 'AI Optimization is currently unavailable.' }, { status: 503 });
    }

    const prompt = `Buatlah deskripsi pemasaran properti yang sangat menarik, profesional, dan terpercaya dalam bahasa Indonesia untuk listing berikut:
    Nama Proyek: ${data.nama_proyek}
    Lokasi: ${data.lokasi}
    Spesifikasi: ${data.kamar_tidur} Kamar Tidur, ${data.kamar_mandi} Kamar Mandi, Luas Tanah ${data.luas_tanah}m2, Luas Bangunan ${data.luas_bangunan}m2.
    
    Gaya bahasa harus mengundang (inviting) dan menonjolkan kenyamanan hunian, cocok untuk target pasar eksekutif atau keluarga muda. Gunakan format paragraf yang rapi dan mudah dibaca.`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.8,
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
    console.error('API /ai/generate Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
