# 📋 Commands Cheat Sheet

## Quick Commands Reference

### **1️⃣ First Time Setup**

```bash
cd d:\Portfolio-Yogesh
npm install
```

Takes 2-3 minutes. Do this only ONCE.

---

### **2️⃣ Start Development**

```bash
npm run dev
```

Opens: `http://localhost:3000`

Keep this running while working!

---

### **3️⃣ Stop Server**

```
Ctrl + C
```

In the terminal window.

---

### **4️⃣ Build for Production**

```bash
npm run build
```

Creates optimized version for deployment.

---

### **5️⃣ Start Production Server**

```bash
npm start
```

Runs the built version locally.

---

### **6️⃣ Check Node Version**

```bash
node --version
npm --version
```

Should be 18 or higher.

---

### **7️⃣ Clear Cache**

```bash
npm cache clean --force
```

If having issues.

---

### **8️⃣ Reinstall Dependencies**

```bash
rm -r node_modules
npm install
```

If `node_modules` is corrupted.

---

### **9️⃣ Use Different Port**

```bash
npm run dev -- -p 3001
```

If port 3000 is busy.

---

### **🔟 Deploy to Vercel**

```bash
npm install -g vercel
vercel
```

Make account at: https://vercel.com

---

## 🎯 Typical Workflow

```bash
# 1. Open PowerShell/CMD
cd d:\Portfolio-Yogesh

# 2. First time only
npm install

# 3. Every time you want to work
npm run dev

# 4. Browser opens automatically
# Edit files in VS Code
# Browser auto-refreshes

# 5. When done
# Ctrl + C to stop
```

---

## 📂 Important Files to Edit

| File | Purpose |
|---|---|
| `components/Hero.tsx` | Profile, intro, stats |
| `components/About.tsx` | About me section |
| `components/Skills.tsx` | Technical skills |
| `components/Projects.tsx` | Your projects |
| `components/Experience.tsx` | Job & education |
| `components/Contact.tsx` | Contact info & form |
| `public/profile.jpg` | Your profile photo |
| `tailwind.config.js` | Colors & theme |

---

## 🔗 Important URLs

- **Local:** `http://localhost:3000`
- **Node.js Download:** https://nodejs.org/
- **Deploy to Vercel:** https://vercel.com
- **Deploy to Netlify:** https://netlify.com
- **Next.js Docs:** https://nextjs.org/docs
- **Tailwind CSS Docs:** https://tailwindcss.com/docs

---

## 🆘 Quick Troubleshooting

| Problem | Solution |
|---|---|
| Port 3000 in use | `npm run dev -- -p 3001` |
| npm not found | Install Node.js |
| Changes not showing | `Ctrl + Shift + R` (hard refresh) |
| Build fails | `npm cache clean --force` |
| Module not found | `npm install` |
| Everything broken | `rm -r node_modules && npm install` |

---

## 📊 Folder Sizes (Approximate)

| Folder | Size | What It Is |
|---|---|---|
| `node_modules/` | 500MB | Dependencies (auto-created) |
| `.next/` | 100MB | Build cache (auto-created) |
| `app/` | 5KB | Your app code |
| `components/` | 20KB | React components |
| `public/` | Your images | Static files |

---

## ✅ Success Signs

✅ Server running
```
✓ Ready in 2.5s
✓ Compiled successfully
```

✅ File saved
```
⚡ Fast refresh (if you see this, changes are live)
```

✅ Build successful
```
Route (pages)                Size
┌ ○ /                       XXX kB
```

---

## 🎨 Environment Setup (Optional)

### **Recommended: Install VS Code**

1. Download: https://code.visualstudio.com/
2. Install
3. Install Extensions:
   - ES7+ React/Redux/React-Native snippets
   - Tailwind CSS IntelliSense
   - Thunder Client (for API testing)

### **Open VS Code**

```bash
cd d:\Portfolio-Yogesh
code .
```

Or just drag the folder into VS Code.

---

## 🚀 From Zero to Live (Full Process)

```bash
# 1. Install Node.js (one time)
# Go to: https://nodejs.org/
# Download & Install LTS

# 2. Open PowerShell
# Go to folder or right-click "Open in Terminal"

# 3. Navigate
cd d:\Portfolio-Yogesh

# 4. Install packages (first time)
npm install

# 5. Start development
npm run dev

# 6. Edit files in VS Code
# Browser auto-refreshes

# 7. When happy, build
npm run build

# 8. Deploy
npm install -g vercel
vercel

# 9. Share link!
# https://yourname.vercel.app
```

---

## 📱 Testing Responsiveness

### **Mobile View in Browser**
- Press `F12` (open DevTools)
- Click phone icon 📱
- Try different screen sizes

### **Test on Real Phone**
Use Network URL:
```
http://192.168.x.x:3000
```

(Same WiFi required)

---

## 🎯 Daily Workflow

```bash
# Morning: Start work
npm run dev

# Edit files in VS Code
# See changes live in browser

# Evening: Build for testing
npm run build
npm start

# When ready: Deploy
vercel
```

---

## ⚡ Performance Tips

- Use VS Code's built-in terminal
- Don't close the dev server tab
- Hard refresh browser if stuck
- Clear browser cache occasionally
- Use Chrome DevTools for debugging

---

**That's it! You now know all the commands to run your portfolio! 🚀**
