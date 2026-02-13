# 🔖 Smart Bookmark App

A modern, real-time bookmark manager built with Next.js 16, Supabase, and Tailwind CSS. Save and organize your favorite links with instant synchronization across all your devices.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![Supabase](https://img.shields.io/badge/Supabase-Auth%20%7C%20DB%20%7C%20Realtime-green?logo=supabase)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-blue?logo=tailwindcss)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)

## ✨ Features

- 🔐 **Google OAuth Authentication** - Secure sign-in with Google (no passwords)
- 📑 **Bookmark Management** - Add, view, and delete bookmarks with URL and title
- 🔒 **Private & Secure** - Your bookmarks are private with Row Level Security
- ⚡ **Real-time Sync** - Changes appear instantly across all open tabs and devices
- 🎨 **Modern UI** - Clean, responsive design with dark mode support
- 🚀 **Fast & Lightweight** - Optimized performance with Next.js App Router

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- A Supabase account
- Google Cloud Console project (for OAuth)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd smart-bookmark-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new project at [Supabase](https://app.supabase.com)
   - Run the SQL in `supabase-schema.sql` in your Supabase SQL Editor
   - Enable Google OAuth provider in Authentication settings

4. **Configure environment variables**
   ```bash
   # Update .env.local with your Supabase credentials
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

📖 **For detailed setup instructions, see [SETUP.md](SETUP.md)**

## 🏗️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Authentication**: Supabase Auth (Google OAuth)
- **Database**: Supabase PostgreSQL with Row Level Security
- **Real-time**: Supabase Realtime subscriptions
- **Styling**: Tailwind CSS v4
- **Language**: TypeScript
- **Deployment**: Vercel

## 📁 Project Structure

```
src/
├── app/
│   ├── auth/callback/     # OAuth callback handler
│   ├── bookmarks/         # Main bookmarks page
│   └── login/             # Login page
├── components/
│   ├── auth/              # Auth components
│   └── bookmarks/         # Bookmark components
├── lib/
│   ├── supabase/          # Supabase clients
│   └── types.ts           # TypeScript types
└── middleware.ts          # Auth middleware
```

## 🔒 Security

- **Row Level Security (RLS)**: Database-level access control
- **OAuth 2.0**: Secure authentication via Google
- **Server-side Auth**: Protected routes with middleware
- **No password storage**: Leverages Google's authentication

## 🚢 Deployment

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

Or use the Vercel CLI:
```bash
npm i -g vercel
vercel
```

Don't forget to:
1. Add environment variables in Vercel dashboard
2. Update OAuth redirect URLs in Google Cloud Console
3. Update Site URL in Supabase dashboard

## 🧪 Testing Real-time Sync

1. Open the app in two browser tabs
2. Sign in with your Google account
3. Add a bookmark in one tab
4. Watch it appear instantly in the other tab ✨

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 💬 Support

If you have any questions or need help, please open an issue.

---

Made with ❤️ using Next.js and Supabase
