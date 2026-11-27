import { createBrowserClient } from '@supabase/ssr'

// createBrowserClient from @supabase/ssr is the official way to create a
// Supabase client in browser/client components. It automatically handles
// cookies in a way that is compatible with the server-side SSR client and
// middleware, and sets proper cookie attributes (SameSite, Secure, HttpOnly
// when refreshed server-side via middleware).
export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)