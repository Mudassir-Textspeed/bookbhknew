import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Property {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  property_type: string;
  listing_type: string;
  status: string;
  locality: string;
  city: string;
  bedrooms: number | null;
  bathrooms: number | null;
  total_area: number;
  parking_facility: string | null;
  preferred_tenant: string | null;
  furnishing_status: string | null;
  furnishing_details: string | null;
  price: number;
  cover_photo: string | null;
  photos: string[] | null;
  approval_status: string;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserProfile {
  id: string;
  full_name: string | null;
  phone: string | null;
  is_admin: boolean;
  created_at: string;
}
