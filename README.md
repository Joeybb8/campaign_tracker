# Campaign Tracker

A modern web application for tracking and analyzing music campaign performance across social media platforms.

## Features

- **Campaign Management**: Create and manage multiple campaigns with start/end dates and descriptions
- **Post Tracking**: Add Instagram posts to campaigns with manual metric entry (views, likes, comments, shares)
- **Analytics Dashboard**: View comprehensive analytics including:
  - Total Views
  - Average Engagement Rate
  - Total Engagement Rate
  - Post Count
- **Real-time Updates**: Automatic data synchronization with InstantDB
- **Authentication**: Secure email-based authentication with magic links

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Database & Auth**: InstantDB
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- An InstantDB account (sign up at [instantdb.com](https://instantdb.com))

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd campaign_tracker
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_INSTANT_APP_ID=your_instant_app_id_here
```

To get your InstantDB App ID:
- Go to [instantdb.com/dash](https://instantdb.com/dash)
- Create a new app or select an existing one
- Copy your App ID

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## InstantDB Schema

The app uses the following schema in InstantDB:

### Campaigns
```typescript
{
  id: string;
  name: string;
  description?: string;
  startDate: number; // Unix timestamp
  endDate?: number; // Unix timestamp
  createdAt: number;
  userId: string;
}
```

### Posts
```typescript
{
  id: string;
  campaignId: string;
  url: string;
  platform: "instagram";
  views: number;
  likes: number;
  comments: number;
  shares: number;
  postDate: number; // Unix timestamp
  createdAt: number;
}
```

## Usage

1. **Sign In**: Enter your email to receive a magic link
2. **Create Campaign**: Click "New Campaign" to create your first campaign
3. **Add Posts**: Open a campaign and click "Add Post" to track Instagram posts
4. **View Analytics**: See real-time analytics on the campaign detail page

## Engagement Rate Calculation

- **Post Engagement Rate**: `(likes + comments + shares) / views × 100`
- **Average Engagement Rate**: Mean of all individual post engagement rates
- **Total Engagement Rate**: `(total likes + total comments + total shares) / total views × 100`

## Project Structure

```
campaign_tracker/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # Landing/Auth page
│   └── dashboard/
│       ├── layout.tsx            # Dashboard layout with nav
│       ├── page.tsx              # Campaigns list
│       └── campaigns/[id]/
│           └── page.tsx          # Campaign detail page
├── components/
│   ├── auth/                     # Authentication components
│   ├── campaigns/                # Campaign components
│   ├── posts/                    # Post components
│   └── ui/                       # Reusable UI components
├── lib/
│   ├── instantdb.ts              # InstantDB configuration
│   ├── analytics.ts              # Analytics calculations
│   └── utils.ts                  # Utility functions
└── types/
    └── index.ts                  # TypeScript type definitions
```

## Deployment to Vercel

1. Push your code to a GitHub repository

2. Go to [vercel.com](https://vercel.com) and sign in

3. Click "New Project" and import your GitHub repository

4. Add environment variable:
   - Key: `NEXT_PUBLIC_INSTANT_APP_ID`
   - Value: Your InstantDB App ID

5. Click "Deploy"

Your app will be live at `https://your-project.vercel.app`

## Future Enhancements

- Multi-platform support (TikTok, YouTube, Twitter)
- API integrations for automatic metric fetching
- Export analytics to PDF/CSV
- Campaign comparison views
- Custom date range filtering
- Dark mode toggle

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.
