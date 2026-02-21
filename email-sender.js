// email-sender.js
const nodemailer = require("nodemailer");

// Create a transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "randomemail@gmail.com", // Replace with your email
    pass: "saha ftourek", // Replace with your app password
  },
});

// Email options
const mailOptions = {
  from: "randomemail@gmail.com", // Replace with your email
  to: "randomemail@gmail.com", // Replace with recipient email
  subject: "Test Email from Node.js",
  text: "Hello! This is a test email sent from my Node.js application!",
};

// Send email
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log("Error occurred:", error);
  } else {
    console.log("Email sent successfully!");
    console.log("Message ID:", info.messageId);
  }
});
