# 🚀 Deployment Checklist

Use this checklist to ensure a smooth deployment to GitHub and Netlify.

## Pre-Deployment

- [ ] All code changes are complete and tested locally
- [ ] `.env.local` file exists with valid `GEMINI_API_KEY`
- [ ] Application runs successfully with `npm run dev`
- [ ] Build completes without errors: `npm run build`
- [ ] Preview build works: `npm run preview`

## GitHub Setup

- [ ] Create a new repository on GitHub
- [ ] Copy the repository URL
- [ ] Initialize git: `git init`
- [ ] Add files: `git add .`
- [ ] Commit: `git commit -m "Initial commit"`
- [ ] Set branch: `git branch -M main`
- [ ] Add remote: `git remote add origin <your-repo-url>`
- [ ] Push: `git push -u origin main`

## Netlify Deployment

- [ ] Sign in to [Netlify](https://app.netlify.com/)
- [ ] Click "Add new site" → "Import an existing project"
- [ ] Connect to GitHub and authorize
- [ ] Select your repository
- [ ] Verify build settings:
  - Build command: `npm run build`
  - Publish directory: `dist`
- [ ] Click "Deploy site"
- [ ] Wait for initial deployment to complete

## Environment Variables

- [ ] Go to Site settings → Environment variables
- [ ] Add `GEMINI_API_KEY` with your API key
- [ ] Save the variable
- [ ] Trigger a new deployment

## Post-Deployment Verification

- [ ] Visit your Netlify URL
- [ ] Test QR code generation
- [ ] Verify AI features work correctly
- [ ] Check responsive design on mobile
- [ ] Test all interactive features
- [ ] Check browser console for errors
- [ ] Verify all assets load correctly

## Optional Enhancements

- [ ] Set up custom domain
- [ ] Enable Netlify Analytics
- [ ] Configure deploy notifications
- [ ] Add status badge to README
- [ ] Set up branch deploys for staging

## Files Added for Deployment

✅ `netlify.toml` - Netlify configuration
✅ `public/_redirects` - SPA routing rules
✅ `README.md` - Updated with deployment instructions
✅ `.gitignore` - Already configured to exclude `.env.local`

## Quick Commands Reference

```bash
# Local development
npm install
npm run dev

# Build for production
npm run build
npm run preview

# Git commands
git add .
git commit -m "Your message"
git push

# Netlify CLI (optional)
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

## Troubleshooting

**Build fails?**
- Check Node version (should be 18+)
- Verify all dependencies are installed
- Review build logs in Netlify

**Blank page?**
- Ensure environment variables are set
- Redeploy after adding variables
- Check browser console for errors

**404 on routes?**
- Verify `_redirects` file is in `public/` folder
- Check `netlify.toml` redirect rules

## Support

- 📖 [Deployment Guide](file:///C:/Users/Dell/.gemini/antigravity/brain/467c42ac-f3a4-4975-b24a-18319cb0136c/deployment_guide.md)
- 📚 [Netlify Docs](https://docs.netlify.com/)
- 🔑 [Get Gemini API Key](https://aistudio.google.com/app/apikey)
