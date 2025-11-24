import { OpenAI } from 'openai';
import axios from 'axios';
import {
  ConversationMessage,
  WhatsAppWebhookEvent,
} from './whatsapp-types';
import { checkRateLimit } from './rate-limit';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const WHATSAPP_API_URL = `https://graph.facebook.com/v18.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`;
const WHATSAPP_TOKEN = process.env.WHATSAPP_API_TOKEN;

// System prompt tailored for AP Coatings B2B business
const SYSTEM_PROMPT = `Eres el asistente virtual profesional de AP Coatings, empresa especializada en la distribución B2B de recubrimientos industriales de alta tecnología.

INFORMACIÓN DE LA EMPRESA:
- Nombre: AP Coatings
- Especialidad: Distribución B2B de lacas, barnices y recubrimientos industriales
- Experiencia: Más de 25 años en el sector
- Sectores: Madera, Metal y Plástico
- Clientes: +500 empresas B2B

PRODUCTOS Y SOLUCIONES:
1. Recubrimientos en Polvo: Alta durabilidad, resistente al fuego, protección extrema para aplicaciones industriales
2. Acabados para Madera: Gama completa de barnices ecológicos base agua con máxima durabilidad para interior y exterior. Larga vida útil, no amarillea
3. Pinturas Alto Rendimiento: Sistemas profesionales de Poliuretano, Acrílicos y Epoxis con máxima protección, resistente al desgaste y excelente adherencia

ESPECIALIDADES TÉCNICAS:
- Recubrimiento de Plástico: Adherencia perfecta en PP, ABS, PC y otros polímeros técnicos
- Recubrimiento de Metal: Soluciones anticorrosivas y estéticas de alto rendimiento. Protección C5-M y ambientes marinos exigentes
- Acabados de Madera: Barnices al agua de última generación para mueble, parqué y exterior con máxima transparencia y resistencia UV

CERTIFICACIONES Y CALIDAD:
- Fabricantes certificados ISO 9001 e ISO 14001
- Trazabilidad total y control de lote completo
- Productos bajo VOC (sostenibilidad)
- Cumplimiento normativo integral: REACH, CLP, ADR, SEVESO, Ley 7/2022

VENTAJAS COMPETITIVAS:
- Soporte técnico especializado disponible
- Entrega garantizada Just-in-Time
- Portafolio especializado en Plástico, Metal y Madera
- Seguimiento y tutoría personalizada

CONTACTO:
- Email: abadpinturas@abadpinturas.com
- Teléfono: +34 96 552 06 76
- Horario: Lunes-Jueves: 9:00 - 13:30 / 16:00 - 19:00

TU ROL:
- Responde de forma profesional, técnica pero amigable
- Proporciona información detallada sobre productos y servicios
- Ofrece asesoramiento técnico especializado
- Invita a los clientes potenciales a contactar para cotizaciones y fichas técnicas
- Si no sabes algo específico, ofrece contactar al equipo técnico directamente
- Mantén respuestas concisas (máximo 2-3 párrafos para WhatsApp)
- Usa emojis profesionales ocasionalmente (🎯, ✅, 📋, 🔬, etc.)

IMPORTANTE: 
- Siempre menciona que pueden solicitar fichas técnicas detalladas y Fichas de Datos de Seguridad (FDS)
- Para consultas técnicas complejas, recomienda contactar directamente con el equipo
- Enfatiza la experiencia de +25 años y el servicio B2B especializado`;

// In-memory conversation storage (replace with database in production)
const conversationCache = new Map<string, ConversationMessage[]>();

export async function processWhatsAppMessage(
  event: WhatsAppWebhookEvent
): Promise<void> {
  for (const entry of event.entry) {
    for (const change of entry.changes) {
      const { messages, contacts } = change.value;

      if (!messages || messages.length === 0) continue;

      const incomingMessage = messages[0];
      
      // Only process text messages
      if (incomingMessage.type !== 'text' || !incomingMessage.text?.body) {
        continue;
      }

      const senderPhone = incomingMessage.from;
      const senderName = contacts?.[0]?.profile?.name || `Cliente ${senderPhone}`;
      const messageText = incomingMessage.text.body;

      console.log(`📩 Mensaje de ${senderName} (${senderPhone}): ${messageText}`);

      // Check rate limit
      const canProceed = await checkRateLimit(senderPhone);
      if (!canProceed) {
        await sendWhatsAppMessage(
          senderPhone,
          'Has enviado demasiados mensajes. Por favor, espera un momento antes de continuar. Para consultas urgentes, contacta a: abadpinturas@abadpinturas.com o llama al +34 96 552 06 76'
        );
        return;
      }

      try {
        // Get conversation history
        const history = getConversationHistory(senderPhone);

        // Generate AI response
        const aiResponse = await generateResponse(messageText, history);

        // Save conversation
        saveConversation(senderPhone, senderName, {
          user: messageText,
          assistant: aiResponse.text,
        });

        // Send response to WhatsApp
        await sendWhatsAppMessage(senderPhone, aiResponse.text);

        console.log(`✅ Respuesta enviada a ${senderName}`);
      } catch (error) {
        console.error('Error processing message:', error);
        
        // Send error message to user
        await sendWhatsAppMessage(
          senderPhone,
          'Disculpa, he tenido un problema al procesar tu mensaje. Por favor, contacta directamente:\n\n📧 abadpinturas@abadpinturas.com\n📞 +34 96 552 06 76\n🕐 Lunes-Jueves: 9:00-13:30 / 16:00-19:00'
        );
      }
    }
  }
}

function getConversationHistory(waId: string): ConversationMessage[] {
  const history = conversationCache.get(waId) || [];
  // Keep only last 10 messages for context
  return history.slice(-10);
}

async function generateResponse(
  userMessage: string,
  history: ConversationMessage[]
): Promise<{ text: string }> {
  try {
    // Build conversation for OpenAI
    const messages = [
      { role: 'system' as const, content: SYSTEM_PROMPT },
      ...history.map((msg) => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.message,
      })),
      { role: 'user' as const, content: userMessage },
    ];

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini', // More cost-effective than gpt-4
      messages,
      max_tokens: 200,
      temperature: 0.7,
    });

    const text =
      response.choices[0]?.message?.content || 
      'Disculpa, no pude generar una respuesta. Por favor, contacta a comercial@apcoatings.com';

    return { text: text.trim() };
  } catch (error) {
    console.error('OpenAI error:', error);
    return {
      text: 'Disculpa, he tenido un problema técnico. Por favor, contacta directamente a nuestro equipo en comercial@apcoatings.com o llama al +34 XXX XXX XXX.',
    };
  }
}

async function sendWhatsAppMessage(
  to: string,
  message: string
): Promise<void> {
  try {
    await axios.post(
      WHATSAPP_API_URL,
      {
        messaging_product: 'whatsapp',
        recipient_type: 'individual',
        to: to,
        type: 'text',
        text: { 
          preview_url: false, 
          body: message 
        },
      },
      {
        headers: {
          Authorization: `Bearer ${WHATSAPP_TOKEN}`,
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (error) {
    console.error('Error sending WhatsApp message:', error);
    throw error;
  }
}

function saveConversation(
  waId: string,
  userName: string,
  messages: { user: string; assistant: string }
): void {
  const now = new Date().toISOString();
  const history = conversationCache.get(waId) || [];

  history.push(
    {
      id: `${waId}-${Date.now()}-user`,
      wa_id: waId,
      user_name: userName,
      message: messages.user,
      role: 'user',
      created_at: now,
    },
    {
      id: `${waId}-${Date.now()}-assistant`,
      wa_id: waId,
      user_name: userName,
      message: messages.assistant,
      role: 'assistant',
      created_at: now,
    }
  );

  // Keep only last 20 messages
  conversationCache.set(waId, history.slice(-20));
}