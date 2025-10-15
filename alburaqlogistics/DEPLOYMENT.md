# Vercel Deployment Guide for Al Buraq Logistics

## 🚀 **Vercel Setup - UNLIMITED Form Submissions**

### **Step 1: Create Vercel Account**
1. Go to [vercel.com](https://vercel.com)
2. Sign up with your GitHub account
3. Connect your GitHub repository

### **Step 2: Set Up Gmail App Password**
1. Go to your Google Account settings
2. Enable 2-Factor Authentication
3. Go to "App passwords" section
4. Generate a new app password for "Mail"
5. Copy the 16-character password

### **Step 3: Deploy to Vercel**
1. **Option A: GitHub Integration (Recommended)**
   - Push your code to GitHub
   - Connect repository to Vercel
   - Auto-deploy on every push

2. **Option B: Direct Upload**
   - Install Vercel CLI: `npm i -g vercel`
   - Run `vercel` in your project folder
   - Follow the prompts

### **Step 4: Configure Environment Variables**
In Vercel Dashboard:
1. Go to your project
2. Click "Settings" → "Environment Variables"
3. Add: `GMAIL_APP_PASSWORD` = your 16-character app password
4. Redeploy the project

### **Step 5: Test the Forms**
1. Visit your live website
2. Submit a test booking
3. Check your Gmail inbox
4. Verify email notifications work

## 📧 **Email Notifications**

### **What You'll Receive:**
- **Load Bookings** → Direct to madnikhan1@gmail.com
- **Driver Registrations** → Direct to madnikhan1@gmail.com
- **Unlimited submissions** → No monthly limits
- **Professional formatting** → Clean, organized emails

### **Email Format:**
```
Subject: New Load Booking - Al Buraq Logistics

New Load Booking Request:

Pickup Location: London, UK
Delivery Location: Manchester, UK
Load Type: General Freight
Weight: 500kg
Pickup Date: 2024-01-15
Special Instructions: Handle with care

Time: 1/15/2024, 2:30:45 PM

Please contact the customer to confirm the booking.
```

## 🔧 **File Structure**
```
alburaqlogistics/
├── api/
│   └── send-email.js          # Vercel serverless function
├── index.html                 # Main website
├── admin.html                 # Admin dashboard
├── styles.css                 # Main styles
├── admin-styles.css           # Admin styles
├── script.js                  # Main JavaScript
├── admin-script.js            # Admin JavaScript
├── package.json               # Dependencies
├── vercel.json               # Vercel configuration
└── logo.png                  # Your logo
```

## 💡 **Benefits of Vercel**

### **Unlimited Features:**
- ✅ **Unlimited form submissions**
- ✅ **Unlimited bandwidth**
- ✅ **Unlimited deployments**
- ✅ **Custom domains**
- ✅ **SSL certificates**
- ✅ **Global CDN**

### **Performance:**
- ✅ **Fast loading** - Global CDN
- ✅ **Auto-scaling** - Handles traffic spikes
- ✅ **99.9% uptime** - Reliable hosting
- ✅ **Mobile optimized** - Fast on all devices

## 🚨 **Troubleshooting**

### **If Emails Don't Send:**
1. Check Gmail app password is correct
2. Verify environment variable is set
3. Check Vercel function logs
4. Test with a simple email first

### **If Forms Don't Submit:**
1. Check browser console for errors
2. Verify API endpoint is working
3. Test with different browsers
4. Check network connectivity

## 📞 **Support**
- Vercel Documentation: [vercel.com/docs](https://vercel.com/docs)
- Gmail App Passwords: [support.google.com](https://support.google.com/accounts/answer/185833)

---

**Your website will have UNLIMITED form submissions and professional email notifications!** 🎉
