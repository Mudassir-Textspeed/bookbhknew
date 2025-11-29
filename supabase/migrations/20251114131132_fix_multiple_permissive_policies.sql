/*
  # Fix Multiple Permissive RLS Policies

  1. Security Issue
    - Multiple permissive policies on the same table for the same action can create confusion
    - When multiple SELECT policies exist, they are OR'd together
    - This can inadvertently grant access that wasn't intended
  
  2. Changes
    - Consolidate duplicate permissive policies into single, clear policies
    - blogs: Merge "Admin manage blogs" and "View blogs policy" SELECT policies
    - localities: Merge "Admin manage localities" and "View localities policy" SELECT policies
    - plots: Merge "Admin manage plots" and "View plots policy" SELECT policies
    - user_profiles: Keep separate policies but ensure they're properly restrictive
  
  3. Security Impact
    - Reduces policy confusion and potential security gaps
    - Maintains same access levels but with clearer policy structure
    - Easier to audit and maintain
*/

-- Fix blogs table policies
DROP POLICY IF EXISTS "Admin manage blogs" ON blogs;
DROP POLICY IF EXISTS "View blogs policy" ON blogs;

CREATE POLICY "Authenticated users can view published blogs"
  ON blogs FOR SELECT
  TO authenticated
  USING (is_published = true OR auth.uid() IN (
    SELECT id FROM auth.users WHERE raw_app_meta_data->>'role' = 'admin'
  ));

-- Fix localities table policies
DROP POLICY IF EXISTS "Admin manage localities" ON localities;
DROP POLICY IF EXISTS "View localities policy" ON localities;

CREATE POLICY "Authenticated users can view active localities"
  ON localities FOR SELECT
  TO authenticated
  USING (is_active = true OR auth.uid() IN (
    SELECT id FROM auth.users WHERE raw_app_meta_data->>'role' = 'admin'
  ));

-- Fix plots table policies
DROP POLICY IF EXISTS "Admin manage plots" ON plots;
DROP POLICY IF EXISTS "View plots policy" ON plots;

CREATE POLICY "Authenticated users can view published plots"
  ON plots FOR SELECT
  TO authenticated
  USING (is_published = true OR auth.uid() IN (
    SELECT id FROM auth.users WHERE raw_app_meta_data->>'role' = 'admin'
  ));

-- Fix user_profiles policies - keep separate for clarity but ensure they don't overlap
DROP POLICY IF EXISTS "Admins can view all profiles" ON user_profiles;
DROP POLICY IF EXISTS "Users can view own profile" ON user_profiles;

-- Single consolidated policy for user_profiles
CREATE POLICY "Users can view profiles"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (
    auth.uid() = id OR 
    auth.uid() IN (
      SELECT id FROM auth.users WHERE raw_app_meta_data->>'role' = 'admin'
    )
  );

-- Recreate necessary INSERT, UPDATE, DELETE policies for admins
CREATE POLICY "Admins can insert blogs"
  ON blogs FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IN (
    SELECT id FROM auth.users WHERE raw_app_meta_data->>'role' = 'admin'
  ));

CREATE POLICY "Admins can update blogs"
  ON blogs FOR UPDATE
  TO authenticated
  USING (auth.uid() IN (
    SELECT id FROM auth.users WHERE raw_app_meta_data->>'role' = 'admin'
  ))
  WITH CHECK (auth.uid() IN (
    SELECT id FROM auth.users WHERE raw_app_meta_data->>'role' = 'admin'
  ));

CREATE POLICY "Admins can delete blogs"
  ON blogs FOR DELETE
  TO authenticated
  USING (auth.uid() IN (
    SELECT id FROM auth.users WHERE raw_app_meta_data->>'role' = 'admin'
  ));

CREATE POLICY "Admins can insert localities"
  ON localities FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IN (
    SELECT id FROM auth.users WHERE raw_app_meta_data->>'role' = 'admin'
  ));

CREATE POLICY "Admins can update localities"
  ON localities FOR UPDATE
  TO authenticated
  USING (auth.uid() IN (
    SELECT id FROM auth.users WHERE raw_app_meta_data->>'role' = 'admin'
  ))
  WITH CHECK (auth.uid() IN (
    SELECT id FROM auth.users WHERE raw_app_meta_data->>'role' = 'admin'
  ));

CREATE POLICY "Admins can delete localities"
  ON localities FOR DELETE
  TO authenticated
  USING (auth.uid() IN (
    SELECT id FROM auth.users WHERE raw_app_meta_data->>'role' = 'admin'
  ));

CREATE POLICY "Admins can insert plots"
  ON plots FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() IN (
    SELECT id FROM auth.users WHERE raw_app_meta_data->>'role' = 'admin'
  ));

CREATE POLICY "Admins can update plots"
  ON plots FOR UPDATE
  TO authenticated
  USING (auth.uid() IN (
    SELECT id FROM auth.users WHERE raw_app_meta_data->>'role' = 'admin'
  ))
  WITH CHECK (auth.uid() IN (
    SELECT id FROM auth.users WHERE raw_app_meta_data->>'role' = 'admin'
  ));

CREATE POLICY "Admins can delete plots"
  ON plots FOR DELETE
  TO authenticated
  USING (auth.uid() IN (
    SELECT id FROM auth.users WHERE raw_app_meta_data->>'role' = 'admin'
  ));
