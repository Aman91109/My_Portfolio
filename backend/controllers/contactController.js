const Message = require('../models/Message');
const nodemailer = require('nodemailer');

// In-memory fallback store for when DB is unavailable
const inMemoryMessages = [];

// @desc    Submit a new contact message
// @route   POST /api/contact
// @access  Public
const submitMessage = async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ message: 'Please provide all fields' });
        }

        // Try to save to database, fallback to in-memory
        let savedMessage = null;
        try {
            savedMessage = await Message.create({ name, email, message });
            console.log('Message saved to database successfully');
        } catch (dbError) {
            console.warn('DB save failed, storing in-memory:', dbError.message);
            const memMsg = { name, email, message, createdAt: new Date() };
            inMemoryMessages.push(memMsg);
            savedMessage = memMsg;
        }

        // Send email notification
        try {
            if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
                const transporter = nodemailer.createTransport({
                    service: 'gmail',
                    auth: {
                        user: process.env.EMAIL_USER,
                        pass: process.env.EMAIL_PASS
                    }
                });

                const mailOptions = {
                    from: process.env.EMAIL_USER,
                    to: process.env.EMAIL_USER,
                    subject: `New Portfolio Message from ${name}`,
                    text: `You have received a new message from your portfolio contact form.\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
                    html: `
                        <h3>New Portfolio Contact</h3>
                        <p><strong>Name:</strong> ${name}</p>
                        <p><strong>Email:</strong> ${email}</p>
                        <p><strong>Message:</strong></p>
                        <p>${message}</p>
                    `
                };

                await transporter.sendMail(mailOptions);
                console.log('Email notification sent successfully');
            } else {
                console.warn('EMAIL_USER or EMAIL_PASS not configured. Skipping email notification.');
            }
        } catch (emailError) {
            console.error('Error sending email:', emailError.message);
            // Don't fail the whole request just because email failed
        }

        res.status(201).json({ message: 'Message transmitted successfully ✅', data: savedMessage });
    } catch (error) {
        console.error('Contact form error:', error);
        res.status(500).json({ message: 'Failed to transmit message' });
    }
};

module.exports = {
    submitMessage
};
