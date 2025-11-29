/*
  # Create Cities Management Table

  1. New Tables
    - `cities`
      - `id` (uuid, primary key)
      - `name` (text, unique, not null) - City name
      - `is_active` (boolean, default true) - Whether city is visible in dropdown
      - `display_order` (integer, default 0) - Sort order in dropdown
      - `created_at` (timestamptz, default now())
      - `updated_at` (timestamptz, default now())

  2. Security
    - Enable RLS on `cities` table
    - Add policy for public read access to active cities
    - Add policy for authenticated users to manage cities

  3. Initial Data
    - Insert Chennai, Coimbatore, Bangalore, and Hyderabad
*/

CREATE TABLE IF NOT EXISTS cities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  is_active boolean DEFAULT true,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE cities ENABLE ROW LEVEL SECURITY;

-- Public can read active cities
CREATE POLICY "Anyone can view active cities"
  ON cities
  FOR SELECT
  TO public
  USING (is_active = true);

-- Authenticated users can insert cities
CREATE POLICY "Authenticated users can insert cities"
  ON cities
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Authenticated users can update cities
CREATE POLICY "Authenticated users can update cities"
  ON cities
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Authenticated users can delete cities
CREATE POLICY "Authenticated users can delete cities"
  ON cities
  FOR DELETE
  TO authenticated
  USING (true);

-- Insert default cities
INSERT INTO cities (name, display_order, is_active) VALUES
  ('Chennai', 1, true),
  ('Coimbatore', 2, true),
  ('Bangalore', 3, true),
  ('Hyderabad', 4, true)
ON CONFLICT (name) DO NOTHING;