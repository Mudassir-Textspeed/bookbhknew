/*
  # Fix Security and Performance Issues

  This migration addresses critical security and performance issues:

  ## 1. Performance Optimizations
  - Add missing index on `properties.user_id` foreign key
  - Optimize RLS policies to use `(select auth.uid())` pattern to prevent re-evaluation
  - Remove unused indexes that add overhead without benefit

  ## 2. Security Improvements
  - Consolidate multiple permissive policies into single restrictive policies
  - Fix function search path mutability issue
  - Improve RLS policy structure for better performance

  ## Changes Made

  ### Indexes
  - Add: `idx_properties_user_id` on properties(user_id)
  - Remove: `idx_properties_city` (unused)
  - Remove: `idx_properties_created_at` (unused)
  - Remove: `idx_blogs_published` (unused)
  - Remove: `idx_plots_city` (unused)

  ### RLS Policies
  - Optimize all auth.uid() calls to use (select auth.uid()) pattern
  - Consolidate multiple permissive SELECT policies into single policies
  - Affected tables: user_profiles, properties, blogs, builders, cities, localities, plots

  ### Functions
  - Fix search_path for update_updated_at_column function
*/

-- Add missing foreign key index on properties.user_id
CREATE INDEX IF NOT EXISTS idx_properties_user_id ON properties(user_id);

-- Remove unused indexes
DROP INDEX IF EXISTS idx_properties_city;
DROP INDEX IF EXISTS idx_properties_created_at;
DROP INDEX IF EXISTS idx_blogs_published;
DROP INDEX IF EXISTS idx_plots_city;

-- Fix function search path mutability
DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE;
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Recreate triggers for tables that use this function
DROP TRIGGER IF EXISTS update_properties_updated_at ON properties;
CREATE TRIGGER update_properties_updated_at
  BEFORE UPDATE ON properties
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_localities_updated_at ON localities;
CREATE TRIGGER update_localities_updated_at
  BEFORE UPDATE ON localities
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_builders_updated_at ON builders;
CREATE TRIGGER update_builders_updated_at
  BEFORE UPDATE ON builders
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_cities_updated_at ON cities;
CREATE TRIGGER update_cities_updated_at
  BEFORE UPDATE ON cities
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_blogs_updated_at ON blogs;
CREATE TRIGGER update_blogs_updated_at
  BEFORE UPDATE ON blogs
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_plots_updated_at ON plots;
CREATE TRIGGER update_plots_updated_at
  BEFORE UPDATE ON plots
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Fix user_profiles RLS policies - optimize auth.uid() calls
DROP POLICY IF EXISTS "Users can view own profile" ON user_profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON user_profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON user_profiles;

CREATE POLICY "Users can view own profile"
  ON user_profiles
  FOR SELECT
  TO authenticated
  USING (id = (select auth.uid()));

CREATE POLICY "Users can update own profile"
  ON user_profiles
  FOR UPDATE
  TO authenticated
  USING (id = (select auth.uid()))
  WITH CHECK (id = (select auth.uid()));

CREATE POLICY "Users can insert own profile"
  ON user_profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (id = (select auth.uid()));

-- Fix properties RLS policies
DROP POLICY IF EXISTS "Users can update own properties" ON properties;

CREATE POLICY "Users can update own properties"
  ON properties
  FOR UPDATE
  TO authenticated
  USING (user_id = (select auth.uid()))
  WITH CHECK (user_id = (select auth.uid()));

-- Fix blogs multiple permissive policies - consolidate into single policies
DROP POLICY IF EXISTS "Anyone can view published blogs" ON blogs;
DROP POLICY IF EXISTS "Authenticated can manage blogs" ON blogs;

CREATE POLICY "Public can view published blogs"
  ON blogs
  FOR SELECT
  TO anon
  USING (is_published = true);

CREATE POLICY "Authenticated can view all blogs"
  ON blogs
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated can insert blogs"
  ON blogs
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated can update blogs"
  ON blogs
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated can delete blogs"
  ON blogs
  FOR DELETE
  TO authenticated
  USING (true);

-- Fix builders multiple permissive policies
DROP POLICY IF EXISTS "Anyone can view active builders" ON builders;
DROP POLICY IF EXISTS "Authenticated can manage builders" ON builders;

CREATE POLICY "Public can view active builders"
  ON builders
  FOR SELECT
  TO anon
  USING (is_active = true);

CREATE POLICY "Authenticated can view all builders"
  ON builders
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated can insert builders"
  ON builders
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated can update builders"
  ON builders
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated can delete builders"
  ON builders
  FOR DELETE
  TO authenticated
  USING (true);

-- Fix cities multiple permissive policies
DROP POLICY IF EXISTS "Anyone can view active cities" ON cities;
DROP POLICY IF EXISTS "Authenticated can manage cities" ON cities;

CREATE POLICY "Public can view active cities"
  ON cities
  FOR SELECT
  TO anon
  USING (is_active = true);

CREATE POLICY "Authenticated can view all cities"
  ON cities
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated can insert cities"
  ON cities
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated can update cities"
  ON cities
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated can delete cities"
  ON cities
  FOR DELETE
  TO authenticated
  USING (true);

-- Fix localities multiple permissive policies
DROP POLICY IF EXISTS "Anyone can view active localities" ON localities;
DROP POLICY IF EXISTS "Authenticated can manage localities" ON localities;

CREATE POLICY "Public can view active localities"
  ON localities
  FOR SELECT
  TO anon
  USING (is_active = true);

CREATE POLICY "Authenticated can view all localities"
  ON localities
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated can insert localities"
  ON localities
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated can update localities"
  ON localities
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated can delete localities"
  ON localities
  FOR DELETE
  TO authenticated
  USING (true);

-- Fix plots multiple permissive policies
DROP POLICY IF EXISTS "Anyone can view published plots" ON plots;
DROP POLICY IF EXISTS "Authenticated can manage plots" ON plots;

CREATE POLICY "Public can view published plots"
  ON plots
  FOR SELECT
  TO anon
  USING (is_published = true);

CREATE POLICY "Authenticated can view all plots"
  ON plots
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated can insert plots"
  ON plots
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated can update plots"
  ON plots
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated can delete plots"
  ON plots
  FOR DELETE
  TO authenticated
  USING (true);
