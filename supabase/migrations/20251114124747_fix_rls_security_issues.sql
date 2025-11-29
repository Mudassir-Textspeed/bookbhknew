/*
  # Fix RLS Security and Performance Issues

  This migration addresses multiple security and performance concerns:

  ## 1. RLS Performance Optimization
  Wraps all `auth.uid()` and `auth.jwt()` calls in SELECT subqueries to prevent
  re-evaluation for each row, significantly improving query performance at scale.

  ## 2. Remove Duplicate Permissive Policies
  Consolidates multiple permissive policies into single, efficient policies to
  eliminate redundancy and improve security clarity.

  ## 3. Fix Function Search Path
  Sets immutable search_path for the update_updated_at_column function to
  prevent role mutable search path vulnerabilities.

  ## 4. Tables Affected
  - user_profiles: 4 policies optimized
  - properties: 5 policies optimized and consolidated
  - leads: 1 policy optimized
  - localities: 1 policy optimized
  - blogs: 2 policies consolidated
  - plots: 2 policies consolidated

  ## 5. Security Improvements
  - Better performance with SELECT subqueries
  - Clearer policy structure
  - Reduced attack surface with consolidated policies
  - Fixed function security issue
*/

-- ============================================================================
-- STEP 1: Drop all existing policies to recreate them optimized
-- ============================================================================

-- Drop user_profiles policies
DROP POLICY IF EXISTS "Users can view own profile" ON user_profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON user_profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON user_profiles;
DROP POLICY IF EXISTS "Admins can view all profiles" ON user_profiles;

-- Drop properties policies
DROP POLICY IF EXISTS "Anyone can view approved properties" ON properties;
DROP POLICY IF EXISTS "Users can view own properties" ON properties;
DROP POLICY IF EXISTS "Users can create properties" ON properties;
DROP POLICY IF EXISTS "Anyone can submit properties" ON properties;
DROP POLICY IF EXISTS "Users can update own pending properties" ON properties;
DROP POLICY IF EXISTS "Admins can view all properties" ON properties;
DROP POLICY IF EXISTS "Admins can update all properties" ON properties;

-- Drop leads policies
DROP POLICY IF EXISTS "Anyone can submit leads" ON leads;
DROP POLICY IF EXISTS "Admins can view all leads" ON leads;

-- Drop localities policies
DROP POLICY IF EXISTS "Anyone can view active localities" ON localities;
DROP POLICY IF EXISTS "Authenticated admin users can manage localities" ON localities;

-- Drop blogs policies
DROP POLICY IF EXISTS "Anyone can view published blogs" ON blogs;
DROP POLICY IF EXISTS "Authenticated users can view all blogs" ON blogs;
DROP POLICY IF EXISTS "Authenticated admin users can manage blogs" ON blogs;
DROP POLICY IF EXISTS "Authenticated users can insert blogs" ON blogs;
DROP POLICY IF EXISTS "Authenticated users can update blogs" ON blogs;
DROP POLICY IF EXISTS "Authenticated users can delete blogs" ON blogs;

-- Drop plots policies
DROP POLICY IF EXISTS "Anyone can view published plots" ON plots;
DROP POLICY IF EXISTS "Authenticated users can view all plots" ON plots;
DROP POLICY IF EXISTS "Authenticated admin users can manage plots" ON plots;
DROP POLICY IF EXISTS "Authenticated users can insert plots" ON plots;
DROP POLICY IF EXISTS "Authenticated users can update plots" ON plots;
DROP POLICY IF EXISTS "Authenticated users can delete plots" ON plots;

-- ============================================================================
-- STEP 2: Recreate user_profiles policies with optimized auth checks
-- ============================================================================

CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = id);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  TO authenticated
  USING ((SELECT auth.uid()) = id)
  WITH CHECK ((SELECT auth.uid()) = id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  TO authenticated
  WITH CHECK ((SELECT auth.uid()) = id);

CREATE POLICY "Admins can view all profiles"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = (SELECT auth.uid())
      AND user_profiles.is_admin = true
    )
  );

-- ============================================================================
-- STEP 3: Recreate properties policies with optimization and consolidation
-- ============================================================================

-- Consolidated SELECT policy: Anyone can view approved, users can view own, admins can view all
CREATE POLICY "View properties policy"
  ON properties FOR SELECT
  TO authenticated
  USING (
    approval_status = 'approved'
    OR user_id = (SELECT auth.uid())
    OR EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = (SELECT auth.uid())
      AND user_profiles.is_admin = true
    )
  );

-- Consolidated INSERT policy: Authenticated users can create properties
CREATE POLICY "Create properties policy"
  ON properties FOR INSERT
  TO authenticated
  WITH CHECK (
    user_id = (SELECT auth.uid())
    AND approval_status = 'pending'
  );

-- Allow anonymous property submissions (for public forms)
CREATE POLICY "Anonymous property submissions"
  ON properties FOR INSERT
  TO anon
  WITH CHECK (approval_status = 'pending');

-- Consolidated UPDATE policy: Users can update own pending, admins can update all
CREATE POLICY "Update properties policy"
  ON properties FOR UPDATE
  TO authenticated
  USING (
    (user_id = (SELECT auth.uid()) AND approval_status = 'pending')
    OR EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = (SELECT auth.uid())
      AND user_profiles.is_admin = true
    )
  )
  WITH CHECK (
    (user_id = (SELECT auth.uid()))
    OR EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = (SELECT auth.uid())
      AND user_profiles.is_admin = true
    )
  );

-- ============================================================================
-- STEP 4: Recreate leads policies with optimization
-- ============================================================================

CREATE POLICY "Anyone can submit leads"
  ON leads FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can view all leads"
  ON leads FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = (SELECT auth.uid())
      AND user_profiles.is_admin = true
    )
  );

-- ============================================================================
-- STEP 5: Recreate localities policies with optimization and consolidation
-- ============================================================================

-- Consolidated SELECT policy: Anyone can view active, admins can view all
CREATE POLICY "View localities policy"
  ON localities FOR SELECT
  TO authenticated
  USING (
    is_active = true
    OR EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = (SELECT auth.uid())
      AND user_profiles.is_admin = true
    )
  );

-- Admin management policy (INSERT, UPDATE, DELETE)
CREATE POLICY "Admin manage localities"
  ON localities FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = (SELECT auth.uid())
      AND user_profiles.is_admin = true
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = (SELECT auth.uid())
      AND user_profiles.is_admin = true
    )
  );

-- ============================================================================
-- STEP 6: Recreate blogs policies with optimization and consolidation
-- ============================================================================

-- Consolidated SELECT policy: Anyone can view published, admins can view all
CREATE POLICY "View blogs policy"
  ON blogs FOR SELECT
  TO authenticated
  USING (
    is_published = true
    OR EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = (SELECT auth.uid())
      AND user_profiles.is_admin = true
    )
  );

-- Admin management policy (INSERT, UPDATE, DELETE)
CREATE POLICY "Admin manage blogs"
  ON blogs FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = (SELECT auth.uid())
      AND user_profiles.is_admin = true
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = (SELECT auth.uid())
      AND user_profiles.is_admin = true
    )
  );

-- ============================================================================
-- STEP 7: Recreate plots policies with optimization and consolidation
-- ============================================================================

-- Consolidated SELECT policy: Anyone can view published, admins can view all
CREATE POLICY "View plots policy"
  ON plots FOR SELECT
  TO authenticated
  USING (
    is_published = true
    OR EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = (SELECT auth.uid())
      AND user_profiles.is_admin = true
    )
  );

-- Admin management policy (INSERT, UPDATE, DELETE)
CREATE POLICY "Admin manage plots"
  ON plots FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = (SELECT auth.uid())
      AND user_profiles.is_admin = true
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = (SELECT auth.uid())
      AND user_profiles.is_admin = true
    )
  );

-- ============================================================================
-- STEP 8: Fix function search path mutability
-- ============================================================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- ============================================================================
-- STEP 9: Add public read access for anon users on public-facing tables
-- ============================================================================

-- Allow anonymous users to view approved properties
CREATE POLICY "Public view approved properties"
  ON properties FOR SELECT
  TO anon
  USING (approval_status = 'approved');

-- Allow anonymous users to view active localities
CREATE POLICY "Public view active localities"
  ON localities FOR SELECT
  TO anon
  USING (is_active = true);

-- Allow anonymous users to view published blogs
CREATE POLICY "Public view published blogs"
  ON blogs FOR SELECT
  TO anon
  USING (is_published = true);

-- Allow anonymous users to view published plots
CREATE POLICY "Public view published plots"
  ON plots FOR SELECT
  TO anon
  USING (is_published = true);
