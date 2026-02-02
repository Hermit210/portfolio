#!/usr/bin/env node

const fs = require('fs')
const path = require('path')

console.log('🚀 Setting up your professional portfolio...\n')

// Configuration object for easy customization
const config = {
  name: '[Your Full Name]',
  email: 'your.email@example.com',
  phone: '+91 [Your Phone Number]',
  location: 'Gujarat, India',
  university: 'Veer Narmad South Gujarat University',
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourprofile',
  resume: 'https://drive.google.com/your-resume-link',
  domain: 'https://yourportfolio.com'
}

// Files to update with personal information
const filesToUpdate = [
  'app/layout.tsx',
  'components/Hero.tsx',
  'components/Header.tsx',
  'components/About.tsx',
  'components/Contact.tsx',
  'components/Footer.tsx',
  'app/sitemap.ts',
  'public/robots.txt',
  'app/manifest.ts',
  'README.md'
]

function updatePlaceholders() {
  console.log('📝 Ready to customize your portfolio!\n')
  
  console.log('To personalize your portfolio, please update the following:')
  console.log('1. Replace [Your Full Name] with your actual name')
  console.log('2. Update email addresses and contact information')
  console.log('3. Add your social media links (GitHub, LinkedIn)')
  console.log('4. Update your resume link')
  console.log('5. Add your domain URL for SEO')
  console.log('6. Replace placeholder project images in /public folder')
  console.log('7. Update project descriptions and links\n')
  
  console.log('Files that need customization:')
  filesToUpdate.forEach(file => {
    if (fs.existsSync(file)) {
      console.log(`✓ ${file}`)
    } else {
      console.log(`✗ ${file} (not found)`)
    }
  })
}

function checkDependencies() {
  console.log('\n📦 Checking dependencies...')
  
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'))
  const requiredDeps = [
    'next',
    'react',
    'react-dom',
    'framer-motion',
    'lucide-react',
    'next-themes',
    'clsx',
    'tailwind-merge'
  ]
  
  const missing = requiredDeps.filter(dep => !packageJson.dependencies[dep])
  
  if (missing.length > 0) {
    console.log('❌ Missing dependencies:', missing.join(', '))
    console.log('Run: npm install')
  } else {
    console.log('✅ All dependencies are present')
  }
}

function createDirectories() {
  console.log('\n📁 Creating necessary directories...')
  
  const dirs = ['public', 'components', 'app', 'lib', 'hooks']
  
  dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true })
      console.log(`✓ Created ${dir}/`)
    } else {
      console.log(`✓ ${dir}/ exists`)
    }
  })
}

function showNextSteps() {
  console.log('\n🎯 Next Steps:')
  console.log('1. Install dependencies: npm install')
  console.log('2. Start development server: npm run dev')
  console.log('3. Open http://localhost:3000 in your browser')
  console.log('4. Customize the content with your information')
  console.log('5. Add your project images to /public folder')
  console.log('6. Test responsive design on different devices')
  console.log('7. Build for production: npm run build')
  console.log('8. Deploy to Vercel, GitHub Pages, or your preferred platform\n')
  
  console.log('📚 Documentation:')
  console.log('- README.md - Project overview and customization guide')
  console.log('- DEPLOYMENT.md - Detailed deployment instructions')
  console.log('- components/ - All React components')
  console.log('- app/ - Next.js app directory with pages and layouts\n')
  
  console.log('🎨 Design Features:')
  console.log('✓ Responsive design (mobile, tablet, desktop)')
  console.log('✓ Dark/light mode toggle')
  console.log('✓ Smooth animations and transitions')
  console.log('✓ SEO optimized with meta tags')
  console.log('✓ Accessibility compliant')
  console.log('✓ Performance optimized')
  console.log('✓ PWA ready')
  console.log('✓ Contact form included')
  console.log('✓ Blog section ready')
  console.log('✓ Project showcase')
  console.log('✓ Skills and experience timeline')
  console.log('✓ Testimonials section')
  console.log('✓ Animated statistics')
  console.log('✓ Technology stack showcase\n')
  
  console.log('🚀 Your professional portfolio is ready!')
  console.log('Happy coding! 🎉')
}

// Run setup
createDirectories()
checkDependencies()
updatePlaceholders()
showNextSteps()