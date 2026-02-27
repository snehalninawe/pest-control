# Quick Start Guide - PestPro Website

## Installation & Setup

### Prerequisites
- Node.js 16+ installed
- npm or pnpm package manager

### Steps

1. **Install Dependencies**
```bash
npm install
# or
pnpm install
```

2. **Run Development Server**
```bash
npm run dev
# or
pnpm dev
```

3. **Open in Browser**
```
http://localhost:3000
```

## Project Navigation

### Main Pages
- **Home** (`/`) - Hero section with services overview
- **Services** (`/services`) - Detailed service grid
- **AI Tools** (`/ai-tools`) - AI-powered features hub
- **About** (`/about`) - Company information
- **Booking** (`/booking`) - Service appointment form
- **Contact** (`/contact`) - Contact form and info

### Key Files to Review

**Design System**
- `app/globals.css` - Theme colors and animations
- `components/Button.jsx` - Button component variants

**Core Components**
- `components/Navbar.jsx` - Navigation with mobile menu
- `components/Footer.jsx` - Footer with links
- `components/sections/Hero.jsx` - Homepage hero

**AI Features**
- `components/ai/ImageUploader.jsx` - Pest identifier
- `components/ai/AIChat.jsx` - Chat assistant
- `components/ai/RecommendationTool.jsx` - Recommendation engine

## Feature Overview

### 🎨 Design Features
- Premium dark theme (emerald + cyan accents)
- Smooth animations and transitions
- Glassmorphism effects
- Responsive grid layouts
- Gradient text and buttons

### 🤖 AI Features
- **Pest Identifier**: Upload image → Get pest analysis
- **Chat Assistant**: Ask questions → Get answers
- **Recommendations**: Select options → Get treatment plan

### 📱 Responsive Design
- Mobile-first approach
- Tailwind CSS breakpoints
- Touch-friendly interface
- Optimized for all screen sizes

## Customization Guide

### Change Brand Name
1. Update `components/Navbar.jsx` - Logo section
2. Update `components/Footer.jsx` - Brand section
3. Update `app/layout.jsx` - Metadata title

### Change Colors
1. Edit `app/globals.css` - CSS variables in `:root` selector
2. Update Tailwind classes using new color names
3. Example: Change `emerald-500` to `green-500`

### Add New Service
1. Update service data in `components/sections/Services.jsx`
2. Add new `ServiceCard` to the grid
3. Update services page if needed

### Modify AI Responses
1. **Chat**: Edit `botResponses` object in `components/ai/AIChat.jsx`
2. **Identifier**: Update `pestDatabase` in `components/ai/ImageUploader.jsx`
3. **Recommendations**: Edit `recommendations` object in `components/ai/RecommendationTool.jsx`

## Deployment

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Other Platforms
- **Netlify**: Connect GitHub repo → Auto-deploy
- **AWS**: Build and deploy to S3 + CloudFront
- **DigitalOcean**: Use App Platform
- **Self-hosted**: Build with `npm run build`, serve with Node.js

## Build for Production
```bash
npm run build
npm start
```

## Performance Tips

### Optimization Done
- ✅ Optimized animations
- ✅ Responsive images
- ✅ Lazy-loaded components
- ✅ CSS variables for theming
- ✅ Semantic HTML

### Further Improvements
- Add image optimization with Next.js Image component
- Implement code splitting for routes
- Add service worker for PWA
- Optimize font loading
- Add analytics tracking

## Debugging

### Common Issues

**Images not showing**
- Check image paths start with `/`
- Verify images are in `public/` folder
- Clear browser cache

**Styles not applying**
- Restart dev server
- Check Tailwind class names are correct
- Verify class names match generated CSS

**Forms not submitting**
- Check form validation in component
- Verify input names match expected format
- Check browser console for errors

**AI features not responding**
- Check mock data is properly formatted
- Verify component state updates
- Check setTimeout delays if testing responsiveness

### View Console Logs
1. Open browser DevTools (F12)
2. Go to Console tab
3. Look for any red error messages

## Component Structure

```
src/
├── components/
│   ├── Navbar.jsx          (Navigation)
│   ├── Footer.jsx          (Footer)
│   ├── Button.jsx          (Reusable button)
│   ├── FormInput.jsx       (Form field)
│   ├── ServiceCard.jsx     (Service display)
│   ├── ai/
│   │   ├── AIChat.jsx      (Chat)
│   │   ├── ImageUploader.jsx
│   │   └── RecommendationTool.jsx
│   └── sections/           (Homepage sections)
├── app/
│   ├── page.jsx            (Home page)
│   ├── layout.jsx          (Root layout)
│   ├── globals.css         (Global styles)
│   └── [page]/             (Other pages)
└── public/                 (Static assets)
```

## Best Practices

### Code Style
- Use consistent naming (camelCase for variables)
- Keep components small and focused
- Use descriptive variable names
- Add comments for complex logic

### Performance
- Minimize re-renders with proper state management
- Lazy load heavy components
- Optimize images for web
- Use production builds for deployment

### Accessibility
- Use semantic HTML tags
- Add alt text for images
- Ensure color contrast
- Support keyboard navigation

### Security
- Validate all form inputs
- Sanitize user-generated content
- Use environment variables for secrets
- Keep dependencies updated

## Resources

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev)

### Learning
- React Hooks: https://react.dev/reference/react
- Next.js App Router: https://nextjs.org/docs/app
- Tailwind CSS: https://tailwindcss.com/docs/installation

## Support

### Getting Help
- Check documentation files in project
- Review component code for examples
- Check browser console for errors
- Review git history for past changes

## Next Steps

1. ✅ Run the project locally
2. ✅ Explore each page and feature
3. ✅ Review component structure
4. ✅ Test AI features
5. ✅ Customize for your needs
6. ✅ Deploy to production

---

**Happy coding! 🚀**
