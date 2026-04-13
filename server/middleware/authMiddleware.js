const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const ScrapSeller = require('../models/ScrapSellerModel');
const ScrapCollector = require('../models/ScrapCollectorModel');

dotenv.config();

exports.auth = async (req, res, next) => {
    try {
        // Extract token
        const token =
			req.cookies.token ||
			req.body.token ||
			req.header("Authorization").replace("Bearer ", "");


        // If token is missing, return error
        // console.log(token)
        if (!token) {
            return res.status(401).json({ success: false, message: `Token Missing` });
        }

        try {
            // Verify token
            const decode = await jwt.verify(token, process.env.JWT_SECRET);
            console.log("Decoded Token:", decode); // Log decoded token

            // Attach user info to request
            req.user = decode;
        } catch (error) {
            console.error("JWT Verification Error:", error.message); // Log the actual error
            return res.status(401).json({ success: false, message: "Error validating the token" });
        }

        next();
    } catch (error) {
        console.error("Auth Middleware Error:", error.message);
        return res.status(401).json({
            success: false,
            message: `Something Went Wrong While Validating the Token`,
        });
    }
};


// Middleware for verifying Scrap Seller
exports.isScrapSeller = async (req, res, next) => {
    try {
        const scrapSeller = await ScrapSeller.findById(req.user.id);
        if (!scrapSeller) {
            return res.status(403).json({ success: false, message: "Access restricted to Scrap Sellers" });
        }
        req.scrapSeller = scrapSeller; // Attach Scrap Seller details to request
        next();
    } catch (error) {
        return res.status(500).json({ success: false, message: "Error verifying Scrap Seller role" });
    }
};

// Middleware for verifying Scrap Collector
exports.isScrapCollector = async (req, res, next) => {
    try {
        const scrapCollector = await ScrapCollector.findById(req.user.id);
        if (!scrapCollector) {
            return res.status(403).json({ success: false, message: "Access restricted to Scrap Collectors" });
        }
        req.scrapCollector = scrapCollector; // Attach Scrap Collector details to request
        next();
    } catch (error) {
        return res.status(500).json({ success: false, message: "Error verifying Scrap Collector role" });
    }
};
