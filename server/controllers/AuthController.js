const ScrapSeller = require("../models/ScrapSellerModel");
const ScrapCollector = require("../models/ScrapCollectorModel");
const OTP = require("../models/OTPModel"); 
const otpGenerator = require("otp-generator")
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

// Scrap Seller Signup=== register

exports.signupScrapSeller = async (req, res) => {
  try {
    // Destructure fields from the request body
    console.log(req.body)
    const { firstName, lastName, email, phone, password, confirmPassword, otp } = req.body;

    // Check if all required fields are provided
    if (!firstName || !lastName || !email || !phone || !password || !confirmPassword || !otp) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    // Check if password and confirm password match
    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Password and Confirm Password do not match.",
      });
    }

    // Check if a user with the same email or phone already exists
    const existingUser = await ScrapSeller.findOne({ $or: [{ email }, { phone }] });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User with this email or phone number already exists. Please sign in.",
      });
    }

    // Find the most recent OTP for the email
    // const otpRecord = await OTP.find({ email }).sort({ createdAt: -1 }).limit(1)
    // console.log(otpRecord)
    // if (otpRecord.length === 0) {
    //   // OTP not found for the email
    //   return res.status(400).json({
    //     success: false,
    //     message: "The OTP is not valid",
    //   })
    // } 
    // else if (otp !== otpRecord[0].otp) {
    //   // Invalid OTP
    //   return res.status(400).json({
    //     success: false,
    //     message: "The OTP is not valid",
    // })

    // else if (otp !== "123") {
    //   // Invalid OTP
    //   return res.status(400).json({
    //     success: false,
    //     message: "The OTP is not valid",
    // })
    // }

    

    // Create the ScrapSeller user
    const scrapSeller = await ScrapSeller.create({
      firstName,
      lastName,
      email,
      phone,
      password: password,
      addresses: [], // Empty array initially; can be updated later
      scheduledOrders: [],
    });

    return res.status(201).json({
      success: true,
      user: scrapSeller,
      message: "Scrap Seller registered successfully.",
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "User registration failed. Please try again.",
    });
  }
};


// Scrap Collector Signup
exports.signupScrapCollector = async (req, res) => {
  try {
    // Destructure fields from the request body
    console.log(req.body)
    const {
      firstName,
      lastName,
      email,
      phone,
      password,
      confirmPassword,
      otp,
      aadharCard,
      preferredLocationPincode,
      vehicleType,
    } = req.body;

    // Check if all required fields are provided
    if (!firstName || !lastName || !email || !phone || !password || !confirmPassword || !otp || !aadharCard || !preferredLocationPincode || !vehicleType) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
        firstName,
      lastName,
      email,
      phone,
      password,
      confirmPassword,
      otp,
      aadharCard,
      preferredLocationPincode,
      vehicleType,
      });
    }

    // Check if password and confirm password match
    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Password and Confirm Password do not match.",
      });
    }

    // Check if a user with the same email or phone already exists
    const existingUser = await ScrapCollector.findOne({ $or: [{ email }, { phone }] });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User with this email or phone number already exists. Please sign in.",
      });
    }

    // // Find the most recent OTP for the email
    // const otpRecord = await OTP.find({ email }).sort({ createdAt: -1 }).limit(1)
    // console.log(otpRecord)
    // if (otpRecord.length === 0) {
    //   // OTP not found for the email
    //   return res.status(400).json({
    //     success: false,
    //     message: "The OTP is not valid",
    //   })
    // } 
   
    // else if (otp !== "123") {
    //   // Invalid OTP
    //   return res.status(400).json({
    //     success: false,
    //     message: "The OTP is not valid",
    //   })
    
    // }


    // Create the ScrapCollector user
    const scrapCollector = await ScrapCollector.create({
      firstName,
      lastName,
      email,
      phone,
      password: password,
      aadharCard,
      preferredLocationPincode,
      vehicleType,
      orders: [], // Empty array initially; can be updated later
    });

    return res.status(201).json({
      success: true,
      user: scrapCollector,
      message: "Scrap Collector registered successfully.",
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "User registration failed. Please try again.",
    });
  }
};


// Login
exports.login = async (req, res) => {
  try {
    // Get email, password, and accountType from request body
    const { accountType, email, password } = req.body;
    

    // Validate input
    if (!accountType || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide account type, email, and password.",
      });
    }

    // Determine user collection based on account type
    let user = null;
    if (accountType === "ScrapSeller") {
      user = await ScrapSeller.findOne({ email });
    } else if (accountType === "ScrapCollector") {
      user = await ScrapCollector.findOne({ email });
    } else {
      return res.status(400).json({
        success: false,
        message: "Invalid account type. Please select 'ScrapSeller' or 'ScrapCollector'.",
      });
    }
    const userType = accountType;
    // If user does not exist
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found. Please sign up first.",
      });
    }
    
    // Compare provided password with hashed password in DB
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Incorrect password.",
      });
    }
    
    // Generate JWT token
    const token = jwt.sign(
      { id: user._id, email: user.email, role: userType },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

    // Store token in HTTP-only cookie for security
    const options = {
      expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      httpOnly: true,
    };
    
    // Remove password from response
    user.password = undefined;

    // Send response with token
    res.cookie("token", token, options).status(200).json({
      success: true,
      token,
      user,
      userType,
      message: "Login successful!",
    });

  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error. Please try again later.",
    });
  }
};


exports.sendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    // Check if the email is provided
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    // Generate a new OTP
    // let otp = otpGenerator.generate(6, {
    //   upperCaseAlphabets: false,
    //   lowerCaseAlphabets: false,
    //   specialChars: false,
    // });

    // // Ensure unique OTP (very rare case)
    // while (await OTP.findOne({ otp })) {
    //   otp = otpGenerator.generate(6, { upperCaseAlphabets: false });
    // }

    // Store OTP in the database (Triggers email automatically)
    let otp = "123";
    await OTP.create({ email, otp });

    return res.status(200).json({
      success: true,
      message: "OTP sent successfully",
      OTP: otp,
    });
  } catch (error) {
    console.error("Error sending OTP:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to send OTP. Please try again.",
    });
  }
};
