# Development Guide - PestPro Website

This guide provides additional information for developers and recruiters interested in understanding and extending this project.

## 📚 Architecture Overview

### Component Hierarchy

```
App (layout.jsx)
├── Navbar
├── Main Content
│   ├── Hero Section
│   ├── Services Section
│   ├── Why Choose Us Section
│   ├── How It Works Section
│   ├── Stats Section
│   ├── Testimonials Section
│   ├── FAQ Section
│   └── CTA Section
├── Footer
├── ScrollToTop
└── WhatsAppButton
```

### State Management

The project uses React Hooks for state management:
- `useState`: Form data, UI toggles, carousel position
- `useEffect`: Scroll listeners, animations, data fetching simulation
- `useRef`: Form inputs with forwardRef

No external state management library is used, keeping the project lightweight and maintainable.

## 🎯 Key Code Patterns

### 1. Form Handling Pattern

```jsx
// Validation function
const validateForm = () => {
  const newErrors = {}
  if (!formData.name.trim()) newErrors.name = 'Name is required'
  setErrors(newErrors)
  return Object.keys(newErrors).length === 0
}

// Handle change with error clearing
const handleChange = (e) => {
  const { name, value } = e.target
  setFormData(prev => ({ ...prev, [name]: value }))
  if (errors[name]) {
    setErrors(prev => ({ ...prev, [name]: '' }))
  }
}

// Submit handler
const handleSubmit = (e) => {
  e.preventDefault()
  if (validateForm()) {
    // Process form
  }
}
```

### 2. Responsive Image Placeholder

All image placeholders use gradient backgrounds:
```jsx
<div className="bg-gradient-to-br from-green-100 to-blue-100 rounded-xl h-96 flex items-center justify-center">
  <p>Image Placeholder</p>
</div>
```

To add real images, replace with:
```jsx
<img src="/path/to/image.jpg" alt="Description" className="w-full h-96 object-cover rounded-xl" />
```

### 3. Animation Implementation

Custom animations are defined in `globals.css`:
```css
@keyframes slideInDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-slide-in-down {
  animation: slideInDown 0.6s ease-out;
}
```

Used in components:
```jsx
<div className="animate-slide-in-down">Content</div>
```

### 4. Conditional Rendering Pattern

```jsx
// Show/hide based on scroll position
const [isScrolled, setIsScrolled] = useState(false)

useEffect(() => {
  const handleScroll = () => setIsScrolled(window.scrollY > 10)
  window.addEventListener('scroll', handleScroll)
  return () => window.removeEventListener('scroll', handleScroll)
}, [])

// Use in JSX
<nav className={isScrolled ? 'bg-white shadow' : 'bg-transparent'}>
```

## 🛠️ Extending the Project

### Add a New Page

1. **Create the page file** in `/app/new-page/page.jsx`
2. **Add navigation link** in `Navbar.jsx`
3. **Add footer link** in `Footer.jsx`
4. **Use the layout pattern**:

```jsx
'use client'

import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function NewPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24">
        {/* Your content */}
      </main>
      <Footer />
    </>
  )
}
```

### Add a New Component

1. **Create in `/components/NewComponent.jsx`**
2. **Use CSS modules or Tailwind for styling**
3. **Accept props for customization**
4. **Export as default**

```jsx
'use client'

export default function NewComponent({ title, description }) {
  return (
    <div className="p-6 bg-white rounded-lg">
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  )
}
```

### Connect to a Real Backend

Currently, forms log to console and show success messages. To connect to a backend:

```jsx
const handleSubmit = async (e) => {
  e.preventDefault()
  if (validateForm()) {
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      
      if (response.ok) {
        setSubmitted(true)
        // Reset form
      }
    } catch (error) {
      console.error('Submission failed:', error)
      setErrors({ submit: 'Failed to submit form' })
    }
  }
}
```

### Add Real Images

Replace image placeholders with actual images:

1. **Place images in `/public/images/`**
2. **Update component**:

```jsx
// Before
<div className="bg-gradient-to-br from-green-100 to-blue-100">
  <p>Image</p>
</div>

// After
<img 
  src="/images/hero-bg.jpg" 
  alt="Pest control service"
  className="w-full h-96 object-cover rounded-xl"
/>
```

## 🎨 Tailwind CSS Customization

### Add New Colors to Theme

Edit `tailwind.config.ts`:
```js
module.exports = {
  theme: {
    extend: {
      colors: {
        'brand-green': '#22c55e',
        'brand-blue': '#2563eb',
      },
    },
  },
}
```

### Add Custom Spacing

```js
extend: {
  spacing: {
    'container-sm': '40rem',
    'container-lg': '80rem',
  },
}
```

## 🧪 Testing Patterns

### Form Validation Testing

Manually test each form:
1. Submit with empty fields - should show errors
2. Enter invalid email - should show error
3. Enter valid data - should submit successfully

### Responsive Testing

Test on different screen sizes:
- Mobile: 375px (iPhone SE)
- Tablet: 768px (iPad)
- Desktop: 1024px and above

Use browser DevTools:
1. Open DevTools (F12)
2. Click device toggle (Ctrl+Shift+M)
3. Select different devices

### Performance Testing

Use Lighthouse in Chrome DevTools:
1. Open DevTools
2. Go to Lighthouse tab
3. Run audit
4. Check Performance, Accessibility, SEO scores

## 📊 Metrics to Showcase

When presenting this project, highlight:

✅ **Code Quality**
- No TypeScript errors
- Proper component structure
- Reusable components
- Clean naming conventions

✅ **User Experience**
- Smooth animations and transitions
- Responsive across all devices
- Fast page load times
- Accessible to screen readers

✅ **Features**
- Multi-page routing
- Form validation
- Floating action buttons
- Statistics animations
- Testimonial carousel

✅ **Best Practices**
- Semantic HTML
- Mobile-first design
- SEO-friendly structure
- Performance optimized

## 🐛 Common Issues & Solutions

### Issue: Styles not loading

**Solution**: Clear cache and restart dev server
```bash
rm -rf .next
npm run dev
```

### Issue: Form validation not showing

**Solution**: Ensure error state is properly initialized
```jsx
const [errors, setErrors] = useState({})
```

### Issue: Mobile menu not closing

**Solution**: Add onClick handler to nav links
```jsx
<Link href={href} onClick={() => setIsOpen(false)}>
```

### Issue: Images not displaying

**Solution**: Ensure images are in `/public` folder and use correct path
```jsx
<img src="/images/image-name.jpg" alt="description" />
```

## 📈 Performance Optimization Tips

1. **Image Optimization**
   - Use WebP format when possible
   - Implement lazy loading
   - Use Next.js Image component

2. **Code Splitting**
   - Use dynamic imports for heavy components
   - Leverage Next.js automatic code splitting

3. **CSS Optimization**
   - Tailwind CSS already purges unused styles
   - Use CSS-in-JS sparingly

4. **Caching**
   - Leverage browser caching
   - Use Next.js built-in caching

## 🚀 Deployment Checklist

Before deploying:
- [ ] Test on mobile devices
- [ ] Run Lighthouse audit
- [ ] Check all links work
- [ ] Test forms with network throttling
- [ ] Verify animations perform well
- [ ] Check console for errors/warnings
- [ ] Update contact information
- [ ] Verify SEO meta tags

## 📞 Support & Contact

This project is designed to be self-contained and requires no external APIs or services (except WhatsApp for the contact button).

For questions or improvements, refer to the component source code - it's well-commented and organized.

---

**Happy developing! 🎉**
