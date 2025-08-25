const express = require("express");
const router = express.Router();
const nodemailer = require("nodemailer");

// GET contact page
router.get("/", (req, res) => {
  res.render("contact", { title: "Contact Me", error: null, success: null });
});

// POST contact form
router.post("/", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.render("contact", { title: "Contact Me", error: "All fields required.", success: null });
  }

  try {
    // Mailtrap transporter
    let transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      port: process.env.MAIL_PORT,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS
      }
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${email}>`,
      to: process.env.ADMIN_EMAIL,
      subject: `New message from ${name}`,
      text: message,
      html: `<p><b>Name:</b> ${name}</p>
             <p><b>Email:</b> ${email}</p>
             <p><b>Message:</b><br>${message}</p>`
    });

    res.render("contact", { title: "Contact Me", error: null, success: "✅ Message sent successfully!" });
  } catch (err) {
    console.error(err);
    res.render("contact", { title: "Contact Me", error: "❌ Failed to send message.", success: null });
  }
});

module.exports = router;
