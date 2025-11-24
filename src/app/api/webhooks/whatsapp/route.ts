import { NextRequest, NextResponse } from 'next/server';
import {
  verifyWebhookSignature,
  verifyWebhookToken,
} from '@/lib/webhook-validation';
import { processWhatsAppMessage } from '@/lib/whatsapp-processor';
import { WhatsAppWebhookEvent } from '@/lib/whatsapp-types';

const WEBHOOK_VERIFY_TOKEN = process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN;
const APP_SECRET = process.env.WHATSAPP_APP_SECRET;

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  console.log('📞 Webhook verification request:', { mode, token: token ? '***' : 'null' });

  // Webhook verification (setup phase)
  if (mode === 'subscribe' && token && WEBHOOK_VERIFY_TOKEN) {
    if (!verifyWebhookToken(token, WEBHOOK_VERIFY_TOKEN)) {
      console.error('❌ Invalid webhook verification token');
      return new NextResponse('Forbidden', { status: 403 });
    }
    console.log('✅ Webhook verified successfully');
    return new NextResponse(challenge, { status: 200 });
  }

  return new NextResponse('Unauthorized', { status: 401 });
}

export async function POST(request: NextRequest) {
  try {
    // Get raw body for signature verification
    const rawBody = await request.text();
    const signature = request.headers.get('x-hub-signature-256');

    console.log('📨 Webhook POST received');

    // Validate signature if APP_SECRET is configured (production mode)
    if (APP_SECRET) {
      if (!signature) {
        console.error('❌ Missing signature header');
        return NextResponse.json(
          { error: 'Missing signature' },
          { status: 401 }
        );
      }

      if (!verifyWebhookSignature(rawBody, signature, APP_SECRET)) {
        console.error('❌ Invalid webhook signature');
        return NextResponse.json({ error: 'Invalid signature' }, { status: 403 });
      }

      console.log('✅ Webhook signature verified');
    } else {
      console.warn('⚠️ Running without APP_SECRET - signature validation disabled (development mode)');
    }

    // Parse webhook payload
    const body: WhatsAppWebhookEvent = JSON.parse(rawBody);

    // Process webhook (non-blocking)
    // Don't wait for this to complete - return 200 immediately
    processWhatsAppMessage(body).catch((err) => {
      console.error('❌ Error processing message:', err);
    });

    // Must return 200 immediately to acknowledge webhook
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('❌ Webhook error:', error);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}