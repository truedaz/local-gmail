# Transfers - Email Utility

A local email-sending utility that uses Gmail SMTP with TLS to send emails. Credentials are managed via environment variables — never hardcoded.

## Prerequisites

- [Node.js](https://nodejs.org/) (v14 or later)
- A Gmail account with an [App Password](https://support.google.com/accounts/answer/185833) generated

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example environment file and fill in your credentials:

```bash
cp .env.example .env
```

Edit `.env` with your Gmail SMTP credentials:

| Variable              | Description                                      |
|-----------------------|--------------------------------------------------|
| `GMAIL_SMTP_HOST`     | Gmail SMTP server (default: `smtp.gmail.com`)    |
| `GMAIL_SMTP_PORT`     | SMTP port with TLS (default: `587`)              |
| `GMAIL_USERNAME`      | Your full Gmail address                          |
| `GMAIL_APP_PASSWORD`  | 16-character Gmail App Password (no spaces)      |
| `EMAIL_FROM`          | The sender email address (usually your Gmail)    |

> **Note:** You must use a [Gmail App Password](https://support.google.com/accounts/answer/185833), not your normal Gmail password. App Passwords require 2-Factor Authentication to be enabled on your Google Account.

### 3. Run the test script

```bash
node test-send-email.js
```

The test script will send an email to the address specified in `EMAIL_FROM`. To send to a different address, set the `TEST_RECIPIENT` environment variable:

```bash
TEST_RECIPIENT=someone@example.com node test-send-email.js
```

## Usage (in your own code)

```js
require('dotenv').config();
const { sendEmail } = require('./lib/email');

await sendEmail({
  to: 'recipient@example.com',
  subject: 'Hello from Transfers',
  text: 'This is the plain text body.',
  html: '<h1>Hello</h1><p>This is the HTML body.</p>', // optional
});
```

## API

### `sendEmail(options)`

Sends an email via Gmail SMTP.

| Option    | Type     | Required | Description                  |
|-----------|----------|----------|------------------------------|
| `to`      | `string` | Yes      | Recipient email address      |
| `subject` | `string` | Yes      | Email subject line            |
| `text`    | `string` | Yes      | Plain-text email body         |
| `html`    | `string` | No       | HTML email body               |

Returns a `Promise` that resolves with Nodemailer's `SentMessageInfo` object.

Throws an error if:
- Required fields (`to`, `subject`, `text`) are missing.
- Required environment variables are not set.
- SMTP connection or sending fails.

### `validateConfig()`

Checks that all required environment variables are present.

Returns `{ valid: boolean, missing: string[] }`.

## Security

- Credentials are loaded from `.env` — never hardcoded in source.
- Credentials are never printed to logs.
- `.env` is not committed to version control (add it to `.gitignore`).
- The `.env.example` file provides a safe template.

## Project Structure

```
.
├── .env.example          # Environment variable template
├── lib/
│   └── email.js          # Email utility module
├── test-send-email.js    # Test script
├── package.json
└── README.md