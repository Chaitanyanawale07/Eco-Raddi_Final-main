
const Order = require('../models/OrderModel');
const ScrapSeller = require('../models/ScrapSellerModel');
const ScrapCollector = require('../models/ScrapCollectorModel');
const PinCodeOrder = require('../models/PinCodeOrderModel');
const Address = require('../models/AddressModel');

//I) Scrap Is scedule BY scrapSeller(order Create)
// 1)create order
// 2)add order to scrapSeller
// 3)add orderd to pincode
exports.createOrder = async (req, res) => {
  try {
    // Extract user ID from the request (ensure authentication middleware is applied)
    const scrapSellerId = req.user.id;
    if (!scrapSellerId) {
      return res.status(401).json(
        { success: false, 
          message: "Unauthorized: User not found" 
        });
    }

    // Extract required fields from the request body
    const { date, time, selectedAddress, category, approxWeight, photo, remark } = req.body;


    // Validate required fields
    if (!date || !time || !selectedAddress || !category || !approxWeight) {
      return res.status(400).json({
        success: false,
        message: "All required fields (date, time, selectedAddress, category, approxWeight) are mandatory.",
      });
    }

    // Step 1: Fetch address details to get the pincode
    const address = await Address.findById(selectedAddress);
    if (!address) {
      return res.status(404).json(
        { success: false, 
          message: "Address not found" 
        });
    }
    const pincode = address.pincode;
    
    console.log("Pincode Retrieved:", pincode);

    // Step 2: Create a new order
    const newOrder = await Order.create({
      scrapSeller: scrapSellerId,
      date,
      time,
      selectedAddress,
      category,
      approxWeight,
      photo,
      remark,
      status: "pending",
      pincode, // Include pincode
    });
    await newOrder.save();
    
    console.log(newOrder._id)
  
    await ScrapSeller.findByIdAndUpdate(
      scrapSellerId,
      { $push: { scheduledOrders: newOrder._id } },
      { new: true }
  );
    
    // Step 4: Add order to PinCodeOrder collection
    await PinCodeOrder.findOneAndUpdate(
      { pinCode: pincode },
      { $push: { orders: newOrder._id } },
      { upsert: true, new: true }
    );

    // Respond with success
    res.status(201).json({
      success: true,
      message: "Order created successfully",
      order: newOrder,
    });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// getAllOrderOfScrapSeller
// Controller function to get all orders of a specific Scrap Seller
exports.getAllOrdersOfScrapSeller = async (req, res) => {
  try {
      const scrapSellerId  = req.user.id;
      console.log(scrapSellerId)

      // Validate if the Scrap Seller exists
      const scrapSeller = await ScrapSeller.findById(scrapSellerId).populate('scheduledOrders');
      
      if (!scrapSeller) {
          return res.status(404).json({ message: 'Scrap Seller not found' });
      }

      // Retrieve and send all orders associated with the Scrap Seller
      const populatedScrapSeller = await scrapSeller
                                              .populate([
                                                { path: "scheduledOrders.scrapCollector" },
                                                { path: "scheduledOrders.selectedAddress" }
                                              ]);

      res.status(200).json({
        success: true,
        orders: populatedScrapSeller.scheduledOrders
      });
  } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Internal Server Error' });
  }
};
//Getting all order of scrapCollector which is accepted and completed
exports.getAllOrdersOfScrapCollector = async (req, res) => {
  try {
    const scrapCollectorID = req.user.id;

    // Validate if the Scrap Collector exists
    const scrapCollector = await ScrapCollector.findById(scrapCollectorID).populate('orders');

    if (!scrapCollector) {
      return res.status(404).json({ success: false, message: 'Scrap Collector not found' });
    }

    
    // Populate order details
    const populatedOrders = await ScrapCollector.populate(scrapCollector.orders, [
      { path: "scrapSeller" },
      { path: "selectedAddress" }
    ]);
    const scheduledOrders = populatedOrders.flatMap(entry => entry.orders);

    res.status(200).json({
      success: true,
      orders: populatedOrders
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};


// From Pincode we all pending accoring to collector 
exports.getOrdersByScrapCollectorPincode = async (req, res) => {
    try {
        const collectorId  = req.user.id;
        console.log("Collector ID:", collectorId);

        // Step 1: Find Scrap Collector
        const collector = await ScrapCollector.findById(collectorId);
        if (!collector) {
            return res.status(404).json({ error: "Scrap Collector not found" });
        }

        // Step 2: Get Collector's Preferred Pincodes
        const { preferredLocationPincode } = collector;
        if (!preferredLocationPincode || preferredLocationPincode.length === 0) {
            return res.status(400).json({ error: "No preferred locations found for this collector" });
        }

      
        // Step 3: Fetch Orders for the Collector's Preferred Pincodes
        const ordersByPincode = await PinCodeOrder.find({ pinCode: { $in: preferredLocationPincode } })
  .populate({
    path: 'orders',
    populate: [
      { path: "selectedAddress" },
      { path: "scrapSeller" }
    ]
  });

            
           

        // Step 4: Extract all orders
        const scheduledOrders = ordersByPincode.flatMap(entry => entry.orders);

        res.status(200).json(
          { 
            message: "Orders fetched successfully", 
            orders :scheduledOrders 
          });

    } catch (error) {
        console.error("Error fetching orders:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};



//III) Accected Order by scrapCollector
// 1)Add scrapCollectorID to order 
// 2)Update order status to Accepted
// 3)Remove order from pincode
// 4)Add order to scrapCollector

exports.acceptOrder = async (req, res) => {
    try {
        const collectorId = req.user.id;
        const { orderId } = req.body;

        // Step 1: Find the order
        const order = await Order.findById(orderId);
        if (!order) {
            return res.status(404).json({ error: "Order not found" });
        }

        // Step 2: Check if the order is already accepted
        if (order.scrapCollector) {
            return res.status(400).json({ error: "Order is already accepted by another collector" });
        }

        // Step 3: Assign the Scrap Collector to the order
        order.scrapCollector = collectorId;
        order.status = "accepted";
        await order.save();

        // Step 4: Remove order from PinCodeOrder collection
        await PinCodeOrder.updateOne(
            { orders: orderId },
            { $pull: { orders: orderId } }
        );

        // Step 5: Add order to Scrap Collector's list
        await ScrapCollector.findByIdAndUpdate(
            collectorId,
            { $push: { orders: orderId } }
        );

        res.status(200).json({ message: "Order accepted successfully", order });

    } catch (error) {
        console.error("Error accepting order:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};


//IV)Order Canceled By ScrapSeller
// 1) Update Order Status // remove order from scrapColletor

exports.cancelOrderByScrapSeller = async (req, res) => {
    try {
        const scrapSellerId =  req.user.id;
        const {orderId}  = req.body;

        // Step 1: Find the order
        const order = await Order.findById(orderId);
        if (!order) {
            return res.status(404).json({ error: "Order not found" });
        }

        // Step 2: Verify ScrapSeller Ownership
        if (order.scrapSeller.toString() !== scrapSellerId) {
            return res.status(403).json({ error: "Unauthorized action" });
        }

        // Step 3: Update order status
        order.status = "cancelled";
        await order.save();

      
        // Step 5: Remove order from PinCodeOrder
        await PinCodeOrder.updateOne(
            { orders: orderId },
            { $pull: { orders: orderId } }
        );

        res.status(200).json({ message: "Order cancelled by ScrapSeller successfully", order });

    } catch (error) {
        console.error("Error cancelling order by ScrapSeller:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

//v)Ordered Cancel By ScrapCollector
// 1) Update order status
// 2) add Order in Pincode
exports.cancelOrderByScrapCollector = async (req, res) => {
    try {
      const scrapCollectorId  = req.user.id;
      const {orderId}  = req.body;

        // Step 1: Find the order
        const order = await Order.findById(orderId);
        if (!order) {
            return res.status(404).json({ error: "Order not found" });
        }

        // Step 2: Verify ScrapCollector Ownership
        if (order.scrapCollector?.toString() !== scrapCollectorId) {
            return res.status(403).json({ error: "Unauthorized action" });
        }

        // Step 3: Update order status
        order.status = "Cancelled by ScrapCollector";
        // order.scrapCollector = null; // Remove assigned ScrapCollector
        await order.save();

        
        // Step 4: Add order back to PinCodeOrder
        await PinCodeOrder.updateOne(
            { pinCode: order.pincode },
            { $push: { orders: orderId } },
            { upsert: true }
        );

        res.status(200).json({ message: "Order cancelled by ScrapCollector successfully", order });

    } catch (error) {
        console.error("Error cancelling order by ScrapCollector:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

