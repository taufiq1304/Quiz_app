const nodemailer = require("nodemailer");

const email='mitalikashaveni@gmail.com';
const password='wpny lnjq pjch vigw';


const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: email,
        pass: password
    }
});

module.exports = transporter;