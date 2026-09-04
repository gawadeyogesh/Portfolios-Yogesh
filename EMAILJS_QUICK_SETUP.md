# ⚡ EmailJS Quick Setup (5 Minutes)

## 🎯 Quick Summary

Your portfolio now:
- ✅ Sends contact form messages to **gavade.nextgen@gmail.com**
- ✅ Sends resume download notifications
- ✅ Shows success/error messages to visitors

**You just need to add 3 keys!**

---

## 🚀 Quick Steps

### **Step 1: Go to EmailJS (2 min)**
1. Visit: https://www.emailjs.com/
2. Click **Sign Up** → Create account → Verify email
3. Sign in to dashboard

### **Step 2: Get Service ID (1 min)**
1. Click **Email Services** (left menu)
2. Click **Gmail**
3. Click **Connect Account** → Sign in with your email
4. Copy **Service ID** (shows on page)
   - Looks like: `service_abc123xyz`

### **Step 3: Get Public Key (1 min)**
1. Click **Account** (left menu)
2. Scroll to **API Keys** section
3. Copy your **Public Key**
   - Looks like: `pk_abc123xyz456`

### **Step 4: Create Email Templates (1 min)**

#### **Template 1 - Contact Form**
1. Click **Email Templates**
2. Click **Create New Template**
3. Set:
   - **Name:** `Contact Form Submission`
   - **Subject:** `New Contact Message from {{from_name}}`
4. Click **Create**
5. Copy the **Template ID** shown
   - Looks like: `template_abc123`

#### **Template 2 - Resume Download**
1. Click **Create New Template** again
2. Set:
   - **Name:** `Resume Download`
   - **Subject:** `Someone Downloaded Your Resume!`
3. Click **Create**
4. Copy this **Template ID** too
   - Looks like: `template_xyz789`

### **Step 5: Update Your Code (Must Do!)**

Open these 2 files and replace the placeholder keys:

#### **File 1: components/Contact.tsx**

Find (line ~15):
```tsx
emailjs.init('YOUR_EMAILJS_PUBLIC_KEY')
```
Replace with your key:
```tsx
emailjs.init('pk_abc123xyz456')
```

Find (line ~36):
```tsx
await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
```
Replace with your keys:
```tsx
await emailjs.send('service_abc123xyz', 'template_abc123', {
```

#### **File 2: components/Hero.tsx**

Find (line ~15):
```tsx
emailjs.init('YOUR_EMAILJS_PUBLIC_KEY')
```
Replace with your key:
```tsx
emailjs.init('pk_abc123xyz456')
```

Find (line ~22):
```tsx
await emailjs.send('YOUR_SERVICE_ID', 'YOUR_DOWNLOAD_TEMPLATE_ID', {
```
Replace with your keys:
```tsx
await emailjs.send('service_abc123xyz', 'template_xyz789', {
```

### **Step 6: Install Package**
```bash
npm install @emailjs/browser
```

### **Step 7: Test It!**
```bash
npm run dev
# Open http://localhost:3000
# Fill contact form and submit
# Check gavade.nextgen@gmail.com for email ✅
```

---

## 📋 Your Keys Checklist

Save these somewhere safe:

```
☐ Public Key: ________________________
☐ Service ID: ________________________
☐ Contact Template ID: ________________________
☐ Resume Template ID: ________________________
```

---

## ✅ What Happens

When someone:
1. **Fills contact form** → Email sent to gavade.nextgen@gmail.com
2. **Downloads resume** → Notification sent to gavade.nextgen@gmail.com
3. **Form submitted** → Success message shows ✅
4. **Error occurs** → Error message shows ❌

---

## 🎉 You're Done!

That's it! Your portfolio now:
- ✅ Accepts contact messages
- ✅ Sends them to your email
- ✅ Tracks resume downloads
- ✅ Shows user feedback

**Total setup time: ~5 minutes** ⏱️

---

## 🆘 If Something Goes Wrong

**Error: "Template Not Found"**
- Copy Template ID exactly from EmailJS
- Make sure you're using the right template ID in the right place

**Error: "Service Not Found"**
- Copy Service ID exactly from EmailJS
- Make sure Gmail is connected

**No email received**
- Check spam folder
- Wait a few seconds
- Check gavade.nextgen@gmail.com is correct
- Restart dev server

---

## 📞 Contact Info Updated

All emails now go to:
✅ **gavade.nextgen@gmail.com**

Changed from: yogeshgawade798@gmail.com

---

**Questions? Check EMAIL_SETUP_GUIDE.md for detailed instructions!** 📖
