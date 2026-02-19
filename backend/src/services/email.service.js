import nodemailer from "nodemailer";

const sendEmail = async (options, subject, text) => {
  let toEmail, finalSubject, finalText;

  // Support both object and positional arguments
  if (typeof options === "object" && options !== null) {
    toEmail = options.to;
    finalSubject = options.subject;
    finalText = options.text;
  } else {
    toEmail = options;
    finalSubject = subject;
    finalText = text;
  }

  if (!toEmail || typeof toEmail !== "string") {
    throw new Error(`Recipient email is required and must be a string. Received: ${toEmail}`);
  }

  const cleanTo = toEmail.trim();
  if (!cleanTo) {
    throw new Error("Recipient email cannot be an empty string");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: `"MyShop Security" <${process.env.EMAIL_USER}>`,
    to: cleanTo,
    subject: finalSubject,
  };

  // Automatically detect if we should send as HTML
  if (finalText && (finalText.includes("<b") || finalText.includes("<div") || finalText.includes("<p"))) {
    mailOptions.html = finalText;
  } else {
    mailOptions.text = finalText;
  }

  await transporter.sendMail(mailOptions);
};

export default sendEmail;
