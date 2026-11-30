# PROJECT PHANTOM — Personal Operating System

A private, dark-mode personal dashboard built with React, Vite, Supabase and PWA support. Track daily habits, tasks, journal entries, academics, fitness, coding practice, projects, finance, goals and calendar events.

## Included features

- Responsive dashboard for desktop, tablet and mobile
- Habit completion history by date
- Task management with due dates and priority
- Journal with mood and energy tracking
- Academic records for subjects, exams, marks and attendance
- Fitness/workout logs
- Coding practice logs with language, platform, duration and URL
- Project status, deadlines, progress and repository links
- Income/expense tracking in INR
- Goals and calendar entries
- Search, create, edit, delete and completion actions
- Overview metrics and basic analytics
- JSON data export; local-preview backup import
- Supabase email/password authentication and row-level security
- Local preview mode when Supabase credentials are not configured
- PWA manifest and service-worker caching for installability/offline app shell

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- A Supabase project for cloud authentication and sync (optional for local preview)

## Run locally

```bash
npm install
cp .env.example .env
# Add your Supabase URL and publishable/anon key to .env
npm run dev
```

On Windows PowerShell, create the environment file with:

```powershell
Copy-Item .env.example .env
```

Without Supabase credentials, the app uses browser localStorage for preview/testing. Local preview data does not sync between devices.

## Supabase setup

1. Create a Supabase project.
2. Open SQL Editor and run the complete `supabase/schema.sql` script.
3. In Project Settings → API, copy the Project URL and publishable key (or legacy anon key).
4. Put them in `.env`:

```env
VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_KEY
```

5. Start the app and create your personal account using the sign-up action.
6. Verify email if confirmation is enabled, then sign in.
7. For a personal-only app, disable public sign-ups in Supabase Authentication settings after creating your account. Keep password recovery/admin access under your control.

The frontend key is intended to be public. Do not put a Supabase `service_role` or secret key in `.env` or the browser. The SQL enables RLS and policies restrict records to `auth.uid() = user_id`.

## Build and preview production

```bash
npm run build
npm run preview
```

## GitHub Pages deployment

1. Create a GitHub repository (private is recommended for source hygiene; the deployed site is still public if using GitHub Pages).
2. Push this project to the `main` branch.
3. Add repository Actions secrets named `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
4. In repository Settings → Pages, select **GitHub Actions** as the source.
5. The workflow at `.github/workflows/deploy.yml` builds and deploys the app.
6. In Supabase Authentication → URL Configuration, add your deployed Pages URL to Site URL / Redirect URLs.

GitHub Pages hosts static files only. Supabase is the backend/database. Never commit `.env`.

## Install as an app

After deployment over HTTPS, open the URL in Chrome or Edge and choose **Install app** from the browser menu/address-bar install icon. On Android Chrome, use **Install app** or **Add to Home screen**. PWA installation availability depends on browser/platform support.

## Backups and limitations

- Use Settings → Export full backup regularly. Keep the JSON backup in a private location, not in the public repository.
- Import backup currently applies to local preview data. For cloud account restoration, use a controlled database import process; do not overwrite live records blindly.
- Offline support caches the app shell. Cloud reads/writes require connectivity; queued offline writes and conflict resolution are not implemented in this release.
- Notifications, automatic recurring reminders, advanced charts, attendance percentage calculations and multi-device offline merge are not included yet.
- This is a functional personal MVP, not a security-audited commercial product. Review Supabase policies and deployment settings before storing sensitive information.

## Project structure

```text
src/
  App.jsx
  main.jsx
  styles.css
  lib/supabase.js
supabase/schema.sql
public/phantom.svg
.github/workflows/deploy.yml
```
