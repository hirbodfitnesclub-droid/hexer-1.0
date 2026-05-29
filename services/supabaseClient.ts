
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://cvbvrkinfbrauwlrqlsk.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN2YnZya2luZmJyYXV3bHJxbHNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQzOTYxODMsImV4cCI6MjA3OTk3MjE4M30.VYHIfV0bjJ7XG3Tli-tuIycXR5laMiBmwpMX-W2H1Qg';

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase URL and Anon Key must be provided.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
