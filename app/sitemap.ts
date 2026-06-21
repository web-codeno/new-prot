import { MetadataRoute } from 'next';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';
  const supabase = await createServerSupabaseClient();

  // Static routes
  const routes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];

  // Add portfolio items
  try {
    const { data: portfolioItems } = await supabase
      .from('portfolio_items')
      .select('id, updated_at')
      .eq('status', 'published');

    if (portfolioItems) {
      portfolioItems.forEach((item) => {
        routes.push({
          url: `${baseUrl}/portfolio/${item.id}`,
          lastModified: new Date(item.updated_at || new Date()),
          changeFrequency: 'weekly',
          priority: 0.7,
        });
      });
    }
  } catch (error) {
    console.error('Error fetching portfolio items for sitemap:', error);
  }

  return routes;
}

