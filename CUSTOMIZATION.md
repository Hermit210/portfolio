# Portfolio Customization Guide

This guide will help you personalize your portfolio with your own information and content.

## 🎯 Quick Start Checklist

### 1. Personal Information
- [ ] Replace `[Your Full Name]` with your actual name
- [ ] Update email addresses throughout the site
- [ ] Add your phone number and location
- [ ] Update university/education information

### 2. Social Links
- [ ] GitHub profile URL
- [ ] LinkedIn profile URL
- [ ] Resume/CV link (Google Drive or direct download)
- [ ] Any other social media profiles

### 3. Content Sections
- [ ] About me description
- [ ] Skills and technologies
- [ ] Project descriptions and links
- [ ] Experience timeline
- [ ] Contact information

### 4. Visual Assets
- [ ] Profile photo (optional)
- [ ] Project screenshots
- [ ] Favicon and app icons
- [ ] Open Graph image for social sharing

## 📝 File-by-File Customization

### Core Layout Files

#### `app/layout.tsx`
```typescript
// Update these metadata fields:
title: 'Your Name - Full Stack & Blockchain Developer'
description: 'Your personal description...'
authors: [{ name: 'Your Name' }]
openGraph: {
  title: 'Your Name - Portfolio'
  url: 'https://yourdomain.com'
  // ... other fields
}
```

#### `components/Header.tsx`
```typescript
// Update the logo/name:
<motion.div className="text-2xl font-bold text-gradient">
  Your Name
</motion.div>
```

### Content Sections

#### `components/Hero.tsx`
```typescript
// Update hero content:
<h1>Your Full Name</h1>
<p>Your Title | Your Specialization</p>

// Update action buttons:
<a href="your-resume-link">Download Resume</a>

// Update social links:
const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/yourusername' },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/yourprofile' },
  { name: 'Email', href: 'mailto:your.email@example.com' }
]
```

#### `components/About.tsx`
```typescript
// Update the main description paragraphs:
<p>Your personal story and background...</p>
<p>Your goals and aspirations...</p>

// Update interests and goals arrays:
const interests = [
  "Your interests...",
  // ... more interests
]

const goals = [
  "Your goals...",
  // ... more goals
]
```

#### `components/Skills.tsx`
```typescript
// Update skill categories and items:
const skillCategories = [
  {
    title: "Languages",
    skills: ["Your", "Programming", "Languages"],
    // ... other properties
  },
  // ... more categories
]
```

#### `components/Experience.tsx`
```typescript
// Update experience entries:
const experiences = [
  {
    title: "Your Job Title",
    company: "Company Name",
    location: "Location",
    period: "Start - End Date",
    description: "What you did...",
    technologies: ["Tech", "Stack"],
    achievements: ["Your achievements..."]
  },
  // ... more experiences
]
```

#### `components/Projects.tsx`
```typescript
// Update project information:
const projects = [
  {
    title: "Your Project Name",
    description: "Project description...",
    image: "/your-project-image.jpg",
    technologies: ["Tech", "Stack"],
    liveDemo: "https://your-demo-link.com",
    github: "https://github.com/yourusername/project",
    category: "Project Category"
  },
  // ... more projects
]
```

#### `components/Contact.tsx`
```typescript
// Update contact information:
const contactInfo = [
  {
    label: "Email",
    value: "your.email@example.com",
    href: "mailto:your.email@example.com"
  },
  {
    label: "Phone",
    value: "+91 Your Phone Number",
    href: "tel:+91YourPhoneNumber"
  },
  {
    label: "Location",
    value: "Your City, Country"
  }
]
```

#### `components/Stats.tsx`
```typescript
// Update your statistics:
const stats = [
  {
    value: 15, // Your number
    suffix: '+',
    label: 'Projects Completed',
    description: 'Personal and academic projects'
  },
  // ... more stats
]
```

#### `components/Testimonials.tsx`
```typescript
// Replace with real testimonials:
const testimonials = [
  {
    name: "Person Name",
    role: "Their Role",
    company: "Their Company",
    content: "What they said about you...",
    rating: 5
  },
  // ... more testimonials
]
```

#### `components/Blog.tsx`
```typescript
// Update blog posts (or remove section if not needed):
const blogPosts = [
  {
    title: "Your Blog Post Title",
    excerpt: "Brief description...",
    date: "2024-01-15",
    readTime: "5 min read",
    tags: ["Tag1", "Tag2"],
    slug: "post-url-slug"
  },
  // ... more posts
]
```

### SEO and Metadata

#### `app/sitemap.ts`
```typescript
// Update your domain:
url: 'https://yourdomain.com'
```

#### `public/robots.txt`
```
User-agent: *
Allow: /

Sitemap: https://yourdomain.com/sitemap.xml
```

#### `app/manifest.ts`
```typescript
// Update app information:
name: 'Your Name - Portfolio'
short_name: 'Your Name'
description: 'Your description...'
```

## 🖼️ Adding Visual Assets

### Project Images
1. Add project screenshots to `/public` folder
2. Use descriptive names: `project-name.jpg`
3. Recommended size: 1200x800px
4. Optimize for web (use WebP format if possible)

### Icons and Favicons
1. `favicon.ico` - Website favicon (32x32px)
2. `icon-192x192.png` - PWA icon (192x192px)
3. `icon-512x512.png` - PWA icon (512x512px)
4. `og-image.jpg` - Social sharing image (1200x630px)

### Profile Photo (Optional)
1. Add to `/public` as `profile.jpg`
2. Update Hero component to include it
3. Recommended size: 400x400px, circular crop

## 🎨 Styling Customization

### Colors
Update `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#your-color',
        500: '#your-color',
        600: '#your-color',
        700: '#your-color',
      },
    },
  },
}
```

### Fonts
Update `app/layout.tsx`:
```typescript
import { YourFont } from 'next/font/google'

const yourFont = YourFont({ subsets: ['latin'] })
```

### Animations
Customize animations in `tailwind.config.js`:
```javascript
animation: {
  'your-animation': 'yourKeyframes 2s ease-in-out infinite',
},
keyframes: {
  yourKeyframes: {
    '0%': { transform: 'translateY(0px)' },
    '50%': { transform: 'translateY(-10px)' },
    '100%': { transform: 'translateY(0px)' },
  },
}
```

## 🔧 Advanced Customization

### Adding New Sections
1. Create component in `/components`
2. Import and add to `app/page.tsx`
3. Update navigation in `components/Header.tsx`

### Contact Form Integration
Replace the form handler in `components/Contact.tsx`:
```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  // Integrate with Formspree, Netlify Forms, or your backend
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  })
}
```

### Analytics Integration
Add to `app/layout.tsx`:
```typescript
import Script from 'next/script'

// Google Analytics
<Script
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
  strategy="afterInteractive"
/>
```

## ✅ Pre-Launch Checklist

- [ ] All placeholder text replaced
- [ ] Contact information updated
- [ ] Social links working
- [ ] Resume link accessible
- [ ] Project links functional
- [ ] Images optimized and added
- [ ] SEO metadata complete
- [ ] Mobile responsiveness tested
- [ ] Dark/light mode working
- [ ] Contact form tested
- [ ] Performance optimized
- [ ] Accessibility checked
- [ ] Cross-browser tested

## 🚀 Ready to Launch!

Once you've completed the customization:
1. Test everything locally: `npm run dev`
2. Build for production: `npm run build`
3. Deploy to your preferred platform
4. Set up custom domain (optional)
5. Submit to search engines
6. Share your new portfolio!

Need help? Check the main README.md or DEPLOYMENT.md for more detailed instructions.