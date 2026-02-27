# PestPro - Professional Pest Control Website

A modern, professional pest control service website built with React, Next.js, and Tailwind CSS. This project demonstrates frontend development skills including reusable components, responsive design, animations, and form handling.

## 🎯 Features

### Core Features
- **Responsive Design**: Mobile-first approach with full responsiveness across all devices
- **Modern Premium UI/UX**: Professional SaaS-style design with glassmorphism, animations, and gradients
- **Dark Theme**: Premium dark mode with emerald and cyan accent colors
- **Multiple Pages**: Home, Services, About, Booking, Contact, and AI Tools pages
- **Reusable Components**: Well-structured, modular components for scalability
- **Form Validation**: Frontend validation on booking and contact forms
- **Smooth Animations**: Engaging scroll effects, transitions, and micro-interactions
- **Floating Action Buttons**: WhatsApp button and scroll-to-top functionality

### AI-Powered Features
- **AI Pest Identifier**: Upload pest images for instant AI-powered identification with treatment recommendations
- **AI Chat Assistant**: 24/7 chatbot for pest-related questions with typing animations and chat history
- **Smart Recommendation Tool**: Personalized treatment plans based on pest type, property type, and severity level
- **Mock AI Responses**: Realistic AI interactions with dynamic recommendations and cost estimates

### Design & UX
- **Premium Color Palette**: Dark theme with emerald, cyan, and teal accents
- **Gradient Effects**: Subtle gradients and glassmorphism for modern aesthetic
- **SEO-Friendly**: Semantic HTML structure with proper meta tags

## 📁 Project Structure

```
├── app/
│   ├── layout.jsx                # Root layout
│   ├── page.jsx                  # Home page
│   ├── globals.css               # Global styles, animations, and theme
│   ├── ai-tools/
│   │   └── page.jsx              # AI Tools hub page (Identifier, Chat, Recommendations)
│   ├── services/
│   │   └── page.jsx              # Services listing page
│   ├── about/
│   │   └── page.jsx              # About company page
│   ├── booking/
│   │   └── page.jsx              # Service booking page
│   └── contact/
│       └── page.jsx              # Contact form page
│
├── components/
│   ├── Navbar.jsx                # Premium navigation bar with mobile menu
│   ├── Footer.jsx                # Footer with links and contact info
│   ├── Button.jsx                # Reusable button component
│   ├── FormInput.jsx             # Form input with validation
│   ├── ServiceCard.jsx           # Service display card
│   ├── TestimonialCard.jsx       # Customer testimonial card
│   ├── ScrollToTop.jsx           # Scroll-to-top button
│   ├── WhatsAppButton.jsx        # WhatsApp contact button
│   ├── ai/
│   │   ├── AIChat.jsx            # AI Chat assistant with typing animation
│   │   ├── ImageUploader.jsx     # Pest identifier with image upload
│   │   └── RecommendationTool.jsx # Smart treatment recommendation tool
│   └── sections/
│       ├── Hero.jsx              # Hero banner section with animations
│       ├── Services.jsx          # Services overview grid
│       ├── WhyChooseUs.jsx       # Value proposition section
│       ├── HowItWorks.jsx        # Process steps
│       ├── Stats.jsx             # Animated statistics counters
│       ├── Testimonials.jsx      # Customer testimonials slider
│       ├── FAQ.jsx               # Frequently asked questions accordion
│       └── CTA.jsx               # Call-to-action section
│
├── package.json             # Dependencies and scripts
└── tailwind.config.ts       # Tailwind CSS configuration
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16.x or higher
- npm or pnpm package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pestpro
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000` to see your application

### Build for Production
```bash
npm run build
npm start
```

## 🎨 Design System

### Color Palette
- **Primary Green**: `#22c55e` - Action buttons, highlights
- **Primary Blue**: `#2563eb` - Accents, gradients
- **Neutral Dark**: `#1f2937` - Text, backgrounds
- **Neutral Light**: `#f9fafb` - Backgrounds

### Typography
- **Headings**: Bold, 24-72px
- **Body**: Regular, 14-16px
- **Font Family**: Geist (default system font)

### Spacing
Uses Tailwind's spacing scale (4px base unit):
- `p-4` = 16px padding
- `gap-6` = 24px gap
- `mb-8` = 32px margin-bottom

## 🧩 Component Guide

### Button Component
```jsx
<Button variant="primary" size="md">Click me</Button>
```
**Props:**
- `variant`: 'primary', 'secondary', 'outline', 'ghost'
- `size`: 'sm', 'md', 'lg'
- `className`: Additional Tailwind classes

### FormInput Component
```jsx
<FormInput
  label="Email"
  type="email"
  error={errors.email}
  required
/>
```
**Props:**
- `label`: Input label
- `error`: Error message to display
- `required`: Make field required

### ServiceCard Component
```jsx
<ServiceCard
  icon={BugIcon}
  title="Pest Control"
  description="..."
  href="/booking"
/>
```

## 🎬 Key Pages

### Home Page (`/`)
- Hero banner with CTA
- Services overview
- Why choose us section
- How it works process
- Statistics counters
- Testimonials slider
- FAQ accordion
- Call-to-action banner

### Services Page (`/services`)
- Comprehensive service listing
- Service details grid
- Service benefits
- CTA section

### About Page (`/about`)
- Company story
- Mission and vision
- Core values
- Team members
- Achievements

### Booking Page (`/booking`)
- Service booking form
- Date and time picker
- Pest type selection
- Severity assessment
- Form validation
- Confirmation message

### Contact Page (`/contact`)
- Contact information cards
- Contact form
- Map placeholder
- Service area information
- Quick answers FAQ

## ✨ Features Implementation

### Responsive Navigation
- Sticky navbar with scroll effects
- Mobile hamburger menu
- Active page indicator
- Phone CTA button

### Form Validation
- Real-time error checking
- Email format validation
- Required field validation
- User-friendly error messages

### Animations
- Slide-in animations
- Fade transitions
- Hover effects
- Scroll-to-top button
- Statistics counter animation
- Pulse effects

### Accessibility
- Semantic HTML elements
- ARIA labels for interactive elements
- Keyboard navigation support
- Screen reader friendly

## 🔧 Customization

### Change Contact Information
Update phone number and email in:
- `/components/Navbar.jsx`
- `/components/Footer.jsx`
- `/components/sections/CTA.jsx`

### Customize Colors
Modify the gradient colors in Tailwind classes:
```jsx
// Change from green-500 to-blue-600
// to any other colors
className="bg-gradient-to-r from-purple-500 to-pink-600"
```

### Add More Services
Edit `/components/sections/Services.jsx` and add items to the `services` array.

## 📦 Dependencies

- **Next.js 16.1.6**: React framework
- **React 19.2.4**: UI library
- **Tailwind CSS 4.2.0**: Utility-first CSS
- **Lucide React**: Icon library
- **React Hook Form**: Form handling

## 🚢 Deployment

### Deploy to Vercel
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Click "Deploy"
4. Your site will be live!

### Deploy to Other Platforms
This Next.js project can be deployed to:
- Netlify
- GitHub Pages
- AWS Amplify
- Any Node.js hosting provider

## 📝 Code Standards

- **No TypeScript**: Uses JavaScript/JSX only as requested
- **Functional Components**: All components use React hooks
- **Modular Structure**: Each component has a single responsibility
- **Clean Code**: Well-organized, readable, and maintainable
- **Tailwind CSS**: Utility-first styling approach

## 🎓 Learning Resources

This project demonstrates:
- ✅ React component composition
- ✅ Next.js file-based routing
- ✅ Responsive design with Tailwind CSS
- ✅ Form handling and validation
- ✅ State management with hooks
- ✅ Smooth animations and transitions
- ✅ Professional UI/UX patterns

## 📄 License

This project is open source and available for portfolio use.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

---

**Built with ❤️ for showcasing frontend development skills**
