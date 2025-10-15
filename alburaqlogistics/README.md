# Al Buraq Logistics Nationwide - Website

A comprehensive logistics management website for Al Buraq Logistics, providing nationwide logistics solutions across the UK.

## Features

### 🚛 **Main Website (index.html)**
- **Modern, responsive design** with mobile-first approach
- **Load booking system** for customers to request logistics services
- **Driver registration portal** for joining the logistics network
- **Social media integration** with WhatsApp and Instagram groups
- **Real-time contact forms** with validation
- **Professional service showcase** with animated elements

### 📊 **Admin Dashboard (admin.html)**
- **Comprehensive load management** with status tracking
- **Driver management system** with availability tracking
- **Load assignment interface** for matching loads with drivers
- **Analytics and reporting** with interactive charts
- **Data export functionality** for record keeping
- **Real-time statistics** and activity monitoring

## Key Features for Your Business

### 1. **Load Management System**
- Customers can book loads through the website
- Admin can manage all load requests
- Automatic load assignment to available drivers
- Status tracking (Pending → Assigned → In Transit → Completed)

### 2. **Driver Network Management**
- Driver registration with CS Fleet membership integration
- WhatsApp and Instagram group integration
- Driver availability and location tracking
- Vehicle type and capacity management

### 3. **Assignment System**
- Visual load-to-driver matching interface
- Drag-and-drop assignment functionality
- Automatic notifications for assignments
- Real-time status updates

### 4. **Social Media Integration**
- Direct links to WhatsApp driver groups
- Instagram integration for community building
- Social sharing capabilities
- Community engagement features

## How to Use

### For Customers:
1. Visit the main website
2. Click "Book a Load" to request logistics services
3. Fill in pickup/delivery details, load type, and weight
4. Submit the request - it will be assigned to an available driver

### For Drivers:
1. Click "Join as Driver" to register
2. Provide vehicle details, license, and CS Fleet membership number
3. Specify areas you can cover
4. Get added to WhatsApp and Instagram groups
5. Receive load assignments through the system

### For Admin:
1. Access the admin dashboard at `admin.html`
2. Monitor all loads and driver activity
3. Assign loads to available drivers
4. Track performance and generate reports
5. Export data for record keeping

## Technical Features

### Frontend:
- **Responsive Design**: Works on all devices (mobile, tablet, desktop)
- **Modern UI/UX**: Clean, professional interface with smooth animations
- **Form Validation**: Client-side validation for all forms
- **Local Storage**: Data persistence without backend requirements
- **Chart.js Integration**: Interactive analytics and reporting

### Backend Integration Ready:
- **RESTful API Structure**: Ready for backend integration
- **Database Schema**: Structured for easy database implementation
- **Authentication System**: Framework for user login/logout
- **Real-time Updates**: WebSocket-ready for live updates

## File Structure

```
alburaqlogistics/
├── index.html              # Main website
├── admin.html              # Admin dashboard
├── styles.css              # Main website styles
├── admin-styles.css        # Admin dashboard styles
├── script.js              # Main website JavaScript
├── admin-script.js        # Admin dashboard JavaScript
└── README.md              # This file
```

## Getting Started

1. **Open the website**: Simply open `index.html` in any modern web browser
2. **Access admin**: Open `admin.html` for the management dashboard
3. **No installation required**: Everything runs in the browser
4. **Data persistence**: Uses browser localStorage for data storage

## Video Background Setup

### **After Deployment:**
1. **Upload your video** to the root directory of your deployed site
2. **Rename it** to `hero-video.mp4`
3. **Update the HTML** to use video instead of logo:

```html
<!-- Replace this line in index.html -->
<img src="logo.png" alt="Buraq Logistics Logo" class="hero-logo-image">

<!-- With this -->
<video autoplay muted loop playsinline>
    <source src="hero-video.mp4" type="video/mp4">
</video>
```

### **Video Requirements:**
- **File size**: Under 25MB (optimized for web)
- **Format**: MP4 (H.264 codec)
- **Duration**: 10-30 seconds (will loop)
- **Resolution**: 1920x1080 or 1280x720

## Customization

### Adding Your Contact Information:
1. Update phone numbers in `index.html`
2. Add your WhatsApp group links
3. Update Instagram profile links
4. Modify company details in the footer

### Styling:
- Modify `styles.css` for main website appearance
- Update `admin-styles.css` for dashboard styling
- Change colors, fonts, and layouts as needed

### Functionality:
- Extend `script.js` for additional features
- Modify `admin-script.js` for admin functionality
- Add new forms and features as required

## Future Enhancements

### Recommended Additions:
1. **Backend Integration**: Connect to a real database
2. **Payment Processing**: Integrate payment gateways
3. **Real-time Tracking**: GPS integration for live tracking
4. **Mobile App**: Native mobile application
5. **Email Notifications**: Automated email system
6. **SMS Integration**: Text message notifications
7. **API Integration**: Connect with CS Fleet and other services

### Advanced Features:
1. **Route Optimization**: AI-powered route planning
2. **Fleet Management**: Vehicle tracking and maintenance
3. **Financial Reporting**: Revenue and expense tracking
4. **Customer Portal**: Self-service customer accounts
5. **Driver App**: Mobile app for drivers
6. **Analytics Dashboard**: Advanced business intelligence

## Support

For technical support or customization requests, contact your development team.

## License

This website is proprietary to Al Buraq Logistics Nationwide.

---

**Al Buraq Logistics Nationwide** - Connecting businesses with reliable drivers across the UK.
