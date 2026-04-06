export type ChatRole = 'user' | 'assistant' | 'system';

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  timestamp: string;
}

export interface ChatContext {
  property_name?: string;
  location?: string;
  price?: number;
  specs?: {
    kamar_tidur?: number;
    kamar_mandi?: number;
    luas_tanah?: number;
    luas_bangunan?: number;
  };
}
