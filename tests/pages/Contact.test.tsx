import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import i18n from '../../src/i18n/config';
import ContactPage from '../../src/pages/Contact';

function fillForm(overrides?: Partial<{
  clinic: string;
  name: string;
  email: string;
  message: string;
}>) {
  const values = {
    clinic: 'Gangnam Aesthetics',
    name: 'Jiwon Kim',
    email: 'jiwon@gangnam-aesthetics.kr',
    message: 'Requesting clinical partnership catalog.',
    ...overrides,
  };

  fireEvent.change(screen.getByLabelText(/Clinic\/Practice Name/i), {
    target: { value: values.clinic },
  });
  fireEvent.change(screen.getByLabelText(/Contact Name/i), {
    target: { value: values.name },
  });
  fireEvent.change(screen.getByLabelText(/Email Address/i), {
    target: { value: values.email },
  });
  fireEvent.change(screen.getByLabelText(/Message \/ Inquiry/i), {
    target: { value: values.message },
  });

  return values;
}

describe('ContactPage (/contact)', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(async () => {
    vi.restoreAllMocks();
    await i18n.changeLanguage('en');
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('disables submit while in flight, posts JSON to /api/contact, and shows success on 2xx', async () => {
    let resolveFetch!: (value: Response) => void;
    const fetchMock = vi.fn().mockImplementation(
      () =>
        new Promise<Response>((resolve) => {
          resolveFetch = resolve;
        }),
    );
    globalThis.fetch = fetchMock;

    render(<ContactPage />);
    const values = fillForm();

    const submitButton = screen.getByRole('button', { name: /Send Inquiry/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      const submittingBtn = screen.getByRole('button', { name: /Submitting/i });
      expect(submittingBtn).toBeDisabled();
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe('/api/contact');
    expect(init.method).toBe('POST');
    expect(init.headers).toEqual({ 'Content-Type': 'application/json' });
    expect(JSON.parse(String(init.body))).toEqual(values);

    resolveFetch(
      new Response(JSON.stringify({ ok: true, id: 'email_123' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    expect(await screen.findByText(/Inquiry Received/i)).toBeInTheDocument();
  });

  it('shows role="alert" error and preserves inputs on non-2xx JSON response', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({ ok: false, error: 'Email service unavailable.' }),
        {
          status: 502,
          headers: { 'Content-Type': 'application/json' },
        },
      ),
    );
    globalThis.fetch = fetchMock;

    render(<ContactPage />);
    const values = fillForm();

    fireEvent.click(screen.getByRole('button', { name: /Send Inquiry/i }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/Email service unavailable\./i);

    expect(screen.getByLabelText(/Clinic\/Practice Name/i)).toHaveValue(values.clinic);
    expect(screen.getByLabelText(/Contact Name/i)).toHaveValue(values.name);
    expect(screen.getByLabelText(/Email Address/i)).toHaveValue(values.email);
    expect(screen.getByLabelText(/Message \/ Inquiry/i)).toHaveValue(values.message);
    expect(screen.getByRole('button', { name: /Send Inquiry/i })).toBeEnabled();
  });

  it('falls back to error banner and preserves inputs on non-JSON error response', async () => {
    const fetchMock = vi.fn().mockResolvedValue(
      new Response('<html><body>502 Bad Gateway</body></html>', {
        status: 502,
        headers: { 'Content-Type': 'text/html' },
      }),
    );
    globalThis.fetch = fetchMock;

    render(<ContactPage />);
    const values = fillForm();

    fireEvent.click(screen.getByRole('button', { name: /Send Inquiry/i }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/Unable to Send Inquiry/i);

    expect(screen.getByLabelText(/Clinic\/Practice Name/i)).toHaveValue(values.clinic);
    expect(screen.getByLabelText(/Contact Name/i)).toHaveValue(values.name);
    expect(screen.getByLabelText(/Email Address/i)).toHaveValue(values.email);
    expect(screen.getByLabelText(/Message \/ Inquiry/i)).toHaveValue(values.message);
  });

  it('falls back to error banner and preserves inputs when fetch rejects', async () => {
    const fetchMock = vi.fn().mockRejectedValue(new Error('Network error'));
    globalThis.fetch = fetchMock;

    render(<ContactPage />);
    const values = fillForm();

    fireEvent.click(screen.getByRole('button', { name: /Send Inquiry/i }));

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/Unable to Send Inquiry/i);

    expect(screen.getByLabelText(/Clinic\/Practice Name/i)).toHaveValue(values.clinic);
    expect(screen.getByLabelText(/Contact Name/i)).toHaveValue(values.name);
    expect(screen.getByLabelText(/Email Address/i)).toHaveValue(values.email);
    expect(screen.getByLabelText(/Message \/ Inquiry/i)).toHaveValue(values.message);
  });

  it('blocks empty, whitespace, and invalid email submissions without calling fetch and clears error on edit', async () => {
    const fetchMock = vi.fn();
    globalThis.fetch = fetchMock;

    render(<ContactPage />);

    // Completely empty fields
    fireEvent.click(screen.getByRole('button', { name: /Send Inquiry/i }));
    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();

    // Whitespace-only fields
    fillForm({ clinic: '   ', name: 'Jiwon', email: 'jiwon@example.com', message: 'Hello' });
    fireEvent.click(screen.getByRole('button', { name: /Send Inquiry/i }));

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();

    // Editing clears error state
    fireEvent.change(screen.getByLabelText(/Clinic\/Practice Name/i), {
      target: { value: 'Seoul Clinic' },
    });
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();

    // Invalid email format
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: 'invalid-email' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Send Inquiry/i }));

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
