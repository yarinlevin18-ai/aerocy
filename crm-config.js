// =====================================================
// AeroCy CRM — Supabase configuration
// =====================================================
// SECURITY: the anon key below is public, so the database alone protects the
// leads. In Supabase, public.leads must have RLS enabled with:
//   - anon:          INSERT only (the contact form). No SELECT, UPDATE or DELETE.
//   - authenticated: SELECT and UPDATE only where auth.uid() = the owner's
//                    user id (e.g. using (auth.uid() = '<owner-uuid>')), not
//                    for every signed-in user.
//   - No DELETE policy unless you need one.
// Also turn OFF email sign-ups (Authentication > Providers > Email), so no
// one else can create an account and sign in to the dashboard.
// =====================================================
// FILL THESE IN AFTER YOU CREATE YOUR SUPABASE PROJECT.
// See CRM_SETUP.md in this folder for step-by-step.
// =====================================================

// Your Supabase project URL (looks like: https://abcdefgh.supabase.co)
const SUPABASE_URL = 'https://gsipbnpmrblwtjlrroft.supabase.co';

// Your Supabase anon (public) key — safe to expose in client-side code.
// It is NOT the service_role key. Never put the service_role key here.
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdzaXBibnBtcmJsd3RqbHJyb2Z0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk1MzgzMDAsImV4cCI6MjA5NTExNDMwMH0.6rpmo0IWin7zMKjvYmdM8Mbdb3RwsyhzhlEoZNhWaME';

// =====================================================
// You should not need to change anything below this line.
// =====================================================
window.AEROCY_CRM = {
  url: SUPABASE_URL,
  anonKey: SUPABASE_ANON_KEY,
  ready: SUPABASE_URL !== 'PASTE_YOUR_SUPABASE_URL_HERE'
       && SUPABASE_ANON_KEY !== 'PASTE_YOUR_SUPABASE_ANON_KEY_HERE'
};
