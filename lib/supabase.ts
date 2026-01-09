import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

// Only create client if both URL and key are provided
export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

// Waitlist table structure (to be created in Supabase):
// Table: waitlist
// - id (uuid, primary key)
// - email (text, unique)
// - created_at (timestamp)
// - status (text, default: 'pending')



