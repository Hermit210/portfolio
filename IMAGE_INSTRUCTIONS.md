# Adding Your Profile Image

## Steps to add your image:

1. **Save your image**: Save the image you shared as `saloni-profile.jpg` in the `public` folder
2. **Image requirements**:
   - Format: JPG, PNG, or WebP
   - Recommended size: 400x400px or larger (square aspect ratio works best)
   - File size: Under 1MB for optimal loading

## Where your image appears:
- **Hero Section**: Circular profile image at the top
- **About Section**: Professional rectangular image alongside your description

## Current setup:
- The portfolio is already configured to use `/saloni-profile.jpg`
- The image will be automatically optimized by Next.js
- Responsive design ensures it looks great on all devices

## Alternative:
If you want to use a different filename, update these files:
- `components/Hero.tsx` (line with `src="/saloni-profile.jpg"`)
- `components/About.tsx` (line with `src="/saloni-profile.jpg"`)

Your portfolio now has a professional layout with your image integrated!