import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { page, referrer, device } = body;

    const supabase = await createServerSupabaseClient();

    // Get country from IP (basic geolocation - optional)
    const ip = request.headers.get('x-forwarded-for') || 'unknown';

    const { error } = await supabase.from('page_views').insert({
      page: page || '/',
      referrer: referrer || null,
      device: device || 'unknown',
      country: null,
      created_at: new Date().toISOString(),
    });

    if (error) {
      console.error('Analytics tracking error:', error);
      return Response.json({ success: false }, { status: 500 });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error('Analytics error:', error);
    return Response.json({ success: false }, { status: 400 });
  }
}
