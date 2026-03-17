# Deployment Guide for Sawyer's Pokédex

This guide covers deploying your Pokédex app to Vercel.

## Option 1: Deploy via Vercel Dashboard (Easiest)

1. **Initialize Git** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Sawyer's Pokédex"
   ```

2. **Push to GitHub**:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/sawyers-pokedex.git
   git push -u origin main
   ```

3. **Visit Vercel**: Go to [vercel.com](https://vercel.com)

4. **Create Account** (if needed): Sign up or login with GitHub

5. **Import Project**:
   - Click "Add New..." → "Project"
   - Select your repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"

6. **Custom Domain** (Optional):
   - Go to project settings
   - Add your custom domain
   - Follow DNS configuration instructions

## Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **Follow the prompts** to configure your project

## Option 3: Deploy to Other Platforms

### Netlify
```bash
npm run build
# Then drag-and-drop the dist folder to netlify.com
```

### GitHub Pages
```bash
npm run build
git add dist
git commit -m "Build"
git push
```

## Environment Variables

If you need to change the Firebase configuration:

1. Create a `.env.local` file in the project root
2. Add your environment variables:
   ```
   VITE_FIREBASE_API_KEY=your_key_here
   VITE_FIREBASE_AUTH_DOMAIN=your_domain_here
   ```

3. Update `src/App.jsx` to use these variables instead of hardcoded values

## Production Build Checklist

Before deploying:

- [ ] All dependencies listed in package.json
- [ ] No hardcoded API keys or secrets
- [ ] Build succeeds: `npm run build`
- [ ] No console errors in build output
- [ ] Static assets in public/ folder
- [ ] index.html references correct favicon path

## Troubleshooting

### Build Fails
```bash
npm install  # Reinstall dependencies
npm run build  # Test build locally
```

### Firebase Errors
- Verify API key is correct in App.jsx
- Check Firebase project settings
- Ensure database rules allow read/write

### Styling Issues
- Verify tailwind.config.js content paths
- Check postcss.config.js is present
- Rebuild: `npm run build`

### Vercel Deployment Fails
- Check `vercel.json` configuration
- Review build logs in Vercel dashboard
- Ensure no private files are in public/

## After Deployment

1. Test all features in production
2. Check responsive design on mobile
3. Verify Firebase connectivity
4. Monitor build logs for errors
5. Set up analytics if desired

## Useful Vercel Commands

```bash
# View deployment info
vercel info

# View logs
vercel logs

# Redeploy
vercel --prod

# List deployments
vercel list
```

## Getting Help

- [Vercel Docs](https://vercel.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind Docs](https://tailwindcss.com/docs)
- [Firebase Docs](https://firebase.google.com/docs)

Enjoy your deployed Pokédex!
