import { Resend } from 'resend';
import { contactNotificationConfig } from '../contact.config.js';

export interface ContactPayload {
  clinic: string;
  name: string;
  email: string;
  message: string;
}

export interface ResolvedContactConfig {
  from: string;
  recipients: string[];
}

export type ValidateContactResult =
  | { ok: true; data: ContactPayload }
  | { ok: false; error: string };

export interface ResendEmailSender {
  emails: {
    send: (payload: {
      from: string;
      to: string[];
      replyTo?: string;
      subject: string;
      html: string;
      text: string;
    }) => Promise<{ data: { id: string } | null; error: { message?: string } | null }>;
  };
}

export interface ContactHandlerOptions {
  env?: Record<string, string | undefined>;
  resendClient?: ResendEmailSender;
  createResendClient?: (apiKey: string) => ResendEmailSender;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_CLINIC_LENGTH = 200;
const MAX_NAME_LENGTH = 200;
const MAX_EMAIL_LENGTH = 320;
const MAX_MESSAGE_LENGTH = 5000;

function jsonResponse(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHeaderText(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

export function resolveContactConfig(
  env: Record<string, string | undefined> = process.env,
): ResolvedContactConfig {
  const envFrom = env.CONTACT_FROM_EMAIL?.trim();
  const from = envFrom ? envFrom : contactNotificationConfig.from.trim();

  const envRecipients = env.CONTACT_RECIPIENT_EMAILS?.trim();
  const rawRecipients = envRecipients
    ? envRecipients.split(',')
    : [...contactNotificationConfig.recipients];

  const recipients = rawRecipients
    .map((recipient) => recipient.trim())
    .filter((recipient) => recipient.length > 0);

  return { from, recipients };
}

export function validateContactInput(body: unknown): ValidateContactResult {
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, error: 'Invalid request payload.' };
  }

  const record = body as Record<string, unknown>;
  const rawClinic = record.clinic;
  const rawName = record.name;
  const rawEmail = record.email;
  const rawMessage = record.message;

  if (
    typeof rawClinic !== 'string' ||
    typeof rawName !== 'string' ||
    typeof rawEmail !== 'string' ||
    typeof rawMessage !== 'string'
  ) {
    return { ok: false, error: 'All fields (clinic, name, email, message) are required.' };
  }

  const clinic = rawClinic.trim();
  const name = rawName.trim();
  const email = rawEmail.trim();
  const message = rawMessage.trim();

  if (!clinic || !name || !email || !message) {
    return { ok: false, error: 'All fields (clinic, name, email, message) are required.' };
  }

  if (
    clinic.length > MAX_CLINIC_LENGTH ||
    name.length > MAX_NAME_LENGTH ||
    email.length > MAX_EMAIL_LENGTH ||
    message.length > MAX_MESSAGE_LENGTH
  ) {
    return { ok: false, error: 'One or more fields exceed the maximum allowed length.' };
  }

  if (!EMAIL_REGEX.test(email)) {
    return { ok: false, error: 'Please provide a valid email address.' };
  }

  return {
    ok: true,
    data: { clinic, name, email, message },
  };
}

export async function handleContactPost(
  request: Request,
  options?: ContactHandlerOptions,
): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse(400, { ok: false, error: 'Invalid JSON request body.' });
  }

  const validation = validateContactInput(body);
  if (validation.ok === false) {
    return jsonResponse(400, { ok: false, error: validation.error });
  }

  const env = options?.env ?? process.env;
  const config = resolveContactConfig(env);
  if (!config.from || config.recipients.length === 0) {
    return jsonResponse(500, {
      ok: false,
      error: 'Notification recipients or sender are not configured.',
    });
  }

  let resend: ResendEmailSender;
  if (options?.resendClient) {
    resend = options.resendClient;
  } else {
    const apiKey = env.RESEND_API_KEY?.trim();
    if (!apiKey) {
      return jsonResponse(500, {
        ok: false,
        error: 'Email service is not configured.',
      });
    }
    resend = options?.createResendClient
      ? options.createResendClient(apiKey)
      : new Resend(apiKey);
  }

  const { clinic, name, email, message } = validation.data;
  const subject = `[Rejo Derma Inquiry] ${sanitizeHeaderText(clinic)} — ${sanitizeHeaderText(name)}`;

  const htmlMessage = escapeHtml(message).replace(/\r\n|\r|\n/g, '<br />');
  const html = [
    '<h2>New Rejo Derma Partner Inquiry</h2>',
    `<p><strong>Clinic / Practice:</strong> ${escapeHtml(clinic)}</p>`,
    `<p><strong>Contact Name:</strong> ${escapeHtml(name)}</p>`,
    `<p><strong>Email Address:</strong> ${escapeHtml(email)}</p>`,
    '<p><strong>Message:</strong></p>',
    `<p>${htmlMessage}</p>`,
  ].join('\n');

  const text = [
    'New Rejo Derma Partner Inquiry',
    '',
    `Clinic / Practice: ${clinic}`,
    `Contact Name: ${name}`,
    `Email Address: ${email}`,
    '',
    'Message:',
    message,
  ].join('\n');

  try {
    const { data, error } = await resend.emails.send({
      from: config.from,
      to: config.recipients,
      replyTo: email,
      subject,
      html,
      text,
    });

    if (error || !data?.id) {
      console.error('[contact] Resend API error:', error?.message ?? 'Missing email id');
      return jsonResponse(502, {
        ok: false,
        error: 'Unable to send notification email right now. Please try again later.',
      });
    }

    console.info('[contact] Notification email dispatched:', data.id);
    return jsonResponse(200, { ok: true, id: data.id });
  } catch (err) {
    console.error(
      '[contact] Resend send threw:',
      err instanceof Error ? err.message : 'Unknown error',
    );
    return jsonResponse(502, {
      ok: false,
      error: 'Unable to send notification email right now. Please try again later.',
    });
  }
}
