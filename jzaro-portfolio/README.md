# JZARO Portfolio + Supabase CMS

## What changed
- Replaced the browser-only PIN/localStorage editor with Supabase email/password authentication.
- Only a user whose UUID exists in `public.admin_users` can enter the Control Room or write content (enforced by your database RLS policies).
- Project cards, skills, social links and profile copy load from the JZARO-CMS database.
- Save Changes writes to Supabase so public visitors receive the same published content.
- NutriAware is not connected to or modified by this package.

## One-time database update
The original schema needs two optional project fields used by the editor. In the JZARO-CMS SQL Editor, run:,

```sql
alter table public.projects
  add column if not exists stack jsonb not null default '[]'::jsonb,
  add column if not exists visual text;
```

## Configure and deploy
`config.js` contains the JZARO-CMS Project URL and publishable key. The publishable key is intended for browser use; never add a secret/service-role key.

1. Run the SQL migration above.
2. Upload this folder's contents to the existing GitHub repository, replacing the old `index.html`, `styles.css`, and `app.js`, and adding `config.js`.
3. Keep Vercel Root Directory set to `jzaro-portfolio` if the repository still has the same nested folder layout. If you upload the contents directly to the repository root, set Root Directory to `.`.
4. Deploy on Vercel.
5. Open the public site, click CONTROL ROOM, and sign in using the email/password of the Supabase Auth user whose UID you inserted into `public.admin_users`.

## Important
- The public site can read published projects, skills, social links and profile settings.
- The CMS can manage project content and the skills/social/profile fields included in the editor.
- If the database is empty, the public site displays the starter portfolio defaults. Open Control Room and press Save Changes once to seed them into the database.
- If sign-in fails, confirm the account is in Authentication → Users and its exact UUID appears in `public.admin_users`.
- Do not publish a Supabase secret/service-role key.
