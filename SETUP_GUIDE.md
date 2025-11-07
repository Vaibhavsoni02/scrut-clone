# Quick Setup Guide

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager
- A Mixpanel account (free tier available)

## Step-by-Step Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Mixpanel

#### Get Your Mixpanel Token

1. Go to [Mixpanel](https://mixpanel.com) and sign up for a free account
2. Create a new project
3. Navigate to Project Settings
4. Copy your Project Token

#### Add Token to Application

Open `src/services/mixpanel.ts` and replace the token:

```typescript
const MIXPANEL_TOKEN = 'YOUR_ACTUAL_MIXPANEL_TOKEN';
```

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 4. Test the Application

1. Open your browser to `http://localhost:5173`
2. Enter any email address (e.g., `test@example.com`)
3. Click "Access Platform"
4. Explore the different modules:
   - Dashboard
   - Framework Management
   - Trust Vault
   - Cloud Test
   - Risk & Vulnerability

### 5. Verify Mixpanel Tracking

1. Log in to your Mixpanel account
2. Go to your project dashboard
3. Navigate to "Events" or "Live View"
4. You should see events coming in as you navigate the app:
   - `User Access Granted`
   - `Page View`
   - `Page Time Spent`
   - `Module Accessed`

## Features to Test

### Email Access
- No password required
- Email is stored in browser localStorage
- Persists across sessions
- Can logout to clear email

### Module Navigation
- Use sidebar to switch between modules
- Click module cards on dashboard
- Each page view is tracked

### Time Tracking
- Time spent on each page is automatically tracked
- Tracked when you navigate away from a page
- View in Mixpanel under "Page Time Spent" event

### User Identification
- All events are linked to your email
- Check Mixpanel "Users" section to see your profile
- Events are grouped by user

## Customization

### Adding Your Own Data

Edit the mock data in each module file:
- `src/pages/Dashboard.tsx` - Dashboard stats and activities
- `src/pages/Framework.tsx` - Frameworks and controls
- `src/pages/TrustVault.tsx` - Documents and shares
- `src/pages/CloudTest.tsx` - Cloud providers and tests
- `src/pages/RiskVulnerability.tsx` - Risks and vulnerabilities

### Styling

All styles are in the `src/styles/` directory:
- `App.css` - Global styles
- `EmailAccess.css` - Landing page styles
- `Layout.css` - Sidebar and layout styles
- `Dashboard.css` - Dashboard specific styles
- `Module.css` - Shared module page styles

### Adding New Modules

1. Create a new component in `src/pages/`
2. Add route in `src/App.tsx`
3. Add navigation item in `src/components/Layout.tsx`
4. Track events with `mixpanelService.trackEvent()`

## Mixpanel Events Reference

### User Access Granted
Triggered when user enters email
```typescript
{
  email: string,
  timestamp: string
}
```

### Page View
Triggered on every page navigation
```typescript
{
  page: string,
  timestamp: string
}
```

### Page Time Spent
Triggered when leaving a page
```typescript
{
  page: string,
  duration_seconds: number,
  duration_minutes: number,
  timestamp: string
}
```

### Module Accessed
Triggered when clicking module from dashboard
```typescript
{
  module: string,
  timestamp: string
}
```

### Custom Events
You can add custom events using:
```typescript
mixpanelService.trackEvent('Event Name', {
  property1: 'value1',
  property2: 'value2'
});
```

## Building for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

## Deployment

The application is a static site and can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

### Example: Vercel Deployment

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts
4. Your app will be live!

## Troubleshooting

### Mixpanel events not showing up
- Check that you've replaced the token in `src/services/mixpanel.ts`
- Check browser console for errors
- Verify Mixpanel project is active
- Check that debug mode is enabled (set `debug: true` in mixpanel init)

### Email not persisting
- Check browser localStorage (DevTools → Application → Local Storage)
- Ensure you're not in incognito/private mode
- Clear cache and try again

### Build errors
- Delete `node_modules` and run `npm install` again
- Ensure Node.js version is 16 or higher
- Check for TypeScript errors: `npm run lint`

## Support

For issues or questions:
1. Check the main README.md
2. Review the code comments
3. Check Mixpanel documentation
4. Open an issue on the repository

## Next Steps

1. Replace mock data with real data sources
2. Add backend API integration
3. Implement real authentication
4. Add more Mixpanel custom events
5. Create additional modules
6. Add user role management
7. Implement real compliance workflows

Enjoy building your compliance automation platform!
