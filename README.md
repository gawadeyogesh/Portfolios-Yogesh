<<<<<<< HEAD
# Yogesh Gavade - Professional Portfolio

A modern, interactive portfolio website built with **Next.js 14**, **React 18**, **Tailwind CSS**, and **Framer Motion** animations.

## ✨ Features

- 🎨 **Modern UI/UX Design** - Dark theme with gradient accents
- ⚡ **Smooth Animations** - Framer Motion for engaging interactions
- 📱 **Fully Responsive** - Mobile, tablet, and desktop optimized
- 🎯 **Component-Based Architecture** - Modular and maintainable code
- 🔍 **SEO Optimized** - Meta tags and proper semantic HTML
- 🚀 **Performance** - Optimized for fast loading
- 🌐 **Interactive Elements** - Hover effects, smooth scrolling, and animations
- 📊 **Project Showcase** - Detailed project cards with technologies
- 🏆 **Achievements** - Patents, certifications, and achievements section
- 💬 **Contact Form** - Easy way for recruiters to get in touch

## 📦 Tech Stack

- **Framework**: Next.js 14
- **React**: 18.2.0
- **Styling**: Tailwind CSS 3.3
- **Animations**: Framer Motion 10.16
- **Icons**: Lucide React & React Icons
- **Language**: TypeScript
- **Build Tool**: Next.js build system

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**
```bash
cd d:\Portfolio-Yogesh
```

2. **Install dependencies**
```bash
npm install
```

3. **Run development server**
```bash
npm run dev
```

4. **Open in browser**
```
http://localhost:3000
```

## 📁 Project Structure

```
portfolio-yogesh/
├── app/
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── components/
│   ├── Header.tsx        # Navigation header
│   ├── Hero.tsx          # Hero section
│   ├── About.tsx         # About section
│   ├── Skills.tsx        # Skills section
│   ├── Projects.tsx      # Projects section
│   ├── Experience.tsx    # Experience timeline
│   ├── Patents.tsx       # Patents section
│   ├── Certifications.tsx # Certifications
│   ├── Contact.tsx       # Contact form
│   └── Footer.tsx        # Footer
├── public/               # Static assets
│   └── profile.jpg       # Add your profile image here
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── next.config.js
└── postcss.config.js
```

## 🎨 Customization

### Adding Your Profile Image

1. Place your profile image in the `public` folder (e.g., `public/profile.jpg`)
2. Uncomment the Image component in `components/Hero.tsx`:

```tsx
import Image from 'next/image'

// Inside the Hero component:
<Image
  src="/profile.jpg"
  alt="Yogesh Gavade"
  width={320}
  height={320}
  className="object-cover w-full h-full"
/>
```

### Updating Content

- Edit component files in `/components` to update content
- Modify `tailwind.config.js` to change colors and themes
- Update social links in `components/Header.tsx` and `components/Contact.tsx`

### Changing Colors

Colors are defined in `tailwind.config.js`. Modify the primary color and other gradients:

```js
colors: {
  primary: { /* your colors */ },
  dark: { /* your colors */ },
}
```

## 📦 Building for Production

```bash
npm run build
npm start
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `.next`

### Deploy to GitHub Pages

Update `next.config.js`:
```js
const nextConfig = {
  output: 'export',
  basePath: '/portfolio', // if deploying to subdirectory
}
```

Then deploy using GitHub Actions.

## 📝 Sections

### Hero
- Introduction with animated background
- Key statistics
- CTA buttons
- Social links

### About
- Professional summary
- Key highlights
- Current role and achievements

### Skills
- Technical skills organized by category
- Interactive skill tags
- 6 skill categories

### Projects
- Featured projects with descriptions
- Technology tags
- Project links
- Gradient cards

### Experience
- Timeline view
- Current job and education
- Detailed responsibilities

### Patents
- Published patent information
- Application details
- Technologies used
- Key responsibilities

### Certifications
- NPTEL Gold Medalist
- Machine Learning certification
- Oracle Cloud certifications
- Achievements and participation

### Contact
- Contact information
- Contact form
- Social media links

## 🎯 Performance Tips

- Images are optimized through Next.js Image component
- CSS is purged using Tailwind CSS
- Code splitting is automatic
- Use `npm run build` to check build size

## 🔧 Troubleshooting

### Port already in use
```bash
npm run dev -- -p 3001
```

### Clear cache and reinstall
```bash
rm -rf node_modules .next
npm install
npm run dev
```

## 📄 License

This project is open source and available for personal use.

## 👨‍💻 About Me

**Yogesh Gavade**
- Backend Developer at Ramscript Private Limited
- CGPA: 9.13 (Final Year CSE Student)
- Published Patent Author
- NPTEL Java Gold Medalist

**Connect with me:**
- LinkedIn: [linkedin.com/in/yogesh-gavade-a08390260](https://linkedin.com/in/yogesh-gavade-a08390260)
- GitHub: [github.com/yogeshgawade798](https://github.com/yogeshgawade798)
- Email: yogeshgawade798@gmail.com

---

**Built with ❤️ using modern web technologies**
=======
# Portfolios-Yogesh
A modern, high-performance portfolio website showcasing AI/ML expertise, published patents,  and full-stack development projects. Built with Next.js 14, React 18, Framer Motion, and  Tailwind CSS. Features smooth animations, mobile optimization, and contact integration via EmailJS. 
>>>>>>> 42dbed3fc9190cc0486a9c891adaaa3d81e634a8
