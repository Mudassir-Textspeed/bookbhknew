/*
  # Create blogs table

  1. New Tables
    - `blogs`
      - `id` (uuid, primary key)
      - `title` (text) - Blog title
      - `slug` (text) - URL-friendly slug
      - `excerpt` (text) - Short description/preview
      - `content` (text) - Full blog content
      - `featured_image` (text) - URL to featured image
      - `published_date` (date) - Publication date
      - `is_published` (boolean) - Published status
      - `created_at` (timestamptz) - Creation timestamp
      - `updated_at` (timestamptz) - Update timestamp

  2. Security
    - Enable RLS on `blogs` table
    - Add policy for public to read published blogs
    - Add policy for authenticated users to read all blogs
    - Add policy for authenticated users to insert blogs
    - Add policy for authenticated users to update blogs
    - Add policy for authenticated users to delete blogs
*/

CREATE TABLE IF NOT EXISTS blogs (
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

ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published blogs"
  ON blogs FOR SELECT
  USING (is_published = true);

CREATE POLICY "Authenticated users can view all blogs"
  ON blogs FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert blogs"
  ON blogs FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update blogs"
  ON blogs FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete blogs"
  ON blogs FOR DELETE
  TO authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_blogs_published ON blogs(is_published, published_date DESC);
CREATE INDEX IF NOT EXISTS idx_blogs_slug ON blogs(slug);
