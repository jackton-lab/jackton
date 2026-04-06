import type { ChatMessage, ChatContext } from '@/types/ai.types';

/**
 * Menghasilkan respon dari AI Concierge melalui API Proxy (Secure).
 * Menyertakan konteks properti agar jawaban relevan dan spesifik.
 */
export const getAIConciergeResponse = async (
  messages: Omit<ChatMessage, 'id' | 'timestamp'>[],
  context: ChatContext
): Promise<string> => {
  try {
    const response = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, context })
    });

    const data = await response.json();

    if (!response.ok) {
      if (response.status === 503) {
        return "Maaf, sistem AI sedang dalam pemeliharaan. Silakan hubungi sales kami melalui WhatsApp untuk bantuan langsung.";
      }
      throw new Error(data.error || 'Gagal terhubung dengan layanan AI');
    }

    return data.response;
  } catch (error) {
    console.error('AI Concierge Fetch Error:', error);
    return "Saya mengalami kendala teknis sejenak. Namun jangan khawatir, tim sales kami siap membantu Anda via WhatsApp.";
  }
};
