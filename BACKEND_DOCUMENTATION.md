# BookBHK Backend Documentation

## Overview
Your backend is a **serverless architecture** powered by Supabase, which provides:
- PostgreSQL Database
- Authentication System
- Auto-generated REST APIs
- Row Level Security (RLS)

## Database Connection

**Supabase Project URL:** `https://iautgpqwrgnanxxpooaq.supabase.co`

### Environment Variables
```env
VITE_SUPABASE_URL=https://iautgpqwrgnanxxpooaq.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlhdXRncHF3cmdub...
```

## Database Schema

### Tables

#### 1. **properties** (Main property listings)
- `id` (uuid, primary key)
- `title` (text)
- `description` (text)
- `property_type` (text)
- `listing_type` (text)
- `status` (text)
- `locality` (text)
- `city` (text)
- `bedrooms` (integer)
- `bathrooms` (integer)
- `total_area` (numeric)
- `price` (numeric)
- `cover_photo` (text)
- `photos` (text[])
- Plus 30+ more fields for comprehensive property details
- **RLS Enabled:** Public read, authenticated write

#### 2. **user_profiles**
- `id` (uuid, links to auth.users)
- `full_name` (text)
- `phone` (text)
- `is_admin` (boolean)
- `created_at` (timestamptz)
- **RLS Enabled:** Users can only access their own profile

#### 3. **builders**
- `id` (uuid)
- `name` (text, unique)
- `logo_url` (text)
- `description_content` (text)
- `is_active` (boolean)
- `display_order` (integer)
- **RLS Enabled:** Public read, admin write

#### 4. **cities**
- `id` (uuid)
- `name` (text, unique)
- `is_active` (boolean)
- `display_order` (integer)
- **RLS Enabled:** Public read, admin write

#### 5. **localities**
- `id` (uuid)
- `name` (text)
- `city` (text)
- `min_price` (text)
- `max_price` (text)
- `description` (text)
- `image_url` (text)
- `property_count` (integer)
- `is_active` (boolean)
- **RLS Enabled:** Public read, admin write

#### 6. **plots**
- `id` (uuid)
- `title` (text)
- `plot_type` (text)
- `location` (text)
- `locality` (text)
- `city` (text)
- `min_size_sqft` (integer)
- `max_size_sqft` (integer)
- `min_price_lakhs` (numeric)
- `max_price_lakhs` (numeric)
- `amenities` (text[])
- `dtcp_approved` (boolean)
- `is_featured` (boolean)
- **RLS Enabled:** Public read, admin write

#### 7. **blogs**
- `id` (uuid)
- `title` (text)
- `slug` (text, unique)
- `excerpt` (text)
- `content` (text)
- `featured_image` (text)
- `published_date` (date)
- `is_published` (boolean)
- **RLS Enabled:** Public read published blogs, admin write

#### 8. **leads**
- `id` (uuid)
- `name` (text)
- `mobile_no` (text)
- `looking_for` (text)
- `budget` (text)
- `location` (text)
- `created_at` (timestamptz)
- **RLS Enabled:** Public insert, admin read

## API Endpoints

All tables automatically get REST API endpoints:

```
GET    /rest/v1/properties
POST   /rest/v1/properties
PATCH  /rest/v1/properties?id=eq.{id}
DELETE /rest/v1/properties?id=eq.{id}
```

### Authentication Required Headers
```javascript
{
  'apikey': 'YOUR_SUPABASE_ANON_KEY',
  'Authorization': 'Bearer USER_JWT_TOKEN'
}
```

## Client Usage

### Initialize Supabase Client
```typescript
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);
```

### Example Queries

#### Fetch Properties
```typescript
const { data, error } = await supabase
  .from('properties')
  .select('*')
  .eq('approval_status', 'approved');
```

#### Create Lead
```typescript
const { data, error } = await supabase
  .from('leads')
  .insert({
    name: 'John Doe',
    mobile_no: '1234567890',
    looking_for: '2BHK',
    budget: '50-75 Lakhs',
    location: 'Chennai'
  });
```

#### Sign Up User
```typescript
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'password123'
});
```

#### Sign In User
```typescript
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'password123'
});
```

## Security (Row Level Security)

Every table has RLS enabled with specific policies:

- **Public Read:** Properties, builders, cities, localities, plots, published blogs
- **Authenticated Write:** Properties (users can submit listings)
- **Admin Only:** Managing builders, cities, localities, approving properties
- **User-Specific:** User profiles (users can only access their own data)

## Admin Access

**Admin Credentials:**
- Email: `admin@bookbhk.com`
- Password: `admin123`

Admin users have `is_admin = true` in their `user_profiles` table.

## Migrations

All database changes are tracked in `supabase/migrations/`:
- 16 migration files applied
- Each migration has detailed comments explaining changes
- Migrations are idempotent (safe to run multiple times)

## Backup & Restore

Supabase automatically handles:
- Point-in-time recovery
- Daily backups
- High availability

## Support

For database management:
1. Visit Supabase Dashboard: https://supabase.com/dashboard
2. Navigate to your project: `iautgpqwrgnanxxpooaq`
3. Access:
   - Table Editor (view/edit data)
   - SQL Editor (run queries)
   - Authentication (manage users)
   - API Docs (auto-generated)

## Production Deployment

To deploy your frontend with this backend:

1. Set environment variables in your hosting platform (Netlify/Vercel):
   ```
   VITE_SUPABASE_URL=https://iautgpqwrgnanxxpooaq.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```

2. Build your project:
   ```bash
   npm run build
   ```

3. Deploy the `dist` folder

The backend is already live and doesn't need separate deployment!
