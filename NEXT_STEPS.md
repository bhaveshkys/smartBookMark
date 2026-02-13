# 🚀 Next Steps - Get Your App Running

## What's Been Built

✅ All code is complete and ready to use!
- Authentication system with Google OAuth
- Bookmark CRUD operations
- Real-time synchronization
- Responsive UI with Tailwind CSS
- Dark mode support

## Before You Can Run the App

You need to complete these external setup steps:

### 1️⃣ Create a Supabase Project (5 minutes)

1. Go to https://app.supabase.com
2. Click "New Project"
3. Choose organization and fill details:
   - **Project Name**: smart-bookmark-app
   - **Database Password**: (generate a strong password)
   - **Region**: Choose closest to you
4. Wait 2-3 minutes for project setup

### 2️⃣ Set Up Database (2 minutes)

1. In your Supabase project, click "SQL Editor" in the left sidebar
2. Click "New Query"
3. Copy the entire contents of `supabase-schema.sql` from your project
4. Paste it into the SQL editor
5. Click "Run" or press Ctrl+Enter
6. You should see "Success. No rows returned"

### 3️⃣ Configure Google OAuth (10 minutes)

#### Part A: Google Cloud Console

1. Go to https://console.cloud.google.com
2. Create a new project (or select existing)
3. Navigate to **"APIs & Services" → "Credentials"**
4. Click **"Configure Consent Screen"**
   - Choose "External" user type
   - Fill in app name, user support email, and developer email
   - Click "Save and Continue" through the steps
5. Go back to **"Credentials"**
6. Click **"Create Credentials" → "OAuth 2.0 Client ID"**
7. Choose **"Web application"**
8. Add authorized redirect URIs (from Supabase):
   - Go to your Supabase project → Authentication → Providers → Google
   - Copy the "Callback URL (for OAuth)" shown there
   - Should look like: `https://xxxxx.supabase.co/auth/v1/callback`
   - Paste it in Google Cloud Console
   - For local dev, also add: `http://localhost:54321/auth/v1/callback`
9. Click **"Create"**
10. **Copy your Client ID and Client Secret** ⚠️

#### Part B: Enable in Supabase

1. In Supabase → **Authentication → Providers**
2. Find **"Google"** and toggle it ON
3. Paste your **Client ID** and **Client Secret** from Google
4. Click **"Save"**

### 4️⃣ Update Environment Variables (1 minute)

1. In your Supabase project dashboard, go to **Settings → API**
2. Copy these values:
   - **Project URL**
   - **anon public key**
3. Open `.env.local` in your project
4. Replace the placeholder values:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-long-anon-key-here
   ```

### 5️⃣ Run the App Locally

```bash
npm run dev
```

Open http://localhost:3000 and test:
- Click "Get Started"
- Sign in with Google
- Add a bookmark
- Open another tab and see it appear instantly! ✨

## 🚢 Deploy to Vercel (Optional)

Once everything works locally:

### Option 1: GitHub + Vercel Dashboard
1. Push code to GitHub
2. Go to https://vercel.com/new
3. Import your repository
4. Add the same environment variables
5. Deploy!

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel
```

### After Deployment:
1. Copy your Vercel URL (e.g., `https://smart-bookmark.vercel.app`)
2. Add it to Google Cloud Console authorized redirect URIs
3. Add it to Supabase → Authentication → URL Configuration

## 🆘 Troubleshooting

**"Failed to fetch"**
→ Check that `.env.local` has correct Supabase URL and key

**OAuth error: "redirect_uri_mismatch"**
→ Make sure Supabase callback URL is in Google Cloud Console

**"Bookmarks not loading"**
→ Verify you ran the SQL schema in Supabase

**Real-time not working**
→ Check that you ran the `alter publication` command in the SQL

## 📚 Documentation

- Full setup guide: [SETUP.md](SETUP.md)
- Project overview: [README.md](README.md)
- Database schema: [supabase-schema.sql](supabase-schema.sql)

## ✅ Verification Checklist

Before deploying, test these:
- [ ] Can sign in with Google
- [ ] Can add a bookmark
- [ ] Bookmark appears in the list
- [ ] Can delete a bookmark
- [ ] Real-time works (open 2 tabs, add in one, see in other)
- [ ] Can sign out
- [ ] After signing back in, bookmarks are still there

---

**Need help?** Check [SETUP.md](SETUP.md) for detailed instructions with screenshots and troubleshooting tips.
