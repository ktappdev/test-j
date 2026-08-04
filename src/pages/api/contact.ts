import type { APIRoute } from 'astro';
import { Resend } from 'resend';

export const prerender = false; // server-rendered

const ALLOWED_ORIGINS = [
  'https://jivishgy.com',
  'http://localhost:4321',
  'http://localhost:4322',
];

interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  message: string;
  serviceType: string;
}

function validate(data: Partial<ContactPayload>): string | null {
  if (!data.name || data.name.trim().length < 2) return 'Name required (min 2 chars)';
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return 'Valid email required';
  if (!data.phone || data.phone.trim().length < 4) return 'Phone required';
  if (!data.message || data.message.trim().length < 10) return 'Message required (min 10 chars)';
  const validTypes = ['farming', 'real-estate', 'legal', 'general', 'tax'];
  if (!data.serviceType || !validTypes.includes(data.serviceType)) return 'Invalid service type';
  return null;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export const POST: APIRoute = async ({ request }) => {
  const origin = request.headers.get('Origin') || '';
  if (!ALLOWED_ORIGINS.includes(origin)) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let data: Partial<ContactPayload>;
  try {
    data = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const error = validate(data);
  if (error) {
    return new Response(JSON.stringify({ error }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const resend = new Resend(import.meta.env.RESEND_API_KEY);
  const fromEmail = import.meta.env.RESEND_FROM_EMAIL || 'Jivish & Associates <noreply@jivishgy.com>';
  const toEmail = import.meta.env.RESEND_TO_EMAIL || 'jpsoffice@jivishgy.com';

  try {
    const { error: resendError } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      subject: `New ${data.serviceType} inquiry from ${escapeHtml(data.name!)}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${escapeHtml(data.name!)}</p>
        <p><strong>Email:</strong> ${escapeHtml(data.email!)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(data.phone!)}</p>
        <p><strong>Service Type:</strong> ${escapeHtml(data.serviceType!)}</p>
        <p><strong>Message:</strong></p>
        <p>${(data.message || '').replace(/\n/g, '<br>')}</p>
      `,
      replyTo: data.email,
    });

    if (resendError) {
      console.error('Resend error:', resendError);
      return new Response(JSON.stringify({ error: 'Failed to send' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err) {
    console.error('Email send error:', err);
    return new Response(JSON.stringify({ error: 'Failed to send' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
