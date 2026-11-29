# Art or Vandalism?

A website about graffiti. Visitors look at pictures, vote "Art" or "Vandalism",
and see live results. Built with Next.js (React). Votes are saved in Supabase.

## Run it on your computer
1. Install Node.js (LTS) from nodejs.org
2. In this folder: `npm install`
3. `npm run dev`
4. Open http://localhost:3000

No setup is needed for voting. On your computer, votes are saved in `data/votes.json`.
To start again from zero, stop the site and delete the `data` folder.

## Put it on the internet (free)
You need three free accounts: Supabase (votes), GitHub (code), Vercel (website).

### 1. Supabase: the vote database
1. supabase.com -> New project (pick any name and password, choose a region near you).
2. Open **SQL Editor** -> New query -> paste everything from `supabase/schema.sql` -> **Run**.
3. Open **Project Settings -> API** and copy two things:
   - **Project URL**
   - the **secret key** (also called `service_role`). Keep it secret.

### 2. GitHub: upload the code
1. Create a new repository on github.com (private or public).
2. In this folder:
   ```
   git init
   git add .
   git commit -m "first version"
   git branch -M main
   git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git
   git push -u origin main
   ```
   (`node_modules`, `.next`, `data` and `.env.local` are ignored on purpose.)

### 3. Vercel: the website
1. vercel.com -> Add New -> Project -> import your GitHub repository.
2. Before pressing Deploy, open **Environment Variables** and add:
   - `SUPABASE_URL` = your Project URL
   - `SUPABASE_SERVICE_ROLE_KEY` = your secret key
3. Press **Deploy**. After about a minute you get a link like `https://your-project.vercel.app`.
4. Open it, vote on a picture, then check Supabase -> Table Editor -> `votes`: your vote is there.

If you change the code later, push to GitHub and Vercel updates the site by itself.

## How voting works
- `/vote` shows one picture at a time. After you vote you see what everyone thinks about it.
- `/results` shows the live totals and refreshes every 5 seconds.
- One vote per visitor per picture. A visitor is recognised by a cookie, so clearing cookies
  or using a private window lets someone vote again. That is fine for a school project.
  (Stronger protection would need accounts.)
- The secret key is only used on the server (`app/api`). Visitors never see it.

## Add a graffiti
1. Put the photo (WebP or JPG, about 1600-2000 px wide) in `public/images/gallery/`.
2. Add one object to `lib/artworks.js` with a NEW unique `id`. Never reuse or change the `id`
   of a picture that already has votes, because votes are stored under that id.

## Structure
- `app/`          pages (Home, Gallery, Vote, Results) and `app/api/` (back-end)
- `components/`   building blocks grouped by page
- `hooks/`        reusable logic (`useVote`, `useStats`, `useCountUp`)
- `lib/`          data and helpers (`artworks.js`, `stats.js`, `store/` = where votes are saved)
- `supabase/`     `schema.sql` for the database
- `public/`       images and sounds

## Before you publish
- Use only pictures you are allowed to publish. Remove any picture with a stock-photo
  watermark (see the warning comment in `lib/artworks.js`).
