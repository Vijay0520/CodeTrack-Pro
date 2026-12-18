const nodemailer = require("nodemailer");
const dns = require("dns");

dns.setDefaultResultOrder("ipv4first");

const sendEmail = async (options) => {
  try {
    console.log("1. Creating Gmail transporter");

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,

      connectionTimeout: 15000,
      greetingTimeout: 15000,
      socketTimeout: 20000,

      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    console.log("2. Verifying SMTP connection");

    await transporter.verify();

    console.log("3. SMTP connection verified successfully");

    const mailOptions = {
      from: `"CodeTrack-Pro" <${process.env.EMAIL_USER}>`,
      to: options.email,
      subject: options.subject,
      text: options.message,
    };

    console.log("4. Sending password reset email");

    const info = await transporter.sendMail(mailOptions);

    console.log("5. Email sent successfully:", info.response);

    return info;

  } catch (error) {
    console.error("❌ Email Sending Error:", error.message);
    throw error;
  }
};

module.exports = sendEmail;