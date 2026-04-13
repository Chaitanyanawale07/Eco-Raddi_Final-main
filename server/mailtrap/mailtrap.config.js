const { MailtrapClient } = require("mailtrap");
const dotenv = require("dotenv");

dotenv.config();

const mailtrapClient = new MailtrapClient({
	token: process.env.MAILTRAP_TOKEN, // Use process.env.MAILTRAP_TOKEN if stored in .env
});

const sender = {
	email: "hello@demomailtrap.com",
	name: "Narayan Nawale",
};

module.exports = { mailtrapClient, sender };
