/*
  # Add Foreign Key Index for Performance

  1. Issue
    - Table `properties` has foreign key `properties_user_id_fkey` without a covering index
    - This causes poor query performance when joining or filtering by user_id
  
  2. Change
    - Add index on properties.user_id to optimize foreign key lookups
  
  3. Performance Impact
    - Dramatically improves JOIN performance between properties and user tables
    - Speeds up queries filtering properties by user_id
    - Improves DELETE cascades on user deletions
*/

CREATE INDEX IF NOT EXISTS idx_properties_user_id ON properties(user_id);
