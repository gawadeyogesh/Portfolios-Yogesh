# 🚀 QUICK START GUIDE - How to Run Your Portfolio

**Time Required:** 5-10 minutes

---

## ⚠️ IMPORTANT: System Requirements

Before starting, make sure you have:

### 1. **Node.js Installed** (v18 or higher)

**Check if you have Node.js:**
```bash
node --version
npm --version
```

If you see version numbers (like `v18.17.0`), you're good! ✅

**If NOT installed, download from:** https://nodejs.org/ (Download LTS version)

---

## 📋 Step-by-Step Setup

### **STEP 1: Open Command Prompt/PowerShell**

**Windows:**
1. Press `Windows Key + R`
2. Type `cmd` or `powershell`
3. Press Enter

OR

1. Open folder `d:\Portfolio-Yogesh` in File Explorer
2. Right-click → "Open in Terminal" (or "Open PowerShell window here")

**Result:** You should see a command prompt like:
```
C:\Users\YourName\...>
```

---

### **STEP 2: Navigate to Portfolio Folder**

```bash
cd d:\Portfolio-Yogesh
```

**Expected output:** Your path should now show:
```
d:\Portfolio-Yogesh>
```

**Verify you're in the right place:**
```bash
dir
```

You should see files like: `package.json`, `README.md`, `app`, `components`, etc.

---

### **STEP 3: Install Dependencies** ⬇️

This downloads all required packages (React, Next.js, Tailwind CSS, etc.)

```bash
npm install
```

**What happens:**
- Creates a `node_modules` folder (this takes 1-3 minutes)
- Shows a progress bar
- Finishes with: `added X packages in X seconds`

**Expected output:**
```
npm notice
npm notice Welcome to npm 10.x.x
...
added 250+ packages in 2m
```

---

### **STEP 4: Start Development Server** ▶️

```bash
npm run dev
```

**What happens:**
- Server starts on `localhost:3000`
- Shows: `> ready - started server on 0.0.0.0:3000`

**Expected output:**
```
> yogesh-portfolio@1.0.0 dev
> next dev

  ▲ Next.js 14.0.0

  ✓ Ready in 2.5s
  ✓ Compiled client and server successfully

  ➜  Local:        http://localhost:3000
  ➜  Environments: .env.local
```

---

### **STEP 5: Open in Browser** 🌐

Click on the link or manually open:
```
http://localhost:3000
```

**You should see:**
- ✅ Your portfolio website loading
- ✅ Hero section with animated background
- ✅ Navigation header
- ✅ All sections rendering

---

## 📸 Adding Your Profile Image

**While the server is running:**

1. Take/find a professional headshot (square format recommended)
2. Name it `profile.jpg` (or `.png`)
3. Copy it to: `d:\Portfolio-Yogesh\public\profile.jpg`

4. Open `d:\Portfolio-Yogesh\components\Hero.tsx`
5. Find lines 46-49 with commented code:
```tsx
// {/* <Image
//     src="/profile.jpg"
//     alt="Yogesh Gavade"
```

6. **Uncomment** (remove `//` from):
```tsx
<Image
  src="/profile.jpg"
  alt="Yogesh Gavade"
  width={320}
  height={320}
  className="object-cover w-full h-full"
/>
```

7. Also uncomment the import at the top:
```tsx
import Image from 'next/image'
```

8. Save the file. The page will **auto-refresh** automatically! ✨

---

## ✏️ Editing Content

The server keeps running while you edit! Just modify files and refresh browser.

### **Edit These Files:**

| What to Change | File Location |
|---|---|
| Navigation menu | `components/Header.tsx` |
| Hero section | `components/Hero.tsx` |
| About section | `components/About.tsx` |
| Skills | `components/Skills.tsx` |
| Projects | `components/Projects.tsx` |
| Experience | `components/Experience.tsx` |
| Patents | `components/Patents.tsx` |
| Certifications | `components/Certifications.tsx` |
| Contact info | `components/Contact.tsx` |

---

## 🛑 Stopping the Server

To stop the development server:

1. In the terminal/PowerShell
2. Press `Ctrl + C`
3. You'll see: `^C` and the server stops

**To restart:**
```bash
npm run dev
```

---

## 🔄 Full Development Workflow

1. **Start Server**
```bash
npm run dev
```

2. **Edit a file** (e.g., `components/Hero.tsx`)

3. **Browser auto-refreshes** (Hot Reload)

4. **See your changes live**

5. **Repeat steps 2-4**

6. **Stop server** (Ctrl + C)

---

## 📱 Testing on Mobile

### **Same Network (LAN)**

Server shows:
```
➜  Local:        http://localhost:3000
➜  Network:      http://192.168.x.x:3000
```

Use the **Network** URL on your phone/tablet!

### **Local Machine Only**

Just use `http://localhost:3000`

---

## ⚠️ Common Issues & Fixes

### **❌ Issue: "Port 3000 is already in use"**

**Error message:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Fix:** Use a different port
```bash
npm run dev -- -p 3001
```

Then open: `http://localhost:3001`

---

### **❌ Issue: "npm: command not found"**

**Meaning:** Node.js not installed

**Fix:** 
1. Install Node.js: https://nodejs.org/
2. Restart your terminal
3. Try again: `npm --version`

---

### **❌ Issue: "node_modules folder not found"**

**Fix:**
```bash
npm install
```

---

### **❌ Issue: Changes not showing in browser**

**Fix:**
1. Hard refresh browser: `Ctrl + Shift + R` (or `Cmd + Shift + R` on Mac)
2. Clear browser cache
3. Restart dev server: `Ctrl + C` then `npm run dev`

---

### **❌ Issue: "Cannot find module..."**

**Fix:**
```bash
rm -r node_modules
npm install
npm run dev
```

---

## 🏗️ Building for Production

When ready to deploy:

```bash
npm run build
```

**What happens:**
- Creates optimized production build
- Shows build size
- All code minified and optimized

**Expected output:**
```
Route (pages)                              Size     First Load JS
┌ ○ /                                      X kB    Y kB
├ ○ /_not-found                            X kB    Y kB
└ [+10 more routes]

○  (Static)  prerendered as static content
```

---

## 🚀 Deployment After Building

### **Deploy to Vercel (Recommended)**

```bash
npm install -g vercel
vercel
```

Then:
1. Link to your GitHub repo (optional)
2. Choose project settings
3. Deploy!

Your site will be live at: `yourname.vercel.app`

### **Deploy to Netlify**

1. Push code to GitHub
2. Go to: https://app.netlify.com/
3. Click "New site from Git"
4. Select your repo
5. Build command: `npm run build`
6. Publish directory: `.next`
7. Done! 🎉

---

## 📊 Project Structure After Setup

```
Portfolio-Yogesh/
├── node_modules/          (1000+ files - don't edit)
├── .next/                 (Build cache - don't edit)
├── app/
│   ├── page.tsx          (Main page)
│   ├── layout.tsx        (Layout)
│   └── globals.css       (Styles)
├── components/
│   ├── Header.tsx        (Edit these!)
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Experience.tsx
│   ├── Patents.tsx
│   ├── Certifications.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── public/               (Add your profile.jpg here)
├── package.json          (Dependencies)
├── README.md             (Full docs)
└── SETUP.md              (Setup guide)
```

---

## ✅ Success Checklist

- [ ] Node.js installed (`node --version` works)
- [ ] In correct folder (`d:\Portfolio-Yogesh`)
- [ ] Dependencies installed (`npm install` completed)
- [ ] Server running (`npm run dev` shows "Ready")
- [ ] Browser opens to `http://localhost:3000`
- [ ] Portfolio displays with all sections
- [ ] Profile image added and showing
- [ ] Can edit files and see changes
- [ ] Ready to deploy!

---

## 🎓 What's Happening Behind the Scenes

### **When you run `npm install`:**
- Downloads React, Next.js, Tailwind CSS, etc.
- Creates `node_modules` folder (~500MB)
- Sets up everything needed

### **When you run `npm run dev`:**
- Starts a local development server
- Watches your files for changes
- Automatically refreshes browser when you edit
- Compiles React components to HTML/CSS/JS

### **What Tailwind CSS does:**
- Generates CSS classes for styling
- Responsive design helpers
- Animation utilities

### **What Framer Motion does:**
- Smooth animations
- Interactive effects
- Scroll animations

---

## 💡 Pro Tips

1. **Use VS Code** - Best editor for React
   - Free: https://code.visualstudio.com/
   - Install "ES7+ React/Redux/React-Native snippets" extension

2. **Keep terminal running** - Don't close it while developing

3. **Refresh if stuck** - `Ctrl + Shift + R` hard refresh browser

4. **One file at a time** - Edit one component, see changes

5. **Test on mobile** - Use Network URL on phone

6. **Backup before major changes** - Copy whole folder

---

## 📞 Need Help?

1. **Check the error message** - Usually tells you what's wrong
2. **Google the error** - Someone probably had it before
3. **Check README.md** - Full documentation
4. **Restart everything** - Kill terminal, restart npm

---

## 🎉 You're All Set!

Your portfolio is ready to run. Follow the steps above and you'll see it live in 5 minutes!

**Next:** Deploy to Vercel and share the link on LinkedIn! 🚀
