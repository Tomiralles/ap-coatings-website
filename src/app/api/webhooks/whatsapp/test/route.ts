import { NextRequest, NextResponse } from 'next/server';

// Test endpoint to verify API configuration
export async function GET(request: NextRequest) {
  const config = {
    webhookVerifyToken: !!process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN,
    appSecret: !!process.env.WHATSAPP_APP_SECRET,
    phoneNumberId: !!process.env.WHATSAPP_PHONE_NUMBER_ID,
    apiToken: !!process.env.WHATSAPP_API_TOKEN,
    openaiKey: !!process.env.OPENAI_API_KEY,
    upstashUrl: !!process.env.UPSTASH_REDIS_REST_URL,
    upstashToken: !!process.env.UPSTASH_REDIS_REST_TOKEN,
  };

  const allConfigured = Object.values(config).every(v => v);

  return NextResponse.json({
    status: allConfigured ? 'ready' : 'incomplete',
    configuration: config,
    message: allConfigured 
      ? 'WhatsApp AI bot is configured and ready' 
      : 'Some environment variables are missing',
    timestamp: new Date().toISOString(),
  });
}
