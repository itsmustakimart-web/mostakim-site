# Mostakim — Dynamic Website Foundation

A premium Bengali personal website foundation built with Next.js App Router and prepared for Supabase-backed content management.

## Current scope
- Responsive public-facing portfolio shell
- Bengali-first editorial design (forest green, warm ivory, muted gold)
- Initial Admin Dashboard shell at `/admin`
- Supabase PostgreSQL schema draft in `supabase/schema.sql`
- Environment variable template in `.env.example`

## Important status
This is the foundation stage, not a production-ready CMS yet. Admin authentication, server-side authorization, storage policies, content CRUD, contact form protections, and deployment configuration must be completed and tested before the dashboard can manage real content. The SQL deliberately does not create public write access or pretend that an unconfigured admin route is secure.

## Local development
1. Install Node.js 20.9 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and add the Supabase project URL and publishable/anon key.
4. Run `npm run dev` and open `http://localhost:3000`.

## Next implementation milestones
1. Configure Supabase Auth and an explicit admin role.
2. Add server-side session validation and admin route protection.
3. Review and apply RLS policies for admin-only writes.
4. Add content CRUD for poems, posts, projects and gallery.
5. Add private message handling, validation, spam protection and deployment.
