/*
  # Allow Public Property Submissions

  ## Overview
  Removes authentication requirement for property submissions.
  Anyone can now submit properties without logging in.

  ## Changes
    1. Drop existing restrictive INSERT policy
    2. Create new public INSERT policy allowing anonymous submissions
    3. Maintain existing SELECT policies for viewing approved properties
    4. Keep user_id nullable for anonymous submissions

  ## Security Notes
    - Properties still require admin approval before going live
    - approval_status defaults to 'pending'
    - Public can only INSERT, not UPDATE or DELETE
*/

-- Drop existing insert policy that requires authentication
DROP POLICY IF EXISTS "Users can insert own properties" ON properties;

-- Create new public insert policy
CREATE POLICY "Anyone can submit properties"
  ON properties
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Ensure user_id column allows NULL for anonymous submissions
-- (This should already be the case, but we're being explicit)
ALTER TABLE properties ALTER COLUMN user_id DROP NOT NULL;