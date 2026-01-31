# Deployment Instructions

This guide will help you deploy your Campaign Tracker app to Vercel.

## Prerequisites

- A GitHub account
- A Vercel account (sign up at [vercel.com](https://vercel.com))
- An InstantDB App ID (from [instantdb.com/dash](https://instantdb.com/dash))

## Step 1: Set Up InstantDB

1. Go to [instantdb.com/dash](https://instantdb.com/dash)
2. Sign in or create an account
3. Create a new app or select an existing one
4. Copy your App ID - you'll need this for deployment

## Step 2: Push to GitHub

1. Initialize git repository (if not already done):
```bash
git init
git add .
git commit -m "Initial commit: Campaign Tracker app"
```

2. Create a new repository on GitHub

3. Push your code:
```bash
git remote add origin <your-github-repo-url>
git branch -M main
git push -u origin main
```

## Step 3: Deploy to Vercel

### Option 1: Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New..." → "Project"
3. Import your GitHub repository
4. Configure the project:
   - **Framework Preset**: Next.js (should be auto-detected)
   - **Root Directory**: `./` (default)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)

5. Add environment variable:
   - Click "Environment Variables"
   - Key: `NEXT_PUBLIC_INSTANT_APP_ID`
   - Value: Your InstantDB App ID (from Step 1)
   - Click "Add"

6. Click "Deploy"

### Option 2: Using Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. Follow the prompts:
   - Link to existing project or create new
   - Confirm settings

5. Add environment variable:
```bash
vercel env add NEXT_PUBLIC_INSTANT_APP_ID
```

Enter your InstantDB App ID when prompted.

6. Deploy to production:
```bash
vercel --prod
```

## Step 4: Verify Deployment

1. Vercel will provide a URL (e.g., `https://your-app.vercel.app`)
2. Visit the URL to verify the deployment
3. Test the authentication flow
4. Create a campaign to ensure everything works

## Automatic Deployments

Once set up, Vercel will automatically deploy:
- **Production deployments**: When you push to the `main` branch
- **Preview deployments**: When you push to other branches or create pull requests

## Environment Variables

Make sure your `.env.local` file is NOT committed to git (it's in `.gitignore` by default).

The only environment variable required is:
- `NEXT_PUBLIC_INSTANT_APP_ID`: Your InstantDB App ID

## Troubleshooting

### Build Fails
- Check that all dependencies are in `package.json`
- Verify the InstantDB App ID is correctly set
- Check build logs in Vercel dashboard

### Authentication Not Working
- Verify the `NEXT_PUBLIC_INSTANT_APP_ID` environment variable is set correctly
- Check that your InstantDB app is active
- Verify the domain is authorized in InstantDB settings

### Data Not Loading
- Check browser console for errors
- Verify InstantDB connection
- Check that the app ID environment variable starts with `NEXT_PUBLIC_`

## Custom Domain (Optional)

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions
5. Wait for DNS propagation (can take up to 48 hours)

## Post-Deployment

After successful deployment:
1. Update your README with the live URL
2. Test all features in production
3. Share the app with users
4. Monitor analytics in Vercel dashboard

Your Campaign Tracker is now live! 🎉
