import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

const { mockSend, mockResendCtor } = vi.hoisted(() => ({
  mockSend: vi.fn(),
  mockResendCtor: vi.fn(),
}));

vi.mock('resend', () => ({
  Resend: class MockResend {
    emails = {
      send: mockSend,
    };

    constructor(apiKey?: string) {
      mockResendCtor(apiKey);
    }
  },
}));

import { POST } from '../../api/contact';
import { contactNotificationConfig } from '../../contact.config';

interface JsonResponse {
  ok: boolean;
  id?: string;
  error?: string;
}

function createJsonRequest(body: unknown): Request {
  return new Request('http://localhost/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

const VALID_INQUIRY = {
  clinic: 'Seoul Glow Dermatology',
  name: 'Dr. Minji Park',
  email: 'minji@seoulglow.kr',
  message: 'Interested in carrying Lumiglow Hydrogel Mask in our clinic.',
};

describe('POST /api/contact', () => {
  const originalEnv = {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
    CONTACT_RECIPIENT_EMAILS: process.env.CONTACT_RECIPIENT_EMAILS,
  };
  const originalConfig = {
    from: contactNotificationConfig.from,
    recipients: [...contactNotificationConfig.recipients],
  };

  beforeEach(() => {
    vi.clearAllMocks();
    process.env.RESEND_API_KEY = 're_test_mock_key_123456';
    delete process.env.CONTACT_FROM_EMAIL;
    delete process.env.CONTACT_RECIPIENT_EMAILS;
    contactNotificationConfig.from = originalConfig.from;
    contactNotificationConfig.recipients = [...originalConfig.recipients];
    mockSend.mockResolvedValue({ data: { id: 'email_test_001' }, error: null });
  });

  afterEach(() => {
    if (originalEnv.RESEND_API_KEY === undefined) {
      delete process.env.RESEND_API_KEY;
    } else {
      process.env.RESEND_API_KEY = originalEnv.RESEND_API_KEY;
    }
    if (originalEnv.CONTACT_FROM_EMAIL === undefined) {
      delete process.env.CONTACT_FROM_EMAIL;
    } else {
      process.env.CONTACT_FROM_EMAIL = originalEnv.CONTACT_FROM_EMAIL;
    }
    if (originalEnv.CONTACT_RECIPIENT_EMAILS === undefined) {
      delete process.env.CONTACT_RECIPIENT_EMAILS;
    } else {
      process.env.CONTACT_RECIPIENT_EMAILS = originalEnv.CONTACT_RECIPIENT_EMAILS;
    }
    contactNotificationConfig.from = originalConfig.from;
    contactNotificationConfig.recipients = [...originalConfig.recipients];
  });

  it('sends an email with default sender and recipients and returns 200 { ok: true, id }', async () => {
    const response = await POST(createJsonRequest(VALID_INQUIRY));
    const data = (await response.json()) as JsonResponse;

    expect(response.status).toBe(200);
    expect(data).toEqual({ ok: true, id: 'email_test_001' });
    expect(mockResendCtor).toHaveBeenCalledWith('re_test_mock_key_123456');
    expect(mockSend).toHaveBeenCalledTimes(1);

    const payload = mockSend.mock.calls[0][0] as {
      from: string;
      to: string[];
      replyTo: string;
      subject: string;
      html: string;
      text: string;
    };

    expect(payload.from).toBe('onboarding@resend.dev');
    expect(payload.to).toEqual([
      'jolly@kbitassociation.com',
      'le.ntmkh@gmail.com',
    ]);
    expect(payload.replyTo).toBe(VALID_INQUIRY.email);
    expect(payload.subject).toContain(VALID_INQUIRY.clinic);
    expect(payload.subject).toContain(VALID_INQUIRY.name);

    for (const value of Object.values(VALID_INQUIRY)) {
      expect(payload.html).toContain(value);
      expect(payload.text).toContain(value);
    }
  });

  it('escapes HTML special characters in html body and strips CR/LF from subject', async () => {
    const payloadInput = {
      clinic: 'Clinic <script>alert(1)</script>\r\nBcc: evil@attacker.com',
      name: 'Jane & "Bob" \'Smith\'\nSubject: Injected',
      email: 'jane@clinic.example',
      message: '<img src=x onerror="alert(\'xss\')"> & "quotes" \'single\'',
    };

    const response = await POST(createJsonRequest(payloadInput));
    expect(response.status).toBe(200);

    const emailArgs = mockSend.mock.calls[0][0] as {
      subject: string;
      html: string;
    };

    expect(emailArgs.subject).not.toMatch(/[\r\n]/);
    expect(emailArgs.html).not.toContain('<script>');
    expect(emailArgs.html).not.toContain('<img');
    expect(emailArgs.html).toContain('&lt;script&gt;');
    expect(emailArgs.html).toContain('&amp;');
    expect(emailArgs.html).toContain('&quot;');
    expect(emailArgs.html).toMatch(/&#(?:39|x27);/);
  });

  it('supports updating or removing recipients and sender via env overrides without code changes', async () => {
    process.env.CONTACT_FROM_EMAIL = 'notifications@rejoderma.example';
    process.env.CONTACT_RECIPIENT_EMAILS = ' team@rejoderma.example , , ops@rejoderma.example ';

    const response = await POST(createJsonRequest(VALID_INQUIRY));
    expect(response.status).toBe(200);

    const emailArgs = mockSend.mock.calls[0][0] as {
      from: string;
      to: string[];
    };
    expect(emailArgs.from).toBe('notifications@rejoderma.example');
    expect(emailArgs.to).toEqual(['team@rejoderma.example', 'ops@rejoderma.example']);
  });

  it('supports updating or removing recipients and sender via contactNotificationConfig', async () => {
    contactNotificationConfig.from = 'custom@rejoderma.example';
    contactNotificationConfig.recipients = ['only-one@rejoderma.example'];

    const response = await POST(createJsonRequest(VALID_INQUIRY));
    expect(response.status).toBe(200);

    const emailArgs = mockSend.mock.calls[0][0] as {
      from: string;
      to: string[];
    };
    expect(emailArgs.from).toBe('custom@rejoderma.example');
    expect(emailArgs.to).toEqual(['only-one@rejoderma.example']);
  });

  it('returns 400 for malformed JSON without calling Resend', async () => {
    const response = await POST(createJsonRequest('{not valid json'));
    const data = (await response.json()) as JsonResponse;

    expect(response.status).toBe(400);
    expect(data.ok).toBe(false);
    expect(typeof data.error).toBe('string');
    expect(mockSend).not.toHaveBeenCalled();
  });

  it.each([
    { label: 'null', body: 'null' },
    { label: 'array', body: '[]' },
    { label: 'string primitive', body: '"hello"' },
    { label: 'number primitive', body: '42' },
  ])('returns 400 for non-object JSON payload ($label)', async ({ body }) => {
    const response = await POST(createJsonRequest(body));
    const data = (await response.json()) as JsonResponse;

    expect(response.status).toBe(400);
    expect(data.ok).toBe(false);
    expect(mockSend).not.toHaveBeenCalled();
  });

  it.each([
    { label: 'missing clinic', override: { clinic: '' } },
    { label: 'whitespace clinic', override: { clinic: '   \t\n  ' } },
    { label: 'missing name', override: { name: '' } },
    { label: 'whitespace name', override: { name: '   ' } },
    { label: 'missing email', override: { email: '' } },
    { label: 'missing message', override: { message: '' } },
    { label: 'whitespace message', override: { message: '   \n  ' } },
    { label: 'invalid email without @', override: { email: 'not-an-email' } },
    { label: 'invalid email without TLD', override: { email: 'user@localhost' } },
    { label: 'invalid email with spaces', override: { email: 'user @example.com' } },
    { label: 'oversized clinic (> 200)', override: { clinic: 'A'.repeat(201) } },
    { label: 'oversized name (> 200)', override: { name: 'B'.repeat(201) } },
    {
      label: 'oversized email (> 320)',
      override: { email: `${'c'.repeat(310)}@example.com` },
    },
    { label: 'oversized message (> 5000)', override: { message: 'D'.repeat(5001) } },
  ])('returns 400 for invalid input ($label)', async ({ override }) => {
    const response = await POST(
      createJsonRequest({ ...VALID_INQUIRY, ...override }),
    );
    const data = (await response.json()) as JsonResponse;

    expect(response.status).toBe(400);
    expect(data.ok).toBe(false);
    expect(typeof data.error).toBe('string');
    expect(mockSend).not.toHaveBeenCalled();
  });

  it('returns 500 when RESEND_API_KEY is missing without crashing on module import', async () => {
    delete process.env.RESEND_API_KEY;
    vi.resetModules();

    const freshContactModule = await import('../../api/contact');
    const response = await freshContactModule.POST(createJsonRequest(VALID_INQUIRY));
    const data = (await response.json()) as JsonResponse;

    expect(response.status).toBe(500);
    expect(data.ok).toBe(false);
    expect(typeof data.error).toBe('string');
    expect(mockSend).not.toHaveBeenCalled();
  });

  it('returns 500 when recipient or sender configuration is empty', async () => {
    process.env.CONTACT_RECIPIENT_EMAILS = ' ,  , ';

    const response = await POST(createJsonRequest(VALID_INQUIRY));
    const data = (await response.json()) as JsonResponse;

    expect(response.status).toBe(500);
    expect(data.ok).toBe(false);
    expect(mockSend).not.toHaveBeenCalled();

    process.env.CONTACT_RECIPIENT_EMAILS = 'valid@example.com';
    contactNotificationConfig.from = '   ';

    const emptyFromResponse = await POST(createJsonRequest(VALID_INQUIRY));
    const emptyFromData = (await emptyFromResponse.json()) as JsonResponse;
    expect(emptyFromResponse.status).toBe(500);
    expect(emptyFromData.ok).toBe(false);
    expect(mockSend).not.toHaveBeenCalled();
  });

  it('returns 502 when Resend returns an error object and does not expose RESEND_API_KEY', async () => {
    mockSend.mockResolvedValueOnce({
      data: null,
      error: { message: 'Domain not verified', name: 'validation_error' },
    });

    const response = await POST(createJsonRequest(VALID_INQUIRY));
    const bodyText = await response.text();
    const data = JSON.parse(bodyText) as JsonResponse;

    expect(response.status).toBe(502);
    expect(data.ok).toBe(false);
    expect(typeof data.error).toBe('string');
    expect(bodyText).not.toContain('re_test_mock_key_123456');
  });

  it('returns 502 when Resend throws an exception and does not expose RESEND_API_KEY', async () => {
    mockSend.mockRejectedValueOnce(new Error('Upstream timeout'));

    const response = await POST(createJsonRequest(VALID_INQUIRY));
    const bodyText = await response.text();
    const data = JSON.parse(bodyText) as JsonResponse;

    expect(response.status).toBe(502);
    expect(data.ok).toBe(false);
    expect(typeof data.error).toBe('string');
    expect(bodyText).not.toContain('re_test_mock_key_123456');
  });
});
