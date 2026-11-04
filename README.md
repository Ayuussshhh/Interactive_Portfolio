# 🚀 Modern Portfolio Website
             
A stunning, fully responsive portfolio website built with Next.js, Tailwind CSS, and custom shadcn-inspired UI components.

## ✨ Features

- **Modern Design**: Clean, professional interface with smooth animations
- **Fully Responsive**: Perfect viewing experience on all devices
- **Custom Components**: Reusable UI components built from scratch
- **Smooth Animations**: Eye-catching transitions and effects
- **SEO Optimized**: Built with Next.js for optimal performance
- **Fast Performance**: Optimized for speed and user experience
- **Easy Customization**: Simple to modify colors, content, and layout

## 🛠️ Technologies Used

- **Next.js 16** - React framework for production
- **Tailwind CSS** - Utility-first CSS framework
- **React 19** - Latest React features
- **Custom UI Components** - shadcn-inspired design system

## 📦 Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🎨 Customization Guide

### 1. Update Your Information

**Hero Section** (`src/components/Hero.jsx`):
- Replace "Your Name" with your actual name
- Update your title/role
- Modify the description

**About Section** (`src/components/About.jsx`):
- Write your personal journey
- Update stats (years, projects, clients)
- Add/remove technologies

**Projects** (`src/components/Projects.jsx`):
- Replace emoji placeholders with real project images
- Update project titles, descriptions, and tags
- Add links to live demos and GitHub repos

**Skills** (`src/components/Skills.jsx`):
- Customize skill categories
- Update your tech stack
- Modify experience timeline

**Contact** (`src/components/Contact.jsx`):
- Update email, phone, and location
- Add your social media links
- Customize contact form

### 2. Change Theme Colors

Edit `tailwind.config.js` to customize colors:
```javascript
colors: {
  primary: "270 91% 65%", // Change this HSL value
  // Modify other colors as needed
}
```

### 3. Add Your Images

- Add profile image in the About section
- Replace project emoji placeholders with actual screenshots
- Optimize images for web (WebP format recommended)

## 📱 Sections Overview

- **Hero** - Eye-catching introduction with animated background
- **About** - Personal bio, stats, and tech stack
- **Projects** - Portfolio showcase with descriptions and links
- **Skills** - Technical skills and experience timeline
- **Contact** - Contact form and social media links
- **Footer** - Simple footer with copyright

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com/new)
3. Import your repository
4. Deploy!

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and CSS variables
│   ├── layout.js            # Root layout with metadata
│   └── page.js              # Home page (imports all sections)
├── components/
│   ├── ui/                  # Reusable UI components
│   │   ├── button.jsx       # Button component
│   │   ├── card.jsx         # Card component
│   │   └── badge.jsx        # Badge component
│   ├── Navbar.jsx           # Sticky navigation bar
│   ├── Hero.jsx             # Hero section with animations
│   ├── About.jsx            # About section
│   ├── Projects.jsx         # Projects showcase
│   ├── Skills.jsx           # Skills and experience
│   ├── Contact.jsx          # Contact form and info
│   └── Footer.jsx           # Footer
└── lib/
    └── utils.js             # Utility functions
```

## 💡 Pro Tips

1. **Performance**: Keep images optimized and use Next.js Image component
2. **SEO**: Update metadata in `layout.js` with your information
3. **Accessibility**: All components follow accessibility best practices
4. **Responsive**: Test on different screen sizes
5. **Dark Mode**: Color scheme is set up for easy dark mode implementation

## 🎯 Next Steps

- [ ] Add your actual content and images
- [ ] Update all social media links
- [ ] Add real project screenshots
- [ ] Customize colors to match your brand
- [ ] Add Google Analytics (optional)
- [ ] Set up contact form backend
- [ ] Deploy to Vercel

---

Made with ❤️ using Next.js and Tailwind CSS
