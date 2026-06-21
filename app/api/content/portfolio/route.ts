import { createServerSupabaseClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const category = url.searchParams.get('category');

    const supabase = await createServerSupabaseClient();
    let query = supabase
      .from('portfolio_items')
      .select('*')
      .eq('status', 'published');

    if (category && category !== 'all') {
      query = query.eq('category', category);
    }

    const { data, error } = await query.order('display_order');

    if (error) throw error;

    return Response.json({ success: true, data });
  } catch (error) {
    return Response.json(
      { success: false, error: 'Failed to fetch portfolio items' },
      { status: 500 }
    );
  }
}
