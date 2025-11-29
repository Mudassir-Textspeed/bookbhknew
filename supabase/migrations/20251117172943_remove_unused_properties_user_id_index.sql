/*
  # Remove Unused Index

  ## Changes
  - Remove unused index `idx_properties_user_id` from properties table
  
  ## Reason
  The index on properties.user_id is not being used by queries and adds
  unnecessary overhead for INSERT/UPDATE operations.
*/

DROP INDEX IF EXISTS idx_properties_user_id;
