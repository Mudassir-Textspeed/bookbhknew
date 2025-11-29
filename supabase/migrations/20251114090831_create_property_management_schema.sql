/*
  # Property Management System Schema

  ## Overview
  Creates a complete property listing and management system with admin approval workflow.

  ## 1. New Tables
    
  ### `properties`
  Main property listings table with all property information
    - `id` (uuid, primary key) - Unique property identifier
    - `user_id` (uuid, foreign key to auth.users) - Property owner/creator
    - `title` (text) - Property title/name
    - `description` (text) - Detailed property description
    - `property_type` (text) - Type: Plot, Apartment, Villa, Flat
    - `listing_type` (text) - Sale, Rent, or Lease
    - `status` (text) - Under Construction or Ready to Move
    - `locality` (text) - Location/locality information
    - `city` (text) - City name
    - `bedrooms` (integer) - Number of bedrooms
    - `bathrooms` (integer) - Number of bathrooms
    - `total_area` (numeric) - Total area in sqft
    - `parking_facility` (text) - Parking availability
    - `preferred_tenant` (text) - Preferred tenant type
    - `furnishing_status` (text) - Furnished, Semi-furnished, Unfurnished
    - `furnishing_details` (text) - Detailed furnishing information
    - `price` (numeric) - Property price
    - `cover_photo` (text) - URL to cover photo
    - `photos` (text[]) - Array of photo URLs
    - `approval_status` (text) - pending, approved, rejected
    - `admin_notes` (text) - Admin notes for rejection/feedback
    - `created_at` (timestamptz) - Creation timestamp
    - `updated_at` (timestamptz) - Last update timestamp

  ### `user_profiles`
  Extended user information beyond auth.users
    - `id` (uuid, primary key, foreign key to auth.users)
    - `full_name` (text) - User's full name
    - `phone` (text) - Contact phone number
    - `is_admin` (boolean) - Admin privilege flag
    - `created_at` (timestamptz) - Account creation timestamp

  ## 2. Security
    - Enable RLS on all tables
    - Properties: Users can read approved properties, create their own, and update their pending ones
    - Properties: Admins can read/update all properties for approval workflow
    - User Profiles: Users can read their own profile, admins can read all profiles
    - User Profiles: Users can update their own profile

  ## 3. Important Notes
    - All property submissions start with 'pending' approval status
    - Only approved properties are visible to public
    - Admins can approve/reject and add notes
    - Users can only edit their own pending properties
    - RLS ensures data security and proper access control
*/

-- Create user_profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  phone text,
  is_admin boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create properties table
CREATE TABLE IF NOT EXISTS properties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title text NOT NULL,
  description text,
  property_type text NOT NULL,
  listing_type text NOT NULL,
  status text NOT NULL,
  locality text NOT NULL,
  city text NOT NULL,
  bedrooms integer,
  bathrooms integer,
  total_area numeric NOT NULL,
  parking_facility text,
  preferred_tenant text,
  furnishing_status text,
  furnishing_details text,
  price numeric NOT NULL,
  cover_photo text,
  photos text[],
  approval_status text DEFAULT 'pending' NOT NULL,
  admin_notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;

-- User Profiles Policies
CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.is_admin = true
    )
  );

-- Properties Policies
CREATE POLICY "Anyone can view approved properties"
  ON properties FOR SELECT
  TO authenticated
  USING (approval_status = 'approved');

CREATE POLICY "Users can view own properties"
  ON properties FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create properties"
  ON properties FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id AND approval_status = 'pending');

CREATE POLICY "Users can update own pending properties"
  ON properties FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id AND approval_status = 'pending')
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all properties"
  ON properties FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.is_admin = true
    )
  );

CREATE POLICY "Admins can update all properties"
  ON properties FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.is_admin = true
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM user_profiles
      WHERE user_profiles.id = auth.uid()
      AND user_profiles.is_admin = true
    )
  );

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add trigger to properties table
DROP TRIGGER IF EXISTS update_properties_updated_at ON properties;
CREATE TRIGGER update_properties_updated_at
  BEFORE UPDATE ON properties
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_properties_user_id ON properties(user_id);
CREATE INDEX IF NOT EXISTS idx_properties_approval_status ON properties(approval_status);
CREATE INDEX IF NOT EXISTS idx_properties_property_type ON properties(property_type);
CREATE INDEX IF NOT EXISTS idx_properties_city ON properties(city);
CREATE INDEX IF NOT EXISTS idx_properties_created_at ON properties(created_at DESC);