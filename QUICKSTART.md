# Quick Start Guide

Get your Campaign Tracker up and running in 5 minutes!

## 1. Install Dependencies

```bash
npm install
```

## 2. Set Up InstantDB

1. Visit [instantdb.com/dash](https://instantdb.com/dash)
2. Create a free account
3. Create a new app
4. Copy your App ID

## 3. Configure Environment

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_INSTANT_APP_ID=your_app_id_here
```

Replace `your_app_id_here` with your actual InstantDB App ID.

## 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 5. Test the App

1. **Sign In**: Enter your email and click the magic link sent to your inbox
2. **Create Campaign**: Click "New Campaign" and fill in the details
3. **Add Posts**: Open a campaign and click "Add Post" to track Instagram posts
4. **View Analytics**: See real-time engagement metrics

## What's Next?

- Read the full [README.md](README.md) for detailed documentation
- Check [DEPLOYMENT.md](DEPLOYMENT.md) for deployment instructions
- Start tracking your campaigns!

## Need Help?

- Make sure your `.env.local` file is configured correctly
- Check that your InstantDB app is active
- Verify Node.js version 18+ is installed

## Project Structure

```
/app              → Next.js pages (landing, dashboard, campaign detail)
/components       → React components (auth, campaigns, posts, UI)
/lib              → Utilities (InstantDB, analytics, helpers)
/types            → TypeScript type definitions
```

Happy tracking! 🎵📊
