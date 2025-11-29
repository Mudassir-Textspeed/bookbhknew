/*
  # Remove Unused Database Indexes

  1. Changes
    - Drop unused indexes on properties table (user_id, property_type, builder_name, project_name, launch_date, handover_date)
    - Drop unused indexes on blogs table (slug)
    - Drop unused indexes on plots table (city, locality, published, price)
  
  2. Rationale
    - These indexes were created but are not being used by any queries
    - Unused indexes consume storage space and slow down INSERT/UPDATE operations
    - Removing them improves write performance without affecting read performance
  
  3. Security Impact
    - No security impact - only performance optimization
*/

-- Drop unused indexes on properties table
DROP INDEX IF EXISTS idx_properties_user_id;
DROP INDEX IF EXISTS idx_properties_property_type;
DROP INDEX IF EXISTS idx_properties_builder_name;
DROP INDEX IF EXISTS idx_properties_project_name;
DROP INDEX IF EXISTS idx_properties_launch_date;
DROP INDEX IF EXISTS idx_properties_handover_date;

-- Drop unused indexes on blogs table
DROP INDEX IF EXISTS idx_blogs_slug;

-- Drop unused indexes on plots table
DROP INDEX IF EXISTS idx_plots_city;
DROP INDEX IF EXISTS idx_plots_locality;
DROP INDEX IF EXISTS idx_plots_published;
DROP INDEX IF EXISTS idx_plots_price;
