import { ReactNode } from 'react';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#0A0A0B' }}>
      {/* Sidebar */}
      <aside style={{ width: '250px', backgroundColor: '#111113', borderRight: '1px solid #1E1E22', padding: '2rem 0', position: 'relative' }}>
        <div style={{ padding: '0 1.5rem', marginBottom: '2rem' }}>
          <h2 style={{ color: '#00D4AA', fontSize: '1.5rem' }}>Nexify Admin</h2>
        </div>

        <nav style={{ padding: '0 1.5rem' }}>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            <li style={{ marginBottom: '1rem' }}>
              <a href="/admin" style={{ color: '#F0F0F5', textDecoration: 'none', fontSize: '0.95rem' }}>
                Dashboard
              </a>
            </li>
            <li style={{ marginBottom: '1rem' }}>
              <a href="/admin/leads" style={{ color: '#8A8A9A', textDecoration: 'none', fontSize: '0.95rem' }}>
                Leads
              </a>
            </li>
            <li style={{ marginBottom: '1rem' }}>
              <a href="/admin/services" style={{ color: '#8A8A9A', textDecoration: 'none', fontSize: '0.95rem' }}>
                Services
              </a>
            </li>
            <li style={{ marginBottom: '1rem' }}>
              <a href="/admin/portfolio" style={{ color: '#8A8A9A', textDecoration: 'none', fontSize: '0.95rem' }}>
                Portfolio
              </a>
            </li>
            <li style={{ marginBottom: '1rem' }}>
              <a href="/admin/pricing" style={{ color: '#8A8A9A', textDecoration: 'none', fontSize: '0.95rem' }}>
                Pricing
              </a>
            </li>
            <li style={{ marginBottom: '1rem' }}>
              <a href="/admin/testimonials" style={{ color: '#8A8A9A', textDecoration: 'none', fontSize: '0.95rem' }}>
                Testimonials
              </a>
            </li>
            <li style={{ marginBottom: '1rem' }}>
              <a href="/admin/settings" style={{ color: '#8A8A9A', textDecoration: 'none', fontSize: '0.95rem' }}>
                Settings
              </a>
            </li>
            <li style={{ marginBottom: '1rem' }}>
              <a href="/admin/analytics" style={{ color: '#8A8A9A', textDecoration: 'none', fontSize: '0.95rem' }}>
                Analytics
              </a>
            </li>
          </ul>
        </nav>

        {/* Logout button at the bottom */}
        <div style={{ position: 'absolute', bottom: '2rem', left: '1.5rem', right: '1.5rem' }}>
          <form action={async () => {
            'use server';
            const { createServerSupabaseClient } = await import('@/lib/supabase/server');
            const supabase = await createServerSupabaseClient();
            await supabase.auth.signOut();
          }}>
            <button type="submit" style={{ width: '100%', padding: '0.75rem', backgroundColor: '#FF4D4F', color: '#fff', border: 'none', borderRadius: '0.375rem', cursor: 'pointer', fontSize: '0.95rem' }}>
              Logout
            </button>
          </form>
        </div>
      </aside>

      {/* Main content */}
      <main style={{ flex: 1, padding: '2rem' }}>
        {children}
      </main>
    </div>
  );
}
