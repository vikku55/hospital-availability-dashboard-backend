// server.js
const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Load hospital data from JSON
app.get('/api/hospitals', (req, res) => {
  fs.readFile('./hospitals.json', 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ error: 'Unable to read data' });
    }
    res.json(JSON.parse(data));
  });
});

// Update hospital data (for admin updates)
app.post('/api/update', (req, res) => {
  const updatedHospitals = req.body;
  fs.writeFile('./hospitals.json', JSON.stringify(updatedHospitals, null, 2), err => {
    if (err) {
      return res.status(500).json({ error: 'Failed to update data' });
    }
    res.json({ message: 'Data updated successfully' });
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});
const nodemailer = require("nodemailer");

app.post("/api/book", (req, res) => {
  const { name, email, service, datetime, hospital } = req.body;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "vikramsingh3859@gmail.com",        // replace
      pass: "mwrh eqjn mglt daf"            // replace (from App Passwords)
    }
  });

  const mailOptions = {
    from: email,
    to: "vikramsingh3859@gmail.com",            // where you receive the mail
    subject: "New Hospital Booking",
    text: `
New Booking Request

Hospital: ${hospital}
Name: ${name}
Email: ${email}
Service: ${service}
Date/Time: ${datetime}
    `
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error("Email error:", error);
      res.status(500).json({ error: "Email failed to send" });
    } else {
      res.json({ message: "Booking email sent successfully!" });
    }
  });
});
