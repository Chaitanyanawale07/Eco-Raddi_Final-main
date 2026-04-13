// Import the required modules
const express = require("express")
const router = express.Router()
//Importing Middleware
const{auth, isScrapSeller, isScrapCollector} = require('../middleware/authMiddleware');


const{createOrder,
    getAllOrdersOfScrapSeller,
    getAllOrdersOfScrapCollector,
    getOrdersByScrapCollectorPincode,
    acceptOrder,
    cancelOrderByScrapSeller,
    cancelOrderByScrapCollector,
} = require('../controllers/OrderController');
const ScrapSeller = require("../models/ScrapSellerModel");

// ScrapSeller creates an order
router.post("/createOrder",auth, isScrapSeller, createOrder);

// Coollector all order
router.get("/getAllOrdersOfScrapCollector",auth, isScrapCollector, getAllOrdersOfScrapCollector);

router.get("/getorderOfSeller",auth, isScrapSeller, getAllOrdersOfScrapSeller);

// ScrapCollector fetches orders available in their pincode
router.get("/getOrdersByPincode", auth, isScrapCollector, getOrdersByScrapCollectorPincode);

// ScrapCollector accepts an order
router.post("/acceptOrder", auth, isScrapCollector, acceptOrder);

// ScrapSeller cancels an order
router.post("/cancelOrderByScrapSeller", auth, isScrapSeller, cancelOrderByScrapSeller);

// ScrapCollector cancels an order
router.post("/cancelOrderByScrapCollector", auth, isScrapCollector, cancelOrderByScrapCollector);





module.exports = router