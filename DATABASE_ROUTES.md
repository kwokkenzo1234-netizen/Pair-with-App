# Database Routes Documentation

## Overview

This app uses **two separate tables** for different purposes:

### 1. **Waitlist Table** (`waitlist`)
- **Purpose**: Landing page early access signups
- **Route**: `/` (Home/Landing page)
- **Fields**: `email`, `status`, `created_at`
- **Access**: Public (anyone can insert)

### 2. **Users Table** (`users`)
- **Purpose**: Main app user registrations
- **Route**: `/register` (Registration page)
- **Fields**: `email`, `nama`, `created_at`, `updated_at`
- **Access**: Public registration (anyone can insert)

## Data Flow

```
Landing Page (/)
  ↓
User enters email
  ↓
Saves to → waitlist table
```

```
Main App (/register)
  ↓
User enters name + email
  ↓
Saves to → users table
```

## Code Locations

### Landing Page (Waitlist)
- **File**: `app/page.tsx`
- **Function**: `handleSubmit()` (line ~33)
- **Table**: `waitlist`
- **Code**: 
  ```typescript
  await supabase.from("waitlist").insert([{ email }]);
  ```

### Main App Registration
- **File**: `app/register/page.tsx`
- **Utility**: `lib/supabase-registration.ts`
- **Table**: `users`
- **Code**:
  ```typescript
  await registerUser(email, nama);
  ```

## RLS Policies

### Waitlist Table
- ✅ **INSERT**: Anyone can insert (public)
- ✅ **SELECT**: Authenticated users can view

### Users Table
- ✅ **INSERT**: Anyone can register (public)
- ✅ **SELECT**: Users can only view their own profile
- ✅ **UPDATE**: Users can only update their own profile

## Important Notes

1. **Separation**: Waitlist and Users are completely separate tables
2. **No Conflict**: Same email can exist in both tables (they're independent)
3. **Migration**: When ready, you can migrate waitlist users to users table
4. **Authentication**: Users table uses `auth.uid()` for RLS (when auth is implemented)

## Future Migration Script

When you're ready to convert waitlist users to registered users:

```sql
-- Example migration (run manually when needed)
INSERT INTO users (email, nama)
SELECT email, 'User' as nama
FROM waitlist
WHERE status = 'pending'
ON CONFLICT (email) DO NOTHING;
```


