# GitHub Pages Deployment Guide

This guide will help you deploy your Compliance Automation SaaS to GitHub Pages.

## Prerequisites

- GitHub account
- Git installed locally
- Repository created on GitHub

## Quick Deployment (3 Steps)

### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click "New repository"
3. Name it: `scrut-clone`
4. Make it public (required for free GitHub Pages)
5. **Do NOT** initialize with README (we already have files)
6. Click "Create repository"

### Step 2: Push to GitHub

```bash
# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Compliance Automation SaaS"

# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/scrut-clone.git

# Push to GitHub
git push -u origin main
```

If you get an error about branch name, use:
```bash
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages

#### Option A: Automatic Deployment with GitHub Actions (Recommended)

1. Go to your repository on GitHub
2. Click "Settings" tab
3. Click "Pages" in the left sidebar
4. Under "Build and deployment":
   - Source: Select "GitHub Actions"
5. That's it! The workflow will automatically deploy on every push

#### Option B: Manual Deployment with gh-pages

```bash
npm run deploy
```

Then:
1. Go to repository Settings → Pages
2. Under "Build and deployment":
   - Source: Select "Deploy from a branch"
   - Branch: Select "gh-pages" and "/ (root)"
3. Click "Save"

## Your Live URL

After deployment (takes 1-5 minutes):

```
https://YOUR_USERNAME.github.io/scrut-clone/
```

Replace `YOUR_USERNAME` with your GitHub username.

## Deployment Methods Comparison

### Method 1: GitHub Actions (Automatic)
✅ Deploys automatically on every push to main
✅ No manual commands needed
✅ Shows deployment status in Actions tab
✅ Can be triggered manually
✅ **Recommended for continuous deployment**

Setup:
- Already configured in `.github/workflows/deploy.yml`
- Just push to main branch
- Enable GitHub Pages with "GitHub Actions" source

### Method 2: gh-pages Package (Manual)
✅ Simple one-command deployment
✅ Deploy only when you want
✅ Good for controlled releases

Setup:
- Run `npm run deploy` when ready
- Select "gh-pages" branch in Settings

## Updating Your Site

### With GitHub Actions:
```bash
# Make your changes, then:
git add .
git commit -m "Update: description of changes"
git push
```

Site updates automatically in 1-5 minutes.

### With gh-pages:
```bash
# Make your changes, then:
npm run deploy
```

## Troubleshooting

### 404 Error After Deployment

**Problem**: Site shows 404 error

**Solutions**:
1. Check GitHub Pages settings - ensure correct source is selected
2. Wait 5 minutes - initial deployment takes time
3. Check Actions tab for build errors (if using GitHub Actions)
4. Verify base path in `vite.config.ts` matches repository name

### Build Fails in GitHub Actions

**Problem**: Action fails during build

**Solutions**:
1. Check Actions tab for error logs
2. Ensure all dependencies are in package.json
3. Test build locally: `npm run build`
4. Check Node.js version compatibility

### Changes Not Showing

**Problem**: Pushed changes but site hasn't updated

**Solutions**:
1. Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)
2. Clear browser cache
3. Wait 5 minutes for CDN to update
4. Check Actions/deployment status on GitHub

### Permission Errors

**Problem**: Deploy fails with permission errors

**Solutions**:
1. Check repository Settings → Actions → General
2. Ensure "Read and write permissions" is enabled
3. For GitHub Actions: Permissions already set in workflow file

## Custom Domain (Optional)

### Add Custom Domain

1. Go to Settings → Pages
2. Add your custom domain
3. Add DNS records at your domain provider:
   ```
   Type: CNAME
   Name: www (or subdomain)
   Value: YOUR_USERNAME.github.io
   ```
4. Update `vite.config.ts`:
   ```typescript
   export default defineConfig({
     plugins: [react()],
     base: '/', // Change from '/scrut-clone/' to '/'
   })
   ```
5. Rebuild and redeploy

## Monitoring Deployments

### GitHub Actions

1. Go to "Actions" tab in your repository
2. See deployment history and status
3. Click on any workflow run to see logs
4. Manually trigger deployment with "Run workflow" button

### Deployment Status

Check deployment status:
- **Actions tab**: Build and deployment logs
- **Environments**: Shows active deployments
- **Settings → Pages**: Shows live URL and status

## Environment Variables

Since this is a public site, the Mixpanel token is already in the code (client-side tokens are meant to be public). If you need to change it:

1. Update `src/services/mixpanel.ts`
2. Rebuild and deploy

For sensitive data in future:
- Use environment variables on your backend
- Never commit sensitive API keys to client-side code

## Performance Tips

### Enable Caching

GitHub Pages automatically caches assets. Your Vite build includes:
- Hashed filenames for cache busting
- Optimized bundles
- Gzipped content

### Monitor Performance

Use tools to monitor your deployed site:
- Google Lighthouse
- PageSpeed Insights
- Web Vitals

## Rollback

### Revert to Previous Version

With GitHub Actions:
```bash
git revert HEAD
git push
```

With gh-pages:
```bash
git checkout <previous-commit-hash>
npm run deploy
```

## Multiple Environments

### Setup Staging Environment

1. Create a `develop` branch
2. Update workflow to deploy `develop` to a staging subdomain
3. Keep `main` for production

## Next Steps

After successful deployment:

1. ✅ Test all features on live site
2. ✅ Check Mixpanel analytics are tracking
3. ✅ Test on mobile devices
4. ✅ Share URL with team
5. ✅ Set up custom domain (optional)
6. ✅ Monitor analytics in Mixpanel

## Support

- **GitHub Pages Docs**: https://docs.github.com/pages
- **GitHub Actions Docs**: https://docs.github.com/actions
- **Vite Deployment**: https://vitejs.dev/guide/static-deploy.html

## Security Note

Your Mixpanel token (`f8ed57c7f00b547818453eff3077624f`) is visible in the source code. This is normal and safe for client-side analytics tokens - they're designed to be public. Mixpanel uses your project settings to control access, not the token itself.

## Production Checklist

Before going live:

- [ ] Test all modules locally
- [ ] Verify Mixpanel tracking works
- [ ] Check mobile responsiveness
- [ ] Test all navigation links
- [ ] Verify email access flow
- [ ] Test on different browsers
- [ ] Check console for errors
- [ ] Verify all images/assets load
- [ ] Test logout functionality
- [ ] Review privacy implications

## Deployment Complete! 🚀

Your compliance automation platform is now live on GitHub Pages!
