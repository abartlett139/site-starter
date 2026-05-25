# DAMG Site Template

A branded empty Next.js template created by
[Digital Architecture Management Group](https://digitalarchitecturemanagementgroup.com/).
It includes a public site shell, Supabase email/password login, protected user
and admin dashboards, a contact form, basic reusable styling, and light DAMG
attribution.

## What Is Included

- Next.js App Router project structure
- Reusable header and footer
- Public pages: `/`, `/about`, `/services`, `/work`, `/contact`
- User login at `/user/login`
- User dashboard at `/user/dashboard`
- Admin login at `/admin/login`
- Admin dashboard at `/admin/dashboard`
- Supabase Auth wiring with email and password
- Contact form that posts to a configurable Cloudflare Worker URL
- Reusable CSS tokens and layout classes
- DAMG attribution in the footer, source config, README, and browser console

## Requirements

- Node.js 20.9 or newer
- npm
- A Supabase project when you want login to work

## Use This Template

There are two ways to use this template.

### Option 1: Clone This Repository

Use this option if this GitHub repository is the starter project you want to
reuse.

```bash
git clone your-repo-url my-project
cd my-project
npm install
npm run dev
```

This repository already has Next.js, Supabase, the app routes, components, and
styles set up.

### Option 2: Create a New Next.js Project First

Use this option if you want to create a fresh Next.js app and then copy this
template into it.

Create the Next.js project:

```bash
npx create-next-app@latest my-project
cd my-project
```

Install Supabase:

```bash
npm install @supabase/supabase-js
```

Then copy these folders and files from this template into the new project,
overwriting the files created by `create-next-app` when prompted:

```text
src/app
src/components
src/lib
cloudflare
.env.example
README.md
```

After copying the files, run:

```bash
npm run dev
```

## Run Locally

After cloning this template or copying it into a fresh Next.js project, run:

```bash
npm run dev
```

Open the local URL shown in your terminal, usually:

```bash
http://localhost:3000
```

## Supabase Setup

1. Create a project at [Supabase](https://supabase.com).
2. In Supabase, open your project settings and find the project API values.
3. Copy your project URL.
4. Copy your public anon key.
5. Create `.env.local` in the project root.
6. Add the values:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_CONTACT_WORKER_URL=your-cloudflare-worker-url
```

Restart the dev server after editing `.env.local`.

## Create Users

For a basic user account, create a user in Supabase Auth or enable email signup
in your Supabase project settings and add your own signup screen.

The included login screens use:

```ts
supabase.auth.signInWithPassword({
  email,
  password,
});
```

## Create an Admin

The admin dashboard checks for this role:

```json
{
  "role": "admin"
}
```

Add that role to either the user's `app_metadata` or `user_metadata` in
Supabase. Users without the admin role can still sign in, but they cannot view
the admin dashboard.

## Customize

- Update brand, navigation, and DAMG attribution in `src/lib/site-config.ts`.
- Update global styles in `src/app/globals.css`.
- Add public pages inside `src/app`.
- Add reusable components inside `src/components`.
- Add project-specific Supabase queries in `src/lib`.

## Common Website Pages To Consider

This template includes the core public pages most sites need:

- Home
- About
- Services
- Work
- Contact

Depending on the project, you may also want:

- Blog or News
- FAQ
- Careers
- Team
- Pricing
- Testimonials
- Locations
- Support

Privacy and terms pages are not included by default because they should be
added only when the project has real legal copy.

## Contact Form Setup

The contact form posts JSON to `NEXT_PUBLIC_CONTACT_WORKER_URL`.

The payload looks like this:

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "555-555-5555",
  "message": "Hello",
  "source": "https://example.com/contact"
}
```

A vendor-neutral Cloudflare Worker starter is included at:

```bash
cloudflare/contact-worker.js
```

Add your existing Cloudflare Worker email logic inside `sendContactEmail`.
Keep private API keys, recipient emails, and email service configuration in
Cloudflare Worker environment variables.

For example, you may add this Worker environment variable in Cloudflare:

```bash
CONTACT_TO_EMAIL=
```

Then deploy the Worker and paste the Worker URL into `.env.local`:

```bash
NEXT_PUBLIC_CONTACT_WORKER_URL=https://your-worker.your-subdomain.workers.dev
```

If you already have a Worker from another project, keep the same frontend
payload and point `NEXT_PUBLIC_CONTACT_WORKER_URL` at that Worker.

## Build

```bash
npm run lint
npm run build
```

## Attribution

This template includes small attribution for
[Digital Architecture Management Group](https://digitalarchitecturemanagementgroup.com/)
in the footer, README, source config, and browser console.
