# 🚀 Portfolio Setup Guide

## Quick Start (5 Minutes)

### 1️⃣ Install Dependencies
```bash
cd d:\Portfolio-Yogesh
npm install
```

### 2️⃣ Add Your Profile Image
- Place your professional headshot in `public/profile.jpg`
- Uncomment the Image component in `components/Hero.tsx` (see instructions in file)

### 3️⃣ Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see your portfolio live!

---

## 📝 Customization

### Update Personal Information

**Header Navigation** - `components/Header.tsx`
- Modify logo text "YG"
- Update social links

**Hero Section** - `components/Hero.tsx`
- Update title, subtitle
- Modify statistics
- Add links to resume/GitHub

**About Section** - `components/About.tsx`
- Update personal summary
- Modify company and role details
- Change highlights

**Skills** - `components/Skills.tsx`
- Add/remove skill categories
- Update skill items
- Customize colors

**Projects** - `components/Projects.tsx`
- Add your projects
- Update descriptions and tech stack
- Add project links

**Experience** - `components/Experience.tsx`
- Update dates and roles
- Modify company details
- Update job descriptions

**Contact** - `components/Contact.tsx`
- Update email address
- Change phone number
- Modify social media links

---

## 🎨 Styling & Theme

### Color Scheme
Edit `tailwind.config.js` to customize colors:
- `primary` - Main accent color (currently blue)
- `dark.bg` - Background color
- `dark.surface` - Card backgrounds
- `dark.border` - Border color

### Fonts
- Default: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
- Change in `app/globals.css`

### Animations
- Built-in animations in `tailwind.config.js`
- Framer Motion for interactive animations
- Adjust animation speeds in individual components

---

## 🌐 Deployment Options

### Option 1: Vercel (Recommended - Free)
```bash
npm install -g vercel
vercel
```

### Option 2: Netlify (Free)
1. Push code to GitHub
2. Connect GitHub repo to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `.next`

### Option 3: GitHub Pages
1. Update `next.config.js` with `output: 'export'`
2. Create GitHub Actions workflow
3. Push to `gh-pages` branch

### Option 4: Self-Hosted (VPS, Heroku, etc.)
```bash
npm run build
npm start
```

---

## 📸 Adding Images

### Profile Photo
1. Place in `public/profile.jpg` (320x320px recommended)
2. Uncomment Image component in `components/Hero.tsx`

### Project Screenshots
1. Create `public/projects/` folder
2. Add project images
3. Update project card components to include images

### Favicon
1. Replace `public/favicon.ico`
2. Update favicon path in `app/layout.tsx` if needed

---

## 🔧 Development Tips

### Update a Single Section
1. Edit the corresponding component in `/components`
2. Save the file
3. Next.js hot reload will refresh automatically

### Add New Section
1. Create new component in `/components/NewSection.tsx`
2. Import in `app/page.tsx`
3. Add to page

### Customize Animations
- Edit Framer Motion properties in components
- Change `transition` values for speed
- Modify `animate` properties for effects

### Add Dark/Light Mode
Update `app/globals.css` and toggle theme colors as needed

---

## 📊 Performance

### Check Build Size
```bash
npm run build
```

### Lighthouse Audit
1. Open DevTools (F12)
2. Go to Lighthouse tab
3. Run audit

### Optimize Images
- Use Next.js Image component (already implemented)
- Compress images before adding: [TinyPNG.com](https://tinypng.com)
- Use WebP format for better compression

---

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
npm run dev -- -p 3001
```

### Clear Cache
```bash
rm -rf .next node_modules
npm install
npm run dev
```

### Build Errors
1. Check Node version: `node --version` (should be 18+)
2. Clear npm cache: `npm cache clean --force`
3. Reinstall: `npm install`

### Animations Not Showing
1. Check Framer Motion is installed: `npm list framer-motion`
2. Ensure components use `'use client'` directive
3. Check browser console for errors

---

## 📋 Pre-Deployment Checklist

- [ ] Profile image added to `public/profile.jpg`
- [ ] All personal info updated
- [ ] Project descriptions and links correct
- [ ] Contact email verified
- [ ] Social media links working
- [ ] All typos corrected
- [ ] Mobile responsiveness tested
- [ ] Performance optimized
- [ ] SEO meta tags updated in `layout.tsx`

---

## 📞 Support

For issues or questions:
1. Check README.md
2. Review component files for examples
3. Check Framer Motion docs: [framer.com/motion](https://framer.com/motion)
4. Check Tailwind docs: [tailwindcss.com](https://tailwindcss.com)
5. Check Next.js docs: [nextjs.org](https://nextjs.org)

---

## 🎓 Learning Resources

- **Next.js**: https://nextjs.org/learn
- **React**: https://react.dev
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion/
- **TypeScript**: https://www.typescriptlang.org/docs

---

**Your portfolio is ready to impress! 🚀**
