// WhatsApp webhook payload types
export interface WhatsAppWebhookEvent {
  object: string;
  entry: Array<{
    id: string;
    changes: Array<{
      value: {
        messaging_product: string;
        metadata: {
          display_phone_number: string;
          phone_number_id: string;
        };
        contacts?: Array<{
          profile: { name: string };
          wa_id: string;
        }>;
        messages?: Array<{
          from: string;
          id: string;
          timestamp: string;
          type: 'text' | 'image' | 'document' | 'audio' | 'video';
          text?: { body: string };
          image?: { link: string; caption?: string };
          document?: { link: string; filename: string };
          audio?: { link: string };
          video?: { link: string };
        }>;
        statuses?: Array<{
          id: string;
          status: 'sent' | 'delivered' | 'read' | 'failed';
          timestamp: string;
          recipient_id: string;
          errors?: Array<{ code: number; message: string }>;
        }>;
      };
    }>;
  }>;
}

export interface ConversationMessage {
  id: string;
  wa_id: string;
  user_name: string;
  message: string;
  role: 'user' | 'assistant';
  created_at: string;
}

export interface AIResponse {
  text: string;
  thinking?: string;
}
