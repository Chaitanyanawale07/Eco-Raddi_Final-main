const express = require("express");
const app = express();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const database = require("./config/database");

const userRoutes = require("./routes/UserRoute");
const addressRoutes = require("./routes/AddressRoute");
const orderRoute = require("./routes/OrderRoute");
const pinCodeRoute = require("./routes/PinCodeRoute");

const dotenv = require("dotenv");

const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cookieParser());


// Loading environment variables from .env file
dotenv.config();

// Connecting to database
database.connect();

// Listening to the server
app.use(
	cors({
		origin: "*",
		credentials: true,
	})
);

app.use("/api/v1/auth", userRoutes);
app.use("/api/v1/address", addressRoutes);
app.use("/api/v1/order", orderRoute);
app.use("/api/v1/pincode", pinCodeRoute);

app.listen(PORT, () => {
	console.log(`App is listening at ${PORT}`);
});
app.get("/", (req, res) => {
	return res.json({
		success: true,
		message: "Your server is up and running ...",
	});
});