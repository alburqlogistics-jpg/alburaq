const nodemailer = require('nodemailer');

export default async function handler(req, res) {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { type, data } = req.body;

        // Email content based on form type
        let emailContent = '';
        let subject = '';

        if (type === 'Load Booking') {
            subject = 'New Load Booking - Al Buraq Logistics';
            emailContent = `
New Load Booking Request:

Pickup Location: ${data.pickupLocation}
Delivery Location: ${data.deliveryLocation}
Load Type: ${data.loadType}
Weight: ${data.weight}kg
Pickup Date: ${data.pickupDate}
Special Instructions: ${data.instructions || 'None'}

Time: ${new Date().toLocaleString()}

Please contact the customer to confirm the booking.
            `;
        } else if (type === 'Driver Registration') {
            subject = 'New Driver Registration - Al Buraq Logistics';
            emailContent = `
New Driver Registration:

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Vehicle Type: ${data.vehicleType}
License Number: ${data.licenseNumber}
Areas Covered: ${data.areasCovered}
CS Fleet Number: ${data.csFleetNumber}

Time: ${new Date().toLocaleString()}

Please add this driver to your WhatsApp group.
            `;
        }

        // Create transporter
        const transporter = nodemailer.createTransporter({
            service: 'gmail',
            auth: {
                user: 'madnikhan1@gmail.com',
                pass: process.env.GMAIL_APP_PASSWORD
            }
        });

        const mailOptions = {
            from: 'madnikhan1@gmail.com',
            to: 'madnikhan1@gmail.com',
            subject: subject,
            text: emailContent,
            html: emailContent.replace(/\n/g, '<br>')
        };

        await transporter.sendMail(mailOptions);

        res.status(200).json({ 
            success: true, 
            message: 'Email sent successfully' 
        });

    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({ 
            success: false, 
            error: 'Failed to send email' 
        });
    }
}
