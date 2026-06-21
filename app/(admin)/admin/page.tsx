import { createServerSupabaseClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  let leadsCount = 0;
  let pageViewsCount = 0;
  let conversionRate = '0.00';

  try {
    const supabase = await createServerSupabaseClient();

    // Fetch basic stats
    const { data: leadsData } = await supabase
      .from('leads')
      .select('id', { count: 'exact' });

    const { data: pageViewsData } = await supabase
      .from('page_views')
      .select('id', { count: 'exact' });

    leadsCount = leadsData?.length || 0;
    pageViewsCount = pageViewsData?.length || 0;
    conversionRate = pageViewsCount > 0 ? ((leadsCount / pageViewsCount) * 100).toFixed(2) : '0.00';
  } catch (error) {
    // Silently fail during build or if DB not configured
    console.log('Unable to fetch dashboard stats:', error);
  }

  return (
    <div>
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#F0F0F5' }}>Dashboard</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="glass" style={{ padding: '1.5rem', borderRadius: '0.5rem' }}>
          <p style={{ color: '#8A8A9A', marginBottom: '0.5rem' }}>Total Leads</p>
          <p style={{ fontSize: '2rem', color: '#00D4AA' }}>{leadsCount}</p>
        </div>
        <div className="glass" style={{ padding: '1.5rem', borderRadius: '0.5rem' }}>
          <p style={{ color: '#8A8A9A', marginBottom: '0.5rem' }}>Page Views</p>
          <p style={{ fontSize: '2rem', color: '#00D4AA' }}>{pageViewsCount}</p>
        </div>
        <div className="glass" style={{ padding: '1.5rem', borderRadius: '0.5rem' }}>
          <p style={{ color: '#8A8A9A', marginBottom: '0.5rem' }}>Conversion Rate</p>
          <p style={{ fontSize: '2rem', color: '#00D4AA' }}>{conversionRate}%</p>
        </div>
      </div>

      <div className="glass" style={{ padding: '1.5rem', borderRadius: '0.5rem' }}>
        <h2 style={{ color: '#F0F0F5', marginBottom: '1rem' }}>Getting Started</h2>
        <ul style={{ color: '#8A8A9A', paddingLeft: '1.5rem' }}>
          <li style={{ marginBottom: '0.5rem' }}>Run the SQL migration in Supabase dashboard</li>
          <li style={{ marginBottom: '0.5rem' }}>Create an admin account in Supabase Auth</li>
          <li style={{ marginBottom: '0.5rem' }}>Set up site content in the admin pages</li>
          <li>Configure settings and environment variables</li>
        </ul>
      </div>
    </div>
  );
}
