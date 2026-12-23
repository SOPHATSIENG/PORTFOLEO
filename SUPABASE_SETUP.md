# Portfolio CMS on Supabase Free

Open [/admin](http://localhost:5173/admin) to preview the dashboard. With both environment variables empty, it shows local data and disables writes. The portfolio works without an account.

## Structure

| File | Responsibility |
| --- | --- |
| `src/main.tsx`, `vercel.json` | Route /admin directly to the editor |
| `src/cms/Admin.tsx`, `admin.css` | Sign in, edit, upload, publish and delete |
| `src/cms/content.ts` | Local preview and anonymous published content query |
| `src/sections/Projects.tsx` | Folder totals, previews and portfolio tabs |
| `src/sections/PhotoCollage.tsx`, `src/data/photos.ts` | Animated desktop and mobile photo positions |
| [SQL migration](supabase/migrations/20261223000300_portfolio_cms.sql) | Tables, admin check, access policies, public bucket and initial content |

## Connect a new project

Run the single combined SQL migration for a fresh setup or to upgrade the previous portfolio and hero tables. Existing rows are preserved.

In /admin select **Hero & CV** to edit homepage text or upload a public PDF up to 2 MiB. Choose **Publish changes** and refresh the site. Hero and Contact use the same download. Without an upload the existing CV stays selected. If the settings cannot load, the bundled CV is used. New uploads overwrite the active file. After publishing, the editor removes legacy UUID-named PDFs from the dedicated portfolio-cv bucket. Keep a local backup.

1. Create a [Supabase Free project](https://supabase.com/dashboard). Use a fresh project with the Data API enabled for the public schema. Use the default private schema isolation.
2. Open SQL Editor, paste the entire linked migration and run it once. It creates 7 published projects and 9 published photos using existing site paths. Certificates and awards start empty. Keep the files in `public/` deployed. If using the Supabase CLI instead, link the fresh project and run `supabase db push` once. Choose one migration method.
3. In Authentication, disable public signups and create a confirmed email/password user under Users. Copy that user's UUID. In SQL Editor replace the placeholder and run

```sql
insert into private.portfolio_admins (user_id)
values ('YOUR-AUTH-USER-UUID') on conflict do nothing;
```

4. Copy `.env.example` to `.env.local` in the repository root. Use the project URL and [publishable key](https://supabase.com/docs/guides/api/api-keys) from Connect. Vite exposes every VITE_ variable to browsers. Keep secret keys, service role keys and database passwords out of these variables.

```dotenv
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_REPLACE_ME
```

5. Run `npm ci` and `npm run dev`. Restart any existing dev server. Visit /admin and sign in. For deployment, set the same two values in the hosting environment and rebuild. On hosts other than Vercel, route /admin to /index.html.
6. Add a draft award with an image. Confirm the public Awards count is still zero in a separate browser. Mark it published, save and refresh the portfolio to see one award. Unpublish or delete the test entry. Other visitors may see the previous version for up to five minutes.

## Free plan safeguards

Run the updated combined migration in SQL Editor to apply the bucket limits to an existing project. It preserves previously uploaded files. The upload policies check for fewer than 1,000 images and allow one active PDF. At 512 KiB per image and 2 MiB per PDF, this targets 502 MiB for new installations. Concurrent uploads can exceed the count and existing larger files still count toward usage.

Browser caching lasts five minutes for public records, up to one year for versioned images and zero seconds for new PDFs. Saving clears the public records cache in that browser. Review Storage and egress monthly in Supabase. Remove obsolete versions only after checking references. Avoid uploading sensitive information or photos containing private metadata. These limits cannot cap visitor traffic or prevent a Free project from pausing.

## Database and permissions

- `public.portfolio_items` holds an integer identity id, kind (project, certificate, award or photo), title, image, positive position and published flag. New entries default to drafts. Equal display positions sort by id.
- Projects also use description, category, tags (text array), link (source) and `"demoLink"`. Design projects label the demo as a prototype. A missing project image uses a placeholder. Certificates and awards require an image and open their optional HTTPS link or the image itself.
- Photos use fixed slots 1–9 to preserve the animation. Edit a slot to replace its image. Drafts reserve their slots. Adding fills the first free slot. Hiding all photos removes the scroll section.
- [Row level security](https://supabase.com/docs/guides/database/postgres/row-level-security) limits visitors to published rows. The admin check uses the signed-in UUID and a private allowlist. To revoke access run `delete from private.portfolio_admins where user_id = 'YOUR-AUTH-USER-UUID';` in SQL Editor.
- The [public bucket](https://supabase.com/docs/guides/storage/buckets/fundamentals) `portfolio-media` stores optimized images up to 512 KiB each. The admin accepts JPEG, PNG or WebP sources up to 30 MiB. Anyone with an image URL can view it, including draft images. Only upload public media. Replacing or deleting an entry leaves files intact because other entries may reference them. Remove unused uploads manually in Storage, including any left by failed saves.
- The [Free plan](https://supabase.com/pricing) includes 500 MB of database space and 1 GB file storage. Resize large photos and monitor usage. The initial records use no bucket space.

When configured, the public site reads published rows from Supabase. If the query fails, check the project status, API settings, migration and keys. The site avoids restoring local entries you may have unpublished. To return to the original static site, clear both variables and rebuild. This leaves the database intact.
