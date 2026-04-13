// Import the required modules
const express = require("express")
const router = express.Router()

// Import the required controllers and middleware functions
const {
  login,
  signupScrapSeller,
  signupScrapCollector,
  sendOTP,
} = require("../controllers/AuthController")


// Routes for Login, Signup, and Authentication

// ********************************************************************************************************
//                                      Authentication routes
// ********************************************************************************************************

// Route for sending OTP to the user's email
router.post("/sendotp", sendOTP)

// Route for user signup
router.post("/signupScrapSeller", signupScrapSeller)
router.post("/signupScrapCollector", signupScrapCollector)


// Route for user login
router.post("/login", login)



module.exports = router
