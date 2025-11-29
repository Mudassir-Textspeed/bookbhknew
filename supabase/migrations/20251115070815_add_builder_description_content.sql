/*
  # Add Builder Description Content System

  1. Changes to Tables
    - Add `description_content` column to `builders` table
      - `description_content` (text) - Rich text content about builders (up to 2000 words)
      - Can be edited via CMS and displayed on the main page
    
  2. Notes
    - Content will appear below the builders scroll section
    - Admins can update this content through the CMS
    - Default content provided for initial setup
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'builders' AND column_name = 'description_content'
  ) THEN
    ALTER TABLE builders ADD COLUMN description_content text DEFAULT '';
  END IF;
END $$;

-- Add default content about builders
UPDATE builders
SET description_content = 'At BookBHK, we partner with Chennai''s most trusted and established builders who have proven track records of delivering quality residential projects. Our builder network represents decades of combined experience in creating homes that combine modern amenities with thoughtful design.

**Why Choose Our Partner Builders?**

Our carefully curated selection of builders ensures that every project meets stringent quality standards. Each builder in our network has been vetted for their commitment to timely delivery, transparent pricing, and customer satisfaction. From affordable housing to luxury apartments, our builders cater to diverse needs and budgets.

**Quality and Trust**

The builders we work with are known for their adherence to approved plans, use of quality materials, and compliance with all regulatory requirements. They maintain transparency throughout the construction process, providing regular updates and ensuring that your investment is protected.

**Innovation and Design**

Our partner builders stay ahead of market trends, incorporating smart home features, energy-efficient designs, and sustainable building practices. They understand the evolving needs of modern families and create spaces that enhance your lifestyle.

**Customer-Centric Approach**

What sets our builder partners apart is their commitment to customer satisfaction. They offer flexible payment plans, comprehensive after-sales service, and maintain open communication channels throughout your home-buying journey.

Whether you''re looking for a compact 1BHK apartment or a spacious villa, our builder network has options to suit every preference and budget. Explore their projects with confidence, knowing that BookBHK has done the due diligence to bring you only the best developers in Chennai.'
WHERE id = (SELECT id FROM builders LIMIT 1);