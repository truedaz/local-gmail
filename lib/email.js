const nodemailer = require('nodemailer');
require('dotenv').config();

/**
 * Validates that all required environment variables are present.
 * @returns {{ valid: boolean, missing: string[] }}
 */
function validateConfig() {
  const required = [
    'GMAIL_SMTP_HOST',
    'GMAIL_SMTP_PORT',
    'GMAIL_USERNAME',
    'GMAIL_APP_PASSWORD',
    'EMAIL_FROM',
  ];

  const missing = required.filter((key) => !process.env[key]);

  return {
    valid: missing.length === 0,
    missing,
  };
}

/**
 * Creates a Nodemailer transporter using Gmail SMTP configuration.
 * @returns {import('nodemailer').Transporter}
 */
function createTransporter() {
  const config = {
    host: process.env.GMAIL_SMTP_HOST,
    port: parseInt(process.env.GMAIL_SMTP_PORT, 10),
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.GMAIL_USERNAME,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
    tls: {
      minVersion: 'TLSv1.2',
    },
  };

  return nodemailer.createTransport(config);
}

/**
 * Sends an email using Gmail SMTP.
 *
 * @param {Object} options
 * @param {string} options.to - Recipient email address.
 * @param {string} options.subject - Email subject line.
 * @param {string} options.text - Plain-text body of the email.
 * @param {string} [options.html] - HTML body of the email (optional).
 * @returns {Promise<import('nodemailer').SentMessageInfo>}
 *
 * @throws {Error} If configuration is invalid or sending fails.
 */
async function sendEmail({ to, subject, text, html } = {}) {
  // Validate required fields
  if (!to || !subject || !text) {
    throw new Error(
      'Missing required email fields: "to", "subject", and "text" are required.'
    );
  }

  // Validate environment configuration
  const { valid, missing } = validateConfig();
  if (!valid) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}`
    );
  }

  const transporter = createTransporter();

  const mailOptions = {
    from: `"${process.env.EMAIL_FROM}" <${process.env.EMAIL_FROM}>`,
    to,
    subject,
    text,
    ...(html && { html }),
  };

  const info = await transporter.sendMail(mailOptions);

  console.log(`Email sent successfully: ${info.messageId}`);
  return info;
}

module.exports = { sendEmail, validateConfig };