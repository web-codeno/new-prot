-- Create services table
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  icon TEXT,
  price NUMERIC,
  price_label TEXT,
  features TEXT[],
  is_active BOOLEAN DEFAULT true,
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create portfolio_items table
CREATE TABLE IF NOT EXISTS portfolio_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  category TEXT,
  images TEXT[],
  featured_image TEXT,
  project_url TEXT,
  status TEXT DEFAULT 'published',
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create pricing_plans table
CREATE TABLE IF NOT EXISTS pricing_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  price NUMERIC NOT NULL,
  price_label TEXT,
  features TEXT[],
  is_popular BOOLEAN DEFAULT false,
  badge_text TEXT,
  is_active BOOLEAN DEFAULT true,
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  role TEXT,
  avatar_url TEXT,
  rating INT DEFAULT 5,
  review TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create leads table
CREATE TABLE IF NOT EXISTS leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  service TEXT,
  message TEXT,
  status TEXT DEFAULT 'new',
  ip_address TEXT,
  user_agent TEXT,
  source TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create site_settings table
CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value TEXT,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create page_views table
CREATE TABLE IF NOT EXISTS page_views (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  page TEXT,
  referrer TEXT,
  device TEXT,
  country TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create blog_posts table (future-ready)
CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT,
  excerpt TEXT,
  featured_image TEXT,
  category TEXT,
  status TEXT DEFAULT 'draft',
  meta_title TEXT,
  meta_description TEXT,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security (RLS)
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE pricing_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE page_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- RLS Policies for services (public read, admin write)
CREATE POLICY "Services are publicly readable"
  ON services FOR SELECT
  USING (is_active = true);

CREATE POLICY "Only admins can insert services"
  ON services FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Only admins can update services"
  ON services FOR UPDATE
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Only admins can delete services"
  ON services FOR DELETE
  USING (auth.role() = 'authenticated');

-- RLS Policies for portfolio_items (public read, admin write)
CREATE POLICY "Portfolio items are publicly readable"
  ON portfolio_items FOR SELECT
  USING (status = 'published');

CREATE POLICY "Only admins can insert portfolio items"
  ON portfolio_items FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Only admins can update portfolio items"
  ON portfolio_items FOR UPDATE
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Only admins can delete portfolio items"
  ON portfolio_items FOR DELETE
  USING (auth.role() = 'authenticated');

-- RLS Policies for pricing_plans (public read, admin write)
CREATE POLICY "Pricing plans are publicly readable"
  ON pricing_plans FOR SELECT
  USING (is_active = true);

CREATE POLICY "Only admins can insert pricing plans"
  ON pricing_plans FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Only admins can update pricing plans"
  ON pricing_plans FOR UPDATE
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Only admins can delete pricing plans"
  ON pricing_plans FOR DELETE
  USING (auth.role() = 'authenticated');

-- RLS Policies for testimonials (public read, admin write)
CREATE POLICY "Testimonials are publicly readable"
  ON testimonials FOR SELECT
  USING (is_active = true);

CREATE POLICY "Only admins can insert testimonials"
  ON testimonials FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Only admins can update testimonials"
  ON testimonials FOR UPDATE
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Only admins can delete testimonials"
  ON testimonials FOR DELETE
  USING (auth.role() = 'authenticated');

-- RLS Policies for leads (anyone can insert, admin can read/update)
CREATE POLICY "Anyone can submit leads"
  ON leads FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Only admins can read leads"
  ON leads FOR SELECT
  USING (auth.role() = 'authenticated');

CREATE POLICY "Only admins can update leads"
  ON leads FOR UPDATE
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Only admins can delete leads"
  ON leads FOR DELETE
  USING (auth.role() = 'authenticated');

-- RLS Policies for page_views (anyone can insert, admin can read)
CREATE POLICY "Anyone can track page views"
  ON page_views FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Only admins can read page views"
  ON page_views FOR SELECT
  USING (auth.role() = 'authenticated');

-- RLS Policies for site_settings (public read, admin write)
CREATE POLICY "Settings are publicly readable"
  ON site_settings FOR SELECT
  USING (true);

CREATE POLICY "Only admins can update settings"
  ON site_settings FOR UPDATE
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Only admins can insert settings"
  ON site_settings FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- RLS Policies for blog_posts (public read published, admin full access)
CREATE POLICY "Published blog posts are publicly readable"
  ON blog_posts FOR SELECT
  USING (status = 'published');

CREATE POLICY "Only admins can insert blog posts"
  ON blog_posts FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Only admins can update blog posts"
  ON blog_posts FOR UPDATE
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Only admins can delete blog posts"
  ON blog_posts FOR DELETE
  USING (auth.role() = 'authenticated');

-- Create indexes for performance
CREATE INDEX idx_services_display_order ON services(display_order);
CREATE INDEX idx_portfolio_items_status ON portfolio_items(status);
CREATE INDEX idx_portfolio_items_category ON portfolio_items(category);
CREATE INDEX idx_pricing_plans_display_order ON pricing_plans(display_order);
CREATE INDEX idx_testimonials_display_order ON testimonials(display_order);
CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_created_at ON leads(created_at);
CREATE INDEX idx_page_views_page ON page_views(page);
CREATE INDEX idx_page_views_created_at ON page_views(created_at);
CREATE INDEX idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX idx_blog_posts_status ON blog_posts(status);
