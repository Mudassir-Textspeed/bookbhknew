/*
  # Create plots table for land/plot listings

  1. New Tables
    - `plots`
      - `id` (uuid, primary key)
      - `title` (text) - Plot project name (e.g., "Godrej Sunrise Estate")
      - `plot_type` (text) - Type of plot (Villa Plot, Residential Plot, etc.)
      - `location` (text) - Full location address
      - `locality` (text) - Specific locality/area
      - `city` (text) - City name
      - `min_size_sqft` (integer) - Minimum plot size in sq.ft
      - `max_size_sqft` (integer) - Maximum plot size in sq.ft
      - `min_price_lakhs` (numeric) - Minimum price in lakhs
      - `max_price_lakhs` (numeric) - Maximum price in lakhs
      - `price_type` (text) - "Onwards", "Range", etc.
      - `image_url` (text) - Featured image URL
      - `description` (text) - Plot description
      - `amenities` (text[]) - Array of amenities
      - `dtcp_approved` (boolean) - DTCP approval status
      - `is_featured` (boolean) - Show in featured section
      - `is_published` (boolean) - Published status
      - `display_order` (integer) - Order for featured display
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on `plots` table
    - Add policy for public to read published plots
    - Add policy for authenticated users to read all plots
    - Add policy for authenticated users to insert plots
    - Add policy for authenticated users to update plots
    - Add policy for authenticated users to delete plots
*/

CREATE TABLE IF NOT EXISTS plots (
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

ALTER TABLE plots ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published plots"
  ON plots FOR SELECT
  USING (is_published = true);

CREATE POLICY "Authenticated users can view all plots"
  ON plots FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert plots"
  ON plots FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update plots"
  ON plots FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete plots"
  ON plots FOR DELETE
  TO authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_plots_city ON plots(city);
CREATE INDEX IF NOT EXISTS idx_plots_locality ON plots(locality);
CREATE INDEX IF NOT EXISTS idx_plots_featured ON plots(is_featured, display_order);
CREATE INDEX IF NOT EXISTS idx_plots_published ON plots(is_published);
CREATE INDEX IF NOT EXISTS idx_plots_price ON plots(min_price_lakhs, max_price_lakhs);
