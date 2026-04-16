import nodemailer from 'nodemailer';

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_PASS
    }
  });
};

// Send verification email
export const sendVerificationEmail = async (email, name, token) => {
  const transporter = createTransporter();

  const verificationUrl = `${process.env.CLIENT_URL}/verify-email/${token}`;

  const mailOptions = {
    from: `"FarmDirect" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: 'Verify Your FarmDirect Account',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #181d17; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #0d631b; margin: 0;">FarmDirect</h1>
          <p style="color: #707a6c; margin: 5px 0;">Empowering Farmers, Connecting Dealers</p>
        </div>

        <div style="background-color: #f7fbf0; padding: 30px; border-radius: 12px;">
          <h2 style="color: #181d17; margin-top: 0;">Welcome, ${name}!</h2>
          <p>Thank you for joining FarmDirect. Please verify your email address to complete your registration.</p>

          <div style="text-align: center; margin: 30px 0;">
            <a href="${verificationUrl}" style="background: linear-gradient(to right, #0d631b, #2e7d32); color: white; padding: 15px 30px; text-decoration: none; border-radius: 10px; font-weight: bold; display: inline-block;">
              Verify Email Address
            </a>
          </div>

          <p style="color: #707a6c; font-size: 14px;">
            If the button doesn't work, copy and paste this link into your browser:<br>
            <a href="${verificationUrl}" style="color: #0d631b; word-break: break-all;">${verificationUrl}</a>
          </p>

          <p style="color: #707a6c; font-size: 14px;">This link will expire in 24 hours.</p>
        </div>

        <div style="text-align: center; margin-top: 30px; color: #707a6c; font-size: 12px;">
          <p>© 2024 FarmDirect. Cultivating Trust.</p>
        </div>
      </body>
      </html>
    `
  };

  await transporter.sendMail(mailOptions);
};

// Send welcome email
export const sendWelcomeEmail = async (email, name, role) => {
  const transporter = createTransporter();

  const roleText = role === 'farmer'
    ? 'You can now list your crops and connect with verified dealers across India.'
    : 'You can now browse fresh produce and connect directly with verified farmers.';

  const mailOptions = {
    from: `"FarmDirect" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: 'Welcome to FarmDirect - Your Account is Verified!',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #181d17; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #0d631b; margin: 0;">FarmDirect</h1>
          <p style="color: #707a6c; margin: 5px 0;">Empowering Farmers, Connecting Dealers</p>
        </div>

        <div style="background-color: #f7fbf0; padding: 30px; border-radius: 12px;">
          <h2 style="color: #181d17; margin-top: 0;">🎉 Welcome aboard, ${name}!</h2>
          <p>Your email has been verified successfully. ${roleText}</p>

          <h3 style="color: #0d631b;">Getting Started:</h3>
          <ul style="color: #40493d;">
            ${role === 'farmer' ? `
              <li>Complete your profile with PAN verification</li>
              <li>Add your farm location for better visibility</li>
              <li>List your first crop</li>
              <li>Respond to quotes from dealers</li>
            ` : `
              <li>Complete your profile with GST verification</li>
              <li>Browse available crops in your region</li>
              <li>Send quotes to farmers</li>
              <li>Build your trust score with successful deals</li>
            `}
          </ul>

          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.CLIENT_URL}/dashboard" style="background: linear-gradient(to right, #0d631b, #2e7d32); color: white; padding: 15px 30px; text-decoration: none; border-radius: 10px; font-weight: bold; display: inline-block;">
              Go to Dashboard
            </a>
          </div>
        </div>

        <div style="text-align: center; margin-top: 30px; color: #707a6c; font-size: 12px;">
          <p>© 2024 FarmDirect. Cultivating Trust.</p>
        </div>
      </body>
      </html>
    `
  };

  await transporter.sendMail(mailOptions);
};

// Send quote notification
export const sendQuoteNotification = async (email, name, cropType, dealerName, offeredPrice) => {
  const transporter = createTransporter();

  const mailOptions = {
    from: `"FarmDirect" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: `New Quote for Your ${cropType}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #181d17; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #0d631b; margin: 0;">FarmDirect</h1>
        </div>

        <div style="background-color: #ffddb5; padding: 30px; border-radius: 12px;">
          <h2 style="color: #774c00; margin-top: 0;">New Quote Received!</h2>
          <p>Hello ${name},</p>
          <p><strong>${dealerName}</strong> has submitted a quote for your <strong>${cropType}</strong> listing.</p>
          <p style="font-size: 24px; font-weight: bold; color: #774c00;">₹${offeredPrice}</p>

          <div style="text-align: center; margin: 20px 0;">
            <a href="${process.env.CLIENT_URL}/farmer/dashboard" style="background: #774c00; color: white; padding: 12px 25px; text-decoration: none; border-radius: 10px; font-weight: bold; display: inline-block;">
              View Quote
            </a>
          </div>
        </div>

        <div style="text-align: center; margin-top: 30px; color: #707a6c; font-size: 12px;">
          <p>© 2024 FarmDirect. Cultivating Trust.</p>
        </div>
      </body>
      </html>
    `
  };

  await transporter.sendMail(mailOptions);
};
