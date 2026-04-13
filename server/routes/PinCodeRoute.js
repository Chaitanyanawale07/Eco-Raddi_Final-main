const express = require("express");
const router = express.Router();
const { addPincode } = require("../controllers/AddPinCodeController");

// Route to add a new pincode
router.post("/addPincode", addPincode);

module.exports = router;
