import { createClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublicKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase =
  supabaseUrl && supabasePublicKey
    ? createClient<Database>(supabaseUrl, supabasePublicKey)
    : null;

export const supabaseSetupMessage =
  'Supabase is not configured. Copy .env.example to .env.local, add your project URL and public anon key, then restart the dev server.';
