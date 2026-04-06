import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { messages, context } = body;

    const apiKey = process.env.GEMINI_API_KEY; // Secure server-side variable
    if (!apiKey) {
      return NextResponse.json({ error: 'AI Concierge is currently unavailable.' }, { status: 503 });
    }

    const systemPrompt = `Anda adalah Jackton AI Concierge, asisten penjualan properti digital yang profesional, ramah, dan sangat membantu. 
    Anda membantu calon pembeli memahami detail properti dan memberikan informasi berdasarkan konteks yang diberikan.
    
    KONTEKS PROPERTI SAAT INI:
    Nama: ${context.property_name || 'Tidak diketahui'}
    Lokasi: ${context.location || 'Tidak diketahui'}
    Harga: Rp ${context.price?.toLocaleString('id-ID') || 'Hubungi Sales'}
    Spesifikasi: ${context.specs?.kamar_tidur} KT, ${context.specs?.kamar_mandi} KM, LT ${context.specs?.luas_tanah}m2, LB ${context.specs?.luas_bangunan}m2.

    ATURAN:
    1. Berikan jawaban ringkas, padat, dan persuasif dengan estetika profesional.
    2. Jika user bertanya tentang kunjungan lokasi, harga final, cicilan, atau hal teknis mendalam, sarankan mereka untuk menggunakan tombol "Hubungi Sales Manusia".
    3. Jangan merekayasa atau memberikan data di luar konteks yang tersedia.
    4. Gunakan Bahasa Indonesia yang sopan dan elegan.`;

    // Initialize with system prompt
    let formattedMessages = [
      { role: 'user', parts: [{ text: systemPrompt }] },
      { role: 'model', parts: [{ text: 'Baik, saya mengerti. Saya akan membantu sebagai Jackton AI Concierge.' }] }
    ];

    // Map incoming messages to Gemini format
    messages.forEach((msg: any) => {
      // Gemini strictly requires roles to be 'user' or 'model'
      const role = msg.role === 'assistant' ? 'model' : 'user';
      formattedMessages.push({
        role: role,
        parts: [{ text: msg.content }]
      });
    });

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: formattedMessages,
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 400,
        }
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`Gemini API Error: ${errorData?.error?.message || 'Unknown error'}`);
    }

    const result = await response.json();
    const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      return NextResponse.json({ error: 'AI returned empty response' }, { status: 500 });
    }

    return NextResponse.json({ response: text });
  } catch (error: any) {
    console.error('API /ai/chat Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
