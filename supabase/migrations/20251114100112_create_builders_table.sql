/*
  # Create Builders Management Table

  1. New Tables
    - `builders`
      - `id` (uuid, primary key)
      - `name` (text, unique, not null) - Builder name
      - `logo_url` (text, not null) - URL to builder logo image
      - `is_active` (boolean, default true) - Whether builder is visible in scrolling section
      - `display_order` (integer, default 0) - Sort order in scrolling display
      - `created_at` (timestamptz, default now())
      - `updated_at` (timestamptz, default now())

  2. Security
    - Enable RLS on `builders` table
    - Add policy for public read access to active builders
    - Add policy for authenticated users to manage builders

  3. Initial Data
    - Insert default builders with placeholder logos
*/

CREATE TABLE IF NOT EXISTS builders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  logo_url text NOT NULL,
  is_active boolean DEFAULT true,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE builders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active builders"
  ON builders
  FOR SELECT
  TO public
  USING (is_active = true);

CREATE POLICY "Authenticated users can insert builders"
  ON builders
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update builders"
  ON builders
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete builders"
  ON builders
  FOR DELETE
  TO authenticated
  USING (true);

INSERT INTO builders (name, logo_url, display_order, is_active) VALUES
  ('KG Builder', 'https://via.placeholder.com/200x100/059669/ffffff?text=KG+Builder', 1, true),
  ('G-Square', 'https://via.placeholder.com/200x100/059669/ffffff?text=G-Square', 2, true),
  ('Dhoshi Foundation', 'https://via.placeholder.com/200x100/059669/ffffff?text=Dhoshi', 3, true),
  ('Siddharth Housing', 'https://via.placeholder.com/200x100/059669/ffffff?text=Siddharth', 4, true),
  ('Jain Housing', 'https://via.placeholder.com/200x100/059669/ffffff?text=Jain+Housing', 5, true),
  ('Silversky', 'https://via.placeholder.com/200x100/059669/ffffff?text=Silversky', 6, true),
  ('Lancor Builder', 'https://via.placeholder.com/200x100/059669/ffffff?text=Lancor', 7, true)
ON CONFLICT (name) DO NOTHING;