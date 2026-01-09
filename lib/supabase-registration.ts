import { supabase } from "./supabase";

/**
 * Register a new user in the main app (users table)
 * This is separate from the waitlist table used on the landing page
 * 
 * @param email - User's email address
 * @param nama - User's name
 * @returns Promise with success/error
 */
export async function registerUser(email: string, nama: string) {
  if (!supabase) {
    throw new Error("Supabase is not configured");
  }

  const { data, error } = await supabase
    .from("users")
    .insert([{ email, nama }])
    .select()
    .single();

  if (error) {
    // Handle duplicate email
    if (error.code === "23505" || error.message.includes("duplicate")) {
      throw new Error("EMAIL_ALREADY_EXISTS");
    }
    throw error;
  }

  return data;
}

/**
 * Check if email exists in users table
 */
export async function checkUserExists(email: string) {
  if (!supabase) {
    throw new Error("Supabase is not configured");
  }

  const { data, error } = await supabase
    .from("users")
    .select("id, email")
    .eq("email", email)
    .single();

  if (error && error.code !== "PGRST116") {
    throw error;
  }

  return !!data;
}


