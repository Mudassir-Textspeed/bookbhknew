/*
  # Create Localities Table

  1. New Tables
    - `localities`
      - `id` (uuid, primary key)
      - `name` (text) - Name of the locality/area
      - `city` (text) - City name
      - `min_price` (text) - Minimum property price in this locality
      - `max_price` (text) - Maximum property price in this locality
      - `description` (text) - Short description
      - `image_url` (text) - Image for the locality
      - `property_count` (integer) - Number of properties in this locality
      - `is_active` (boolean) - Whether to show this locality
      - `display_order` (integer) - Order to display localities
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on `localities` table
    - Add policy for public read access to active localities
    - Add policy for authenticated admin users to manage localities
*/

CREATE TABLE IF NOT EXISTS localities (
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

ALTER TABLE localities ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active localities"
  ON localities FOR SELECT
  USING (is_active = true);

CREATE POLICY "Authenticated admin users can manage localities"
  ON localities FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.uid() = auth.users.id
      AND auth.users.raw_user_meta_data->>'is_admin' = 'true'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.uid() = auth.users.id
      AND auth.users.raw_user_meta_data->>'is_admin' = 'true'
    )
  );

INSERT INTO localities (name, city, min_price, max_price, display_order, property_count) VALUES
  ('Kelambakkam', 'Chennai', '27L', '90L', 1, 12),
  ('Sholinganallur', 'Chennai', '3.60Cr', '4.05Cr', 2, 8),
  ('Pallavaram', 'Chennai', '34L', '90L', 3, 15),
  ('OMR', 'Chennai', '45L', '1.2Cr', 4, 20),
  ('ECR', 'Chennai', '60L', '2.5Cr', 5, 10),
  ('Tambaram', 'Chennai', '30L', '75L', 6, 18);
