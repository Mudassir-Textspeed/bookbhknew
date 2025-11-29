/*
  # Complete BookBHK Database Schema
  
  Creates all tables, security policies, triggers, and initial seed data for the 
  BookBHK property management platform.
  
  ## Tables Created
  1. user_profiles - Extended user account information
  2. properties - Comprehensive property listings with 50+ fields
  3. leads - Lead capture from contact forms
  4. cities - City management for property locations
  5. builders - Builder/developer information with logos
  6. localities - Locality/area data with pricing ranges
  7. blogs - Blog content management system
  8. plots - Land/plot listings with amenities
  
  ## Security
  - RLS enabled on all tables
  - Public read access for published/approved content
  - Authenticated users can create and manage content
  - Admin users have full management capabilities
  
  ## Initial Data
  - 4 cities (Chennai, Coimbatore, Bangalore, Hyderabad)
  - 5 builders with logos
  - 6 Chennai localities with pricing data
*/

-- ============================================================================
-- TABLE CREATION
-- ============================================================================

-- User Profiles Table
CREATE TABLE user_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  phone text,
  is_admin boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Properties Table
CREATE TABLE properties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  property_type text NOT NULL,
  listing_type text NOT NULL,
  status text NOT NULL,
  locality text NOT NULL,
  city text NOT NULL,
  bedrooms integer,
  bathrooms integer,
  total_area numeric NOT NULL,
  parking_facility text,
  preferred_tenant text,
  furnishing_status text,
  furnishing_details text,
  price numeric NOT NULL,
  cover_photo text,
  photos text[],
  approval_status text DEFAULT 'pending' NOT NULL,
  admin_notes text,
  project_name text,
  builder_name text,
  exact_location text,
  full_address text,
  project_website text,
  profile_image text,
  property_images text[],
  pdf_brochure text,
  nearby_landmarks text,
  location_advantages text,
  variants_available text,
  variant_specifications text,
  price_per_sqft numeric,
  variant_ticket_size text,
  budget_range text,
  market_price numeric,
  pricing_advantage text,
  government_approvals text,
  why_choose_project text,
  builder_advantage text,
  facilities_amenities text,
  launch_date date,
  handover_date date,
  special_pricing text,
  api_integration text,
  target_audience text,
  extended_description text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Leads Table
CREATE TABLE leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  mobile_no text NOT NULL,
  looking_for text NOT NULL,
  budget text NOT NULL,
  location text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Cities Table
CREATE TABLE cities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  is_active boolean DEFAULT true,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Builders Table
CREATE TABLE builders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  logo_url text NOT NULL,
  is_active boolean DEFAULT true,
  display_order integer DEFAULT 0,
  description_content text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Localities Table
CREATE TABLE localities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  city text NOT NULL,
  min_price text DEFAULT '0',
  max_price text DEFAULT '0',
  description text DEFAULT 'Find The Perfect Place to Live With your Family',
  image_url text,
  property_count integer DEFAULT 0,
  is_active boolean DEFAULT true,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Blogs Table
CREATE TABLE blogs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  excerpt text NOT NULL,
  content text NOT NULL,
  featured_image text,
  published_date date DEFAULT CURRENT_DATE,
  is_published boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Plots Table
CREATE TABLE plots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  plot_type text NOT NULL DEFAULT 'Residential Plot',
  location text NOT NULL,
  locality text NOT NULL,
  city text NOT NULL,
  min_size_sqft integer NOT NULL,
  max_size_sqft integer NOT NULL,
  min_price_lakhs numeric(10,2) NOT NULL,
  max_price_lakhs numeric(10,2) NOT NULL,
  price_type text DEFAULT 'Onwards',
  image_url text,
  description text,
  amenities text[],
  dtcp_approved boolean DEFAULT true,
  is_featured boolean DEFAULT false,
  is_published boolean DEFAULT true,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- ============================================================================
-- ENABLE ROW LEVEL SECURITY
-- ============================================================================

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE cities ENABLE ROW LEVEL SECURITY;
ALTER TABLE builders ENABLE ROW LEVEL SECURITY;
ALTER TABLE localities ENABLE ROW LEVEL SECURITY;
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE plots ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- USER PROFILES POLICIES
-- ============================================================================

CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- ============================================================================
-- PROPERTIES POLICIES
-- ============================================================================

CREATE POLICY "Public can view approved properties"
  ON properties FOR SELECT
  TO anon, authenticated
  USING (approval_status = 'approved');

CREATE POLICY "Anyone can submit properties"
  ON properties FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Users can update own properties"
  ON properties FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================================================
-- LEADS POLICIES
-- ============================================================================

CREATE POLICY "Anyone can submit leads"
  ON leads FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated can view leads"
  ON leads FOR SELECT
  TO authenticated
  USING (true);

-- ============================================================================
-- CITIES POLICIES
-- ============================================================================

CREATE POLICY "Anyone can view active cities"
  ON cities FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Authenticated can manage cities"
  ON cities FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- ============================================================================
-- BUILDERS POLICIES
-- ============================================================================

CREATE POLICY "Anyone can view active builders"
  ON builders FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Authenticated can manage builders"
  ON builders FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- ============================================================================
-- LOCALITIES POLICIES
-- ============================================================================

CREATE POLICY "Anyone can view active localities"
  ON localities FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Authenticated can manage localities"
  ON localities FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- ============================================================================
-- BLOGS POLICIES
-- ============================================================================

CREATE POLICY "Anyone can view published blogs"
  ON blogs FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Authenticated can manage blogs"
  ON blogs FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- ============================================================================
-- PLOTS POLICIES
-- ============================================================================

CREATE POLICY "Anyone can view published plots"
  ON plots FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Authenticated can manage plots"
  ON plots FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- ============================================================================
-- TRIGGERS AND FUNCTIONS
-- ============================================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_properties_updated_at
  BEFORE UPDATE ON properties
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================================

CREATE INDEX idx_properties_approval_status ON properties(approval_status);
CREATE INDEX idx_properties_city ON properties(city);
CREATE INDEX idx_properties_created_at ON properties(created_at DESC);
CREATE INDEX idx_blogs_published ON blogs(is_published, published_date DESC);
CREATE INDEX idx_plots_city ON plots(city);
CREATE INDEX idx_plots_featured ON plots(is_featured, display_order);

-- ============================================================================
-- INITIAL SEED DATA
-- ============================================================================

-- Insert Cities
INSERT INTO cities (name, display_order, is_active) VALUES
  ('Chennai', 1, true),
  ('Coimbatore', 2, true),
  ('Bangalore', 3, true),
  ('Hyderabad', 4, true);

-- Insert Builders
INSERT INTO builders (name, logo_url, display_order, is_active) VALUES
  ('DVR Homes', '/DVR Homes.jpg', 1, true),
  ('B&B Builders', '/B&B Builders.jpg', 2, true),
  ('Doshi Housing', '/Doshi Housing.jpg', 3, true),
  ('DAC Developers', '/DAC Developers.jpg', 4, true),
  ('KG Impressions', '/Project-Photo-27-KG-Impressions-Chennai-5324967_725_1600.jpg', 5, true);

-- Insert Localities
INSERT INTO localities (name, city, min_price, max_price, display_order, property_count) VALUES
  ('Kelambakkam', 'Chennai', '27L', '90L', 1, 12),
  ('Sholinganallur', 'Chennai', '3.60Cr', '4.05Cr', 2, 8),
  ('Pallavaram', 'Chennai', '34L', '90L', 3, 15),
  ('OMR', 'Chennai', '45L', '1.2Cr', 4, 20),
  ('ECR', 'Chennai', '60L', '2.5Cr', 5, 10),
  ('Tambaram', 'Chennai', '30L', '75L', 6, 18);
