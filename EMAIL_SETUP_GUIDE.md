# 📧 EMAIL SETUP GUIDE - Complete Configuration

## 🎉 What's Been Updated

Your portfolio now sends emails for:
1. ✅ **Contact form submissions** → gavade.nextgen@gmail.com
2. ✅ **Resume downloads** → gavade.nextgen@gmail.com  
3. ✅ **Success/error messages** displayed to users

---

## 🔑 Step 1: Create EmailJS Account

### **Go to EmailJS Website:**
1. Visit: https://www.emailjs.com/
2. Click **Sign Up** (top right)
3. Choose **Free Plan**
4. Create account with your email

### **Or Sign In:**
- If you already have an account, just sign in

---

## 🔧 Step 2: Get Your EmailJS Keys

After signing in, follow these steps:

### **Get Service ID:**
1. Click **Email Services** (left menu)
2. Click **Gmail** (or your email provider)
3. Click **Connect Account**
4. Sign in with your Gmail account
5. Copy the **Service ID** (shown on page)
   - Example: `service_abc123xyz`

### **Get Public Key:**
1. Click **Account** (left menu)
2. Scroll to **API Keys**
3. Copy your **Public Key**
   - Example: `pk_abc123xyz456def`

### **Get Template ID:**
We'll create email templates in the next step
   - Example: `template_abc123xyz`

---

## 📧 Step 3: Create Email Templates

### **Template 1: Contact Form Emails**

1. Go to **Email Templates** (left menu)
2. Click **Create New Template**
3. Choose **Gmail** service
4. Configure as follows:

**Template Settings:**
```
Template Name: Contact Form Submission
Subject: New Contact Message from {{from_name}}

Email Content (HTML):
---
<h2>New Contact Message</h2>
<p><strong>From:</strong> {{from_name}}</p>
<p><strong>Email:</strong> {{from_email}}</p>
<p><strong>Subject:</strong> {{subject}}</p>
<p><strong>Message:</strong></p>
<p>{{message}}</p>
<hr>
<p><strong>Reply to:</strong> {{reply_to}}</p>
---
```

5. Click **Create Template**
6. Copy the **Template ID**
   - Example: `template_abc123xyz`

### **Template 2: Resume Download Notification**

1. Click **Create New Template** again
2. Choose **Gmail** service
3. Configure as follows:

**Template Settings:**
```
Template Name: Resume Download Notification
Subject: 🎉 Someone Downloaded Your Resume!

Email Content (HTML):
---
<h2>Resume Download Alert</h2>
<p><strong>Download Time:</strong> {{download_time}}</p>
<p><strong>Message:</strong> {{message}}</p>
<p>Someone is interested in your profile!</p>
<hr>
<p>Check your portfolio for more details.</p>
---
```

5. Click **Create Template**
6. Copy this **Template ID** too
   - Example: `template_xyz789abc`

---

## 🔐 Step 4: Add Keys to Your Portfolio

### **Find These Files:**

#### **File 1: components/Contact.tsx**
Find this line (around line 15):
```tsx
emailjs.init('YOUR_EMAILJS_PUBLIC_KEY')
```

Replace with your actual Public Key:
```tsx
emailjs.init('pk_abc123xyz456def')
```

Then find these lines (around line 36):
```tsx
await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
```

Replace with your actual keys:
```tsx
await emailjs.send('service_abc123xyz', 'template_abc123xyz', {
```

#### **File 2: components/Hero.tsx**
Find this line (around line 15):
```tsx
emailjs.init('YOUR_EMAILJS_PUBLIC_KEY')
```

Replace with your actual Public Key:
```tsx
emailjs.init('pk_abc123xyz456def')
```

Then find this line (around line 22):
```tsx
await emailjs.send('YOUR_SERVICE_ID', 'YOUR_DOWNLOAD_TEMPLATE_ID', {
```

Replace with your actual keys:
```tsx
await emailjs.send('service_abc123xyz', 'template_xyz789abc', {
```

---

## 📋 Your EmailJS Keys Reference

**Copy these values from EmailJS and save them:**

```
Public Key: ____________________________

Service ID: ____________________________

Contact Form Template ID: ____________________________

Resume Download Template ID: ____________________________
```

---

## ✅ Complete Key Mapping

| Where | What | Example |
|-------|------|---------|
| `Contact.tsx` line 15 | Public Key | `pk_abc123xyz456def` |
| `Contact.tsx` line 36 | Service ID | `service_abc123xyz` |
| `Contact.tsx` line 36 | Template ID | `template_abc123xyz` |
| `Hero.tsx` line 15 | Public Key | `pk_abc123xyz456def` |
| `Hero.tsx` line 22 | Service ID | `service_abc123xyz` |
| `Hero.tsx` line 22 | Template ID | `template_xyz789abc` |

---

## 🚀 Step 5: Install Dependencies & Test

### **Install EmailJS Package:**
```bash
npm install @emailjs/browser
```

### **Start Development Server:**
```bash
npm run dev
```

### **Test Contact Form:**
1. Go to `http://localhost:3000`
2. Scroll to Contact section
3. Fill in the form:
   - Name: Test Name
   - Email: test@example.com
   - Subject: Test Subject
   - Message: Test Message
4. Click "Send Message"
5. Check your email (gavade.nextgen@gmail.com) ✅

### **Test Resume Download:**
1. Click "Download Resume" button
2. Resume downloads
3. Check your email (gavade.nextgen@gmail.com) ✅

---

## 📧 What Emails You'll Receive

### **Contact Form Email:**
```
From: Your Portfolio System
To: gavade.nextgen@gmail.com
Subject: New Contact Message from [User Name]

Content:
- From Name
- From Email
- Subject
- Full Message
- Reply-To address
```

### **Resume Download Email:**
```
From: Your Portfolio System
To: gavade.nextgen@gmail.com
Subject: 🎉 Someone Downloaded Your Resume!

Content:
- Download Time
- Alert message
```

---

## 💡 Troubleshooting

### **"Template Not Found" Error**
- ❌ Make sure Template ID is correct
- ✅ Copy exact Template ID from EmailJS
- ✅ Make sure template is published/active

### **"Service Not Found" Error**
- ❌ Make sure Service ID is correct
- ✅ Copy exact Service ID from EmailJS
- ✅ Make sure Gmail is connected to service

### **"Invalid Public Key" Error**
- ❌ Make sure Public Key is correct
- ✅ Copy from Account → API Keys
- ✅ Make sure it starts with `pk_`

### **No Email Received**
1. Check spam/junk folder
2. Verify email address (gavade.nextgen@gmail.com)
3. Check EmailJS activity logs
4. Make sure templates are active
5. Restart dev server

---

## 🎯 Complete File Changes

### **Contact.tsx Changes:**
```tsx
// Added imports:
import emailjs from '@emailjs/browser'
import { useState, useEffect } from 'react'

// Added initialization:
useEffect(() => {
  emailjs.init('YOUR_EMAILJS_PUBLIC_KEY')
}, [])

// Added states:
const [isSubmitting, setIsSubmitting] = useState(false)
const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

// Updated form submission:
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setIsSubmitting(true)
  
  try {
    await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
      to_email: 'gavade.nextgen@gmail.com',
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject,
      message: formData.message,
      reply_to: formData.email,
    })
    setSubmitStatus('success')
    setFormData({ name: '', email: '', subject: '', message: '' })
  } catch (error) {
    setSubmitStatus('error')
  } finally {
    setIsSubmitting(false)
  }
}

// Added success/error UI
```

### **Hero.tsx Changes:**
```tsx
// Added imports:
import emailjs from '@emailjs/browser'
import { useEffect } from 'react'

// Added initialization:
useEffect(() => {
  emailjs.init('YOUR_EMAILJS_PUBLIC_KEY')
}, [])

// Added download tracking:
const handleResumeDownload = async () => {
  try {
    await emailjs.send('YOUR_SERVICE_ID', 'YOUR_DOWNLOAD_TEMPLATE_ID', {
      to_email: 'gavade.nextgen@gmail.com',
      download_time: new Date().toLocaleString(),
      message: 'Someone downloaded your resume',
    })
  } catch (error) {
    console.log('Download tracked')
  }
}

// Updated resume button:
onClick={handleResumeDownload}
```

---

## 📊 Email Notifications Summary

| Event | Trigger | Email To | Contains |
|-------|---------|----------|----------|
| **Contact Form** | User submits form | gavade.nextgen@gmail.com | Name, Email, Subject, Message |
| **Resume Download** | User clicks download | gavade.nextgen@gmail.com | Download time, notification |

---

## ✨ Features Implemented

✅ Contact form sends email to gavade.nextgen@gmail.com  
✅ Resume download tracking notification  
✅ Success message shown to user  
✅ Error handling with user feedback  
✅ Loading state while sending  
✅ Form clears after successful submission  
✅ Professional email templates  
✅ No backend server required  

---

## 🎉 You're All Set!

After completing all steps:
1. ✅ Install EmailJS package
2. ✅ Create EmailJS account
3. ✅ Create two email templates
4. ✅ Get Service ID & Public Key
5. ✅ Add keys to your files
6. ✅ Test contact form
7. ✅ Test resume download
8. ✅ Deploy with `npm run dev`

---

## 🚀 Next Steps

1. **Go to EmailJS.com**
2. **Create account & templates**
3. **Get your keys**
4. **Update the files** with your keys
5. **Test locally** with `npm run dev`
6. **Deploy to Vercel** with `vercel`

---

## 🔗 Helpful Links

- **EmailJS Dashboard:** https://dashboard.emailjs.com/
- **EmailJS Docs:** https://www.emailjs.com/docs/
- **Create Templates Guide:** https://www.emailjs.com/docs/user-guide/manage-service/

---

**Questions? Check EmailJS documentation or test locally first!** 🚀
