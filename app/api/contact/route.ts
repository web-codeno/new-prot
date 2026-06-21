import { createServerSupabaseClient } from '@/lib/supabase/server';
import { contactFormSchema } from '@/lib/validations/contact';

export async function POST(request: Request) {
  try {
    // Get client IP for rate limiting
    const ip = request.headers.get('x-forwarded-for') || 'unknown';

    const body = await request.json();

    // Validate input
    const validated = contactFormSchema.parse(body);

    // Check honeypot
    if (validated.honeypot) {
      // Silently fail on honeypot detection
      return Response.json({ success: true, message: 'Submission received' });
    }

    // Rate limiting check (simplified - without upstash for now)
    // TODO: Implement proper rate limiting with Upstash Redis when credentials are available

    const supabase = await createServerSupabaseClient();

    // Insert lead into database
    const { error } = await supabase.from('leads').insert({
      full_name: validated.fullName,
      email: validated.email,
      phone: validated.phone || null,
      service: validated.service,
      message: validated.message,
      ip_address: ip,
      user_agent: request.headers.get('user-agent'),
      status: 'new',
      created_at: new Date().toISOString(),
    });

    if (error) {
      console.error('Database error:', error);
      return Response.json(
        { success: false, error: 'Failed to submit form' },
        { status: 500 }
      );
    }

    // TODO: Send email notification via Resend
    // const response = await resend.emails.send({
    //   from: 'onboarding@resend.dev',
    //   to: process.env.CONTACT_NOTIFICATION_EMAIL!,
    //   subject: `New Lead: ${validated.fullName}`,
    //   html: `<p>New lead from ${validated.fullName}</p>...`,
    // });

    return Response.json({
      success: true,
      message: 'Thank you! We\'ll get back to you soon.',
    });
  } catch (error) {
    console.error('Contact form error:', error);
    return Response.json(
      { success: false, error: 'An error occurred while submitting the form' },
      { status: 400 }
    );
  }
}

