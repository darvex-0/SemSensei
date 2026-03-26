import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

console.log("Supabase URL:", supabaseUrl);
// console.log("Supabase Key:", supabaseAnonKey); // Don't log full key in prod, but for debug it's okay

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
