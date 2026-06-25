require('dotenv').config();
const nodemailer = require('nodemailer');

const authEnabled = process.env.SMTP_AUTH_ENABLED === 'true';

const transporter = nodemailer.createTransport({
  host: '127.0.0.1',
  port: Number(process.env.PORT) || 2525,
  secure: false,
  tls: { rejectUnauthorized: false },
  ...(authEnabled && {
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  })
});

const mail = {
  from: 'sender@example.com',
  to: 'recipient@example.com',
  subject: 'Test inbound-email',
  text: 'Hello from a test email!',
  html: '<p>Hello from a <strong>test email</strong>!</p>'
};

transporter.sendMail(mail)
  .then(() => {
    console.log('Test email sent to 127.0.0.1:' + (process.env.PORT || 2525));
    if (authEnabled) {
      console.log('Authenticated as:', process.env.SMTP_USER);
    }
    console.log('Check the npm start terminal for webhook delivery logs.');
  })
  .catch((err) => {
    console.error('Failed to send test email:', err.message);
    process.exit(1);
  });
