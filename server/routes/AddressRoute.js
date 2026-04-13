const express = require("express")
const router = express.Router();

const { addAddress, getAllAddresses,deleteAddress } = require('../controllers/AddressController');

//Importing Middleware
const{auth, isScrapSeller} = require('../middleware/authMiddleware');


// Routes for addAddress
router.post("/addAddress", auth, isScrapSeller, addAddress);
router.get("/getAllAddresses", auth, isScrapSeller, getAllAddresses);
router.delete("/deleteAddress", auth, isScrapSeller, deleteAddress);

module.exports = router