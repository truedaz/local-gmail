/**
 * Test script to send a test email using the email utility.
 *
 * Usage:
 *   node test-send-email.js
 *
 * Make sure your .env file is configured with valid Gmail SMTP credentials.
 */

require('dotenv').config();
const { sendEmail, validateConfig } = require('./lib/email');

async function main() {
  // Validate configuration first
  const { valid, missing } = validateConfig();
  if (!valid) {
    console.error(
      `❌ Missing required environment variables: ${missing.join(', ')}`
    );
    console.error('   Please update your .env file and try again.');
    process.exit(1);
  }

  const to = process.env.TEST_RECIPIENT || process.env.EMAIL_FROM;
  const subject = 'Test Email from Transfers Project';
  const text = 'This is a test email sent from the Transfers project email utility.\n\nIf you received this, the SMTP configuration is working correctly.';
  const html = `
    <h2>Test Email</h2>
    <p>This is a test email sent from the <strong>Transfers</strong> project email utility.</p>
    <p>If you received this, the SMTP configuration is working correctly.</p>
    <hr>
    <p style="color: #666; font-size: 12px;">Sent at: ${new Date().toISOString()}</p>
  `;

  try {
    console.log(`📧 Sending test email to: ${to}`);
    console.log(`   Subject: ${subject}`);
    console.log('   Please wait...\n');

    const info = await sendEmail({ to, subject, text, html });

    console.log(`\n✅ Test email sent successfully!`);
    console.log(`   Message ID: ${info.messageId}`);
    console.log(`   Response: ${info.response}`);
  } catch (err) {
    console.error(`\n❌ Failed to send test email:`);
    console.error(`   ${err.message}`);
    process.exit(1);
  }
}

main();