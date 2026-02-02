# Deployment Guide

This guide covers different deployment options for your portfolio website.

## 🚀 Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

### Steps:
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Sign up/login with GitHub
4. Click "New Project"
5. Import your repository
6. Configure project settings (usually auto-detected)
7. Click "Deploy"

### Custom Domain:
1. Go to your project dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Update DNS records as instructed

## 📄 GitHub Pages

Deploy as a static site using GitHub Pages.

### Steps:
1. Ensure `next.config.js` has `output: 'export'` (already configured)
2. Build the project:
   ```bash
   npm run build
   ```
3. Push the `out` folder to `gh-pages` branch
4. Enable GitHub Pages in repository settings

### Automated Deployment:
Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Build
      run: npm run build
      
    - name: Deploy
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./out
```

## 🌐 Netlify

Deploy to Netlify for easy continuous deployment.

### Steps:
1. Go to [netlify.com](https://netlify.com)
2. Sign up/login with GitHub
3. Click "New site from Git"
4. Choose your repository
5. Set build command: `npm run build`
6. Set publish directory: `out`
7. Click "Deploy site"

### Environment Variables:
If you add any environment variables, configure them in:
- Vercel: Project Settings → Environment Variables
- Netlify: Site Settings → Environment Variables
- GitHub Pages: Repository Settings → Secrets

## 🔧 Custom Server

For deployment on your own server:

### Build for production:
```bash
npm run build
```

### Serve static files:
The `out` folder contains all static files. Serve them with any web server:

```bash
# Using Python
python -m http.server 3000 -d out

# Using Node.js serve
npx serve out

# Using nginx (copy out folder to web root)
sudo cp -r out/* /var/www/html/
```

## 📊 Performance Optimization

### Before Deployment:
1. Optimize images (use WebP format)
2. Minimize bundle size
3. Enable compression
4. Set up proper caching headers

### After Deployment:
1. Test with Google PageSpeed Insights
2. Check Core Web Vitals
3. Verify mobile responsiveness
4. Test across different browsers

## 🔍 SEO Setup

### Update these files with your information:
- `app/layout.tsx` - Meta tags and titles
- `app/sitemap.ts` - Your domain URL
- `public/robots.txt` - Your domain URL
- `app/manifest.ts` - App information

### Add these files to public folder:
- `favicon.ico` - Website icon
- `og-image.jpg` - Social media preview image (1200x630px)
- `icon-192x192.png` - PWA icon
- `icon-512x512.png` - PWA icon

## 🚨 Pre-Deployment Checklist

- [ ] Replace all placeholder content with your information
- [ ] Update social media links
- [ ] Add your resume link
- [ ] Test contact form functionality
- [ ] Optimize and add project images
- [ ] Update meta tags and SEO information
- [ ] Test responsive design on all devices
- [ ] Check accessibility compliance
- [ ] Verify all links work correctly
- [ ] Test dark/light mode functionality

## 📈 Analytics (Optional)

### Google Analytics:
Add to `app/layout.tsx`:

```tsx
import Script from 'next/script'

// Add in the <head> section
<Script
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
  `}
</Script>
```

## 🔒 Security Headers

For production, consider adding security headers:

```javascript
// next.config.js
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}
```

## 📞 Support

If you encounter any issues during deployment:
1. Check the deployment logs
2. Verify all dependencies are installed
3. Ensure environment variables are set correctly
4. Test the build locally first

Happy deploying! 🎉