// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Scroll to section function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Modal Functions
function openBookingModal() {
    document.getElementById('bookingModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
    document.getElementById('bookingModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function openDriverModal() {
    document.getElementById('driverModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeDriverModal() {
    document.getElementById('driverModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modals when clicking outside
window.addEventListener('click', (event) => {
    const bookingModal = document.getElementById('bookingModal');
    const driverModal = document.getElementById('driverModal');
    
    if (event.target === bookingModal) {
        closeBookingModal();
    }
    if (event.target === driverModal) {
        closeDriverModal();
    }
});

// Form Handling
document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        pickupLocation: document.getElementById('pickupLocation').value,
        deliveryLocation: document.getElementById('deliveryLocation').value,
        loadType: document.getElementById('loadType').value,
        weight: document.getElementById('weight').value,
        pickupDate: document.getElementById('pickupDate').value,
        instructions: document.getElementById('instructions').value
    };
    
    // Show loading state
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Processing...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showMessage('Load booking request submitted successfully! We will contact you soon.', 'success');
        
        // Close modal and reset form
        closeBookingModal();
        this.reset();
        
        // Send email notification
        sendEmailNotification('Load Booking', formData);
        
        // In a real application, you would send this data to your backend
        console.log('Load booking data:', formData);
    }, 2000);
});

document.getElementById('driverForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('driverName').value,
        email: document.getElementById('driverEmail').value,
        phone: document.getElementById('driverPhone').value,
        vehicleType: document.getElementById('vehicleType').value,
        licenseNumber: document.getElementById('licenseNumber').value,
        areasCovered: document.getElementById('areasCovered').value,
        csFleetNumber: document.getElementById('csFleetNumber').value
    };
    
    // Show loading state
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Registering...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showMessage('Driver registration successful! You will be added to our WhatsApp group for load updates and communication.', 'success');
        
        // Close modal and reset form
        closeDriverModal();
        this.reset();
        
        // Send email notification
        sendEmailNotification('Driver Registration', formData);
        
        // In a real application, you would send this data to your backend
        console.log('Driver registration data:', formData);
    }, 2000);
});

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = {
        name: this.querySelector('input[type="text"]').value,
        email: this.querySelector('input[type="email"]').value,
        phone: this.querySelector('input[type="tel"]').value,
        message: this.querySelector('textarea').value
    };
    
    // Show loading state
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.innerHTML = '<span class="loading"></span> Sending...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Show success message
        showMessage('Message sent successfully! We will get back to you soon.', 'success');
        
        // Reset form
        this.reset();
        
        // In a real application, you would send this data to your backend
        console.log('Contact form data:', formData);
    }, 2000);
});

// Message display function
function showMessage(text, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    // Create new message
    const message = document.createElement('div');
    message.className = `message ${type}`;
    message.textContent = text;
    
    // Insert message at the top of the page
    document.body.insertBefore(message, document.body.firstChild);
    
    // Auto-remove message after 5 seconds
    setTimeout(() => {
        message.remove();
    }, 5000);
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = '#fff';
        navbar.style.backdropFilter = 'none';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .contact-item, .driver-info');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// WhatsApp and Instagram link handlers
document.addEventListener('DOMContentLoaded', () => {
    // WhatsApp group link - now directly opens the group
    const whatsappLinks = document.querySelectorAll('.whatsapp-link, .whatsapp-btn');
    whatsappLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Link already has the correct URL, just ensure it opens in new tab
            if (!link.target) {
                link.target = '_blank';
            }
        });
    });
    
    // Instagram link
    const instagramLink = document.querySelector('.instagram-link');
    if (instagramLink) {
        instagramLink.addEventListener('click', (e) => {
            e.preventDefault();
            // Replace with your actual Instagram profile
            const instagramUrl = 'https://instagram.com/your-instagram-profile';
            window.open(instagramUrl, '_blank');
        });
    }
});

// Load management system (for admin use)
class LoadManager {
    constructor() {
        this.loads = JSON.parse(localStorage.getItem('loads')) || [];
        this.drivers = JSON.parse(localStorage.getItem('drivers')) || [];
    }
    
    addLoad(loadData) {
        const load = {
            id: Date.now(),
            ...loadData,
            status: 'pending',
            assignedDriver: null,
            createdAt: new Date().toISOString()
        };
        this.loads.push(load);
        this.saveLoads();
        return load;
    }
    
    addDriver(driverData) {
        const driver = {
            id: Date.now(),
            ...driverData,
            status: 'active',
            joinedAt: new Date().toISOString()
        };
        this.drivers.push(driver);
        this.saveDrivers();
        return driver;
    }
    
    assignLoad(loadId, driverId) {
        const load = this.loads.find(l => l.id === loadId);
        const driver = this.drivers.find(d => d.id === driverId);
        
        if (load && driver) {
            load.assignedDriver = driverId;
            load.status = 'assigned';
            this.saveLoads();
            return true;
        }
        return false;
    }
    
    getAvailableDrivers() {
        return this.drivers.filter(driver => driver.status === 'active');
    }
    
    getPendingLoads() {
        return this.loads.filter(load => load.status === 'pending');
    }
    
    saveLoads() {
        localStorage.setItem('loads', JSON.stringify(this.loads));
    }
    
    saveDrivers() {
        localStorage.setItem('drivers', JSON.stringify(this.drivers));
    }
}

// Initialize load manager
const loadManager = new LoadManager();

// Email notification function using Vercel API
async function sendEmailNotification(type, data) {
    try {
        const response = await fetch('/api/send-email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                type: type,
                data: data
            })
        });

        const result = await response.json();

        if (result.success) {
            console.log('Email sent successfully!');
            showMessage('Email notification sent successfully!', 'success');
        } else {
            throw new Error(result.error || 'Failed to send email');
        }
    } catch (error) {
        console.error('Email sending failed:', error);
        // Fallback to mailto if API fails
        fallbackEmailNotification(type, data);
    }
}

// Fallback email function
function fallbackEmailNotification(type, data) {
    let emailContent = `New ${type}:\n\n`;
    
    if (type === 'Load Booking') {
        emailContent += `Pickup: ${data.pickupLocation}\n`;
        emailContent += `Delivery: ${data.deliveryLocation}\n`;
        emailContent += `Type: ${data.loadType}\n`;
        emailContent += `Weight: ${data.weight}kg\n`;
        emailContent += `Date: ${data.pickupDate}\n`;
        if (data.instructions) {
            emailContent += `Instructions: ${data.instructions}\n`;
        }
    } else if (type === 'Driver Registration') {
        emailContent += `Name: ${data.name}\n`;
        emailContent += `Email: ${data.email}\n`;
        emailContent += `Phone: ${data.phone}\n`;
        emailContent += `Vehicle: ${data.vehicleType}\n`;
        emailContent += `License: ${data.licenseNumber}\n`;
        emailContent += `Areas: ${data.areasCovered}\n`;
        emailContent += `CS Fleet: ${data.csFleetNumber}\n`;
    }
    
    const subject = encodeURIComponent(`New ${type} - Al Buraq Logistics`);
    const body = encodeURIComponent(emailContent);
    const mailtoLink = `mailto:madnikhan1@gmail.com?subject=${subject}&body=${body}`;
    
    window.open(mailtoLink);
    console.log('Fallback email notification prepared:', emailContent);
}

// Video background handling
document.addEventListener('DOMContentLoaded', function() {
    const heroVideo = document.querySelector('.hero-video video');
    const heroSection = document.querySelector('.hero');
    
    if (heroVideo) {
        // Add class when video loads
        heroVideo.addEventListener('loadeddata', function() {
            heroSection.classList.add('video-loaded');
        });
        
        // Handle video loading errors
        heroVideo.addEventListener('error', function() {
            console.log('Video failed to load, using fallback background');
            heroSection.classList.remove('video-loaded');
        });
        
        // Pause video on mobile to save bandwidth
        if (window.innerWidth <= 768) {
            heroVideo.pause();
        }
    }
});

// Admin dashboard functions (for future implementation)
function showAdminDashboard() {
    // This would show an admin dashboard for managing loads and drivers
    console.log('Admin dashboard would be implemented here');
}

// Real-time notifications (placeholder for future WebSocket implementation)
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #2563eb;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Add CSS for notification animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
