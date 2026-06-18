# Objective

Create a local email-sending utility for this project that uses Gmail SMTP credentials stored in a `.env` file.

## Requirements

* Use environment variables only for credentials.
* Do not hardcode usernames, passwords, tokens, or API keys.
* Create a `.env.example` file showing required variables.
* Use Gmail SMTP with TLS.
* Load configuration from `.env`.
* Provide a reusable function for sending emails.
* Include error handling and logging.
* Create a simple test script that sends a test email.
* Add setup instructions to a README.

## Expected Environment Variables

GMAIL_SMTP_HOST=smtp.gmail.com
GMAIL_SMTP_PORT=587
GMAIL_USERNAME=
GMAIL_APP_PASSWORD=
EMAIL_FROM=

## Deliverables

1. Email utility module.
2. `.env.example`
3. Test script.
4. README with setup instructions.

## Notes

* Use a Gmail App Password, not a normal Gmail password.
* Never print credentials to logs.
* Validate that all required environment variables are present before sending email.
* Keep the implementation simple and production-ready.
* Test send and recieve email