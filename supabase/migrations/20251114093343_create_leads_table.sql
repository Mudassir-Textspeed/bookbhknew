/*
  # Create Leads Table

  ## Overview
  Creates a table to store lead information from popup form submissions.
  Captures user interest data for follow-up.

  ## New Tables
    - `leads`
      - `id` (uuid, primary key)
      - `name` (text) - Lead's full name
      - `mobile_no` (text) - Contact number
      - `looking_for` (text) - Property type interest (plot/villa/apartment/flat)
      - `budget` (text) - Budget range
      - `location` (text) - Preferred location
      - `created_at` (timestamptz) - Submission timestamp

  ## Security
    - Enable RLS on leads table
    - Allow public INSERT for form submissions
    - Restrict SELECT to authenticated admin users only
    - No UPDATE or DELETE for public users
*/

-- Create leads table
CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  mobile_no text NOT NULL,
  looking_for text NOT NULL,
  budget text NOT NULL,
  location text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Allow anyone to submit leads
CREATE POLICY "Anyone can submit leads"
  ON leads
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only admins can view leads
CREATE POLICY "Admins can view all leads"
  ON leads
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.is_admin = true
    )
  );