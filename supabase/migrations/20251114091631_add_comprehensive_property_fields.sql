/*
  # Add Comprehensive Property Fields

  ## Overview
  Extends properties table with detailed real estate project information including:
  - Basic project information
  - Location insights
  - Project specifications with variants
  - Compliance and approvals
  - Unique selling propositions
  - Financial and timeline details
  - File uploads (profile image, property images, PDF brochure)
  - Extended description (5000 word capacity)

  ## Changes to Properties Table

  ### Basic Information Fields
    - `project_name` - Official project name
    - `builder_name` - Developer/builder name
    - `exact_location` - Precise location/city
    - `full_address` - Complete address with landmark
    - `project_website` - Official project website URL
    - `profile_image` - Profile/logo image URL
    - `property_images` - Array of property image URLs
    - `pdf_brochure` - PDF brochure file URL

  ### Location Insights
    - `nearby_landmarks` - Landmarks and connectivity details
    - `location_advantages` - Location benefits

  ### Project Specifications
    - `variants_available` - Available unit types (2BHK, 3BHK, etc.)
    - `variant_specifications` - Detailed specs for each variant
    - `price_per_sqft` - Per square foot pricing
    - `variant_ticket_size` - Unit-wise pricing
    - `budget_range` - Overall budget range
    - `market_price` - Current market price
    - `pricing_advantage` - Competitive pricing advantage

  ### Compliance & Approvals
    - `government_approvals` - RERA and government approval status

  ### Unique Selling Proposition
    - `why_choose_project` - Reasons to choose this project
    - `builder_advantage` - Builder's unique advantages
    - `facilities_amenities` - Complete amenities list

  ### Financials & Timelines
    - `launch_date` - Project launch date
    - `handover_date` - Expected completion/handover date
    - `special_pricing` - Special offers or pricing

  ### Additional Features
    - `api_integration` - API/digital tools information
    - `target_audience` - Ideal buyer profile
    - `extended_description` - 5000-word detailed description

  ## Important Notes
    - All new fields are nullable to support gradual migration
    - Text fields use 'text' type to support large content
    - Array fields for multiple values (images, variants)
    - Maintains backward compatibility with existing records
*/

-- Add Basic Information fields
ALTER TABLE properties ADD COLUMN IF NOT EXISTS project_name text;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS builder_name text;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS exact_location text;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS full_address text;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS project_website text;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS profile_image text;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS property_images text[];
ALTER TABLE properties ADD COLUMN IF NOT EXISTS pdf_brochure text;

-- Add Location Insights fields
ALTER TABLE properties ADD COLUMN IF NOT EXISTS nearby_landmarks text;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS location_advantages text;

-- Add Project Specifications fields
ALTER TABLE properties ADD COLUMN IF NOT EXISTS variants_available text;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS variant_specifications text;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS price_per_sqft numeric;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS variant_ticket_size text;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS budget_range text;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS market_price numeric;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS pricing_advantage text;

-- Add Compliance & Approvals fields
ALTER TABLE properties ADD COLUMN IF NOT EXISTS government_approvals text;

-- Add Unique Selling Proposition fields
ALTER TABLE properties ADD COLUMN IF NOT EXISTS why_choose_project text;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS builder_advantage text;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS facilities_amenities text;

-- Add Financials & Timelines fields
ALTER TABLE properties ADD COLUMN IF NOT EXISTS launch_date date;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS handover_date date;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS special_pricing text;

-- Add Additional Features fields
ALTER TABLE properties ADD COLUMN IF NOT EXISTS api_integration text;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS target_audience text;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS extended_description text;

-- Create indexes for commonly searched fields
CREATE INDEX IF NOT EXISTS idx_properties_builder_name ON properties(builder_name);
CREATE INDEX IF NOT EXISTS idx_properties_project_name ON properties(project_name);
CREATE INDEX IF NOT EXISTS idx_properties_launch_date ON properties(launch_date);
CREATE INDEX IF NOT EXISTS idx_properties_handover_date ON properties(handover_date);