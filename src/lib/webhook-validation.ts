import crypto from 'crypto';

export function verifyWebhookSignature(
  payload: Buffer | string,
  signature: string,
  appSecret: string
): boolean {
  const hash = crypto
    .createHmac('sha256', appSecret)
    .update(typeof payload === 'string' ? payload : payload.toString())
    .digest('hex');

  // Use timingSafeEqual to prevent timing attacks
  try {
    return crypto.timingSafeEqual(
      Buffer.from(`sha256=${hash}`, 'utf8'),
      Buffer.from(signature, 'utf8')
    );
  } catch {
    return false;
  }
}

export function verifyWebhookToken(token: string, expected: string): boolean {
  try {
    return crypto.timingSafeEqual(Buffer.from(token), Buffer.from(expected));
  } catch {
    return false;
  }
}
