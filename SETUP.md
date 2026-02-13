# Smart Bookmark App - Setup & Deployment Guide

## 🚀 Features Implemented

- ✅ Google OAuth authentication (Supabase)
- ✅ Add bookmarks (URL + title)
- ✅ Private bookmarks per user (Row Level Security)
- ✅ Real-time updates across tabs/devices
- ✅ Delete bookmarks
- ✅ Responsive design with Tailwind CSS
- ✅ Dark mode support

## 📋 Prerequisites

- Node.js 18+ installed
- A Supabase account ([sign up here](https://supabase.com))
- A Vercel account ([sign up here](https://vercel.com))
- Google Cloud Console project (for OAuth)

## 🛠️ Setup Instructions

### 1. Create Supabase Project

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Click "New Project"
3. Fill in your project details and wait for setup to complete

### 2. Configure Google OAuth

#### In Google Cloud Console:

1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project or select existing one
3. Navigate to "APIs & Services" → "Credentials"
4. Click "Create Credentials" → "OAuth 2.0 Client ID"
5. Configure consent screen if needed
6. Choose "Web application" as application type
7. Add authorized redirect URIs:
   ```
   https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback
   http://localhost:54321/auth/v1/callback  (for local development)
   ```
8. Copy your **Client ID** and **Client Secret**

#### In Supabase Dashboard:

1. Go to "Authentication" → "Providers"
2. Find "Google" and enable it
3. Paste your Google **Client ID** and **Client Secret**
4. Click "Save"

### 3. Set Up Database

In Supabase SQL Editor, run the following SQL:

\`\`\`sql
-- Create bookmarks table
create table bookmarks (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  url text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table bookmarks enable row level security;

-- Policy: Users can view their own bookmarks
create policy "Users can view own bookmarks"
  on bookmarks for select
  using (auth.uid() = user_id);

-- Policy: Users can insert their own bookmarks
create policy "Users can insert own bookmarks"
  on bookmarks for insert
  with check (auth.uid() = user_id);

-- Policy: Users can delete their own bookmarks
create policy "Users can delete own bookmarks"
  on bookmarks for delete
  using (auth.uid() = user_id);

-- Enable Realtime
alter publication supabase_realtime add table bookmarks;
\`\`\`

### 4. Configure Environment Variables

1. In your Supabase project dashboard, go to "Settings" → "API"
2. Copy your **Project URL** and **anon public key**
3. Update `.env.local` file:

\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=your-project-url-here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
\`\`\`

### 5. Install Dependencies & Run Locally

\`\`\`bash
npm install
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Test Real-time Functionality

1. Open the app in two different browser tabs
2. Sign in with your Google account
3. Add a bookmark in one tab
4. Verify it appears instantly in the other tab
5. Delete a bookmark and watch it disappear in real-time

## 🚢 Deploy to Vercel

### Option 1: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [Vercel Dashboard](https://vercel.com/new)
3. Click "Import Project"
4. Select your GitHub repository
5. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Click "Deploy"

### Option 2: Deploy via Vercel CLI

\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts and add environment variables when asked
\`\`\`

### 7. Update OAuth Redirect URLs

After deploying to Vercel:

1. Copy your production URL (e.g., `https://smart-bookmark.vercel.app`)
2. Go to Google Cloud Console → Credentials
3. Add to authorized redirect URIs:
   \`\`\`
   https://YOUR_PROJECT_REF.supabase.co/auth/v1/callback
   \`\`\`
4. Go to Supabase Dashboard → Authentication → URL Configuration
5. Add your production URL to "Site URL" and "Redirect URLs":
   \`\`\`
   https://smart-bookmark.vercel.app/**
   \`\`\`

## 🧪 Testing Checklist

- [ ] User can sign in with Google
- [ ] User can add a bookmark with title and URL
- [ ] Bookmarks are displayed after adding
- [ ] User can delete their bookmarks
- [ ] Real-time sync works across multiple tabs
- [ ] Different users cannot see each other's bookmarks
- [ ] User can sign out
- [ ] App works on production URL
- [ ] OAuth redirect works on production

## 📁 Project Structure

\`\`\`
smart-bookmark-app/
├── src/
│   ├── app/
│   │   ├── auth/callback/route.ts      # OAuth callback handler
│   │   ├── bookmarks/page.tsx          # Main bookmarks page
│   │   ├── login/page.tsx              # Login page
│   │   ├── layout.tsx                  # Root layout
│   │   └── page.tsx                    # Landing page
│   ├── components/
│   │   ├── auth/
│   │   │   ├── Header.tsx              # Header with user info
│   │   │   ├── LoginButton.tsx         # Google OAuth login
│   │   │   └── LogoutButton.tsx        # Sign out
│   │   └── bookmarks/
│   │       ├── AddBookmark.tsx         # Add bookmark form
│   │       ├── BookmarkItem.tsx        # Individual bookmark card
│   │       └── BookmarkList.tsx        # List with real-time
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts               # Browser Supabase client
│   │   │   └── server.ts               # Server Supabase client
│   │   └── types.ts                    # TypeScript types
│   └── middleware.ts                   # Auth middleware
├── .env.local                          # Environment variables
└── package.json
\`\`\`

## 🔒 Security Features

- **Row Level Security (RLS)**: Database-level security ensures users can only access their own bookmarks
- **Google OAuth**: No password storage, leveraging Google's secure authentication
- **Server-side rendering**: Auth checked on server before rendering protected pages
- **Middleware protection**: Routes are protected at the middleware level

## 🎨 Styling

- Tailwind CSS v4 for modern, responsive design
- Dark mode support (follows system preference)
- Gradient accents and smooth animations
- Mobile-responsive layout

## 🐛 Troubleshooting

### OAuth redirect error
- Ensure redirect URLs are correctly configured in both Google Cloud Console and Supabase
- Check that Site URL in Supabase matches your production domain

### Real-time not working
- Verify Realtime is enabled on the bookmarks table in Supabase
- Check browser console for connection errors
- Ensure `supabase_realtime` publication includes the bookmarks table

### Bookmarks not appearing
- Check Row Level Security policies are correctly set up
- Verify user is authenticated (check `supabase.auth.getUser()`)
- Look for errors in the browser console and server logs

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vercel Deployment](https://vercel.com/docs)

## 🎉 You're Done!

Your Smart Bookmark App is now ready to use. Share the URL with others and start bookmarking!
