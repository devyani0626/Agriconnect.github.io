const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const app = express();
const PORT = 3000;

// In-memory user storage (for demo)
let users = [];

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Serve login page first
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

// Signup POST
app.post('/signup', (req, res) => {
    const { email, password } = req.body;
    if(users.find(u => u.email === email)) {
        return res.send('Email already exists. <a href="/signup.html">Try again</a>');
    }
    users.push({ email, password });
    res.redirect('/index.html');
});

// Login POST
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);
    if(user){
        res.redirect('/index.html');
    } else {
        res.send('Invalid credentials. <a href="/login.html">Try again</a>');
    }
});

// Contact POST (email via Nodemailer)
app.post('/contact', (req,res)=>{
    const {name,email,message} = req.body;
    // Demo transporter (replace with real email config)
    let transporter = nodemailer.createTransport({
        host: "smtp.example.com",
        port: 587,
        secure: false,
        auth: { user: "your_email@example.com", pass: "your_password" }
    });
    let mailOptions = {
        from: email,
        to: "receiver@example.com",
        subject: "Contact Form Message",
        text: `From: ${name} (${email})\nMessage: ${message}`
    };
    transporter.sendMail(mailOptions, (error, info)=>{
        if(error) return res.send('Error sending mail');
        res.send('Message sent successfully');
    });
});

app.listen(PORT, ()=>{ console.log(`Server running on port ${PORT}`); });
