const PinCodeOrder = require("../models/PinCodeOrderModel");

//  Add Pincode (without order)
exports.addPincode = async (req, res) => {
    try {
        const { pinCode } = req.body;

        // Check if pincode is provided
        if (!pinCode) {
            return res.status(400).json({
                success: false,
                message: "Pincode is required."
            });
        }

        // Check if the pincode already exists
        const existingPincode = await PinCodeOrder.findOne({ pinCode });

        if (existingPincode) {
            return res.status(400).json({
                success: false,
                message: "Pincode already exists."
            });
        }

        // Create new pincode entry
        const newPincode = new PinCodeOrder({
            pinCode,
            orders: []
        });

        await newPincode.save();

        return res.status(201).json({
            success: true,
            message: "Pincode added successfully",
            data: newPincode
        });
    } catch (error) {
        console.error("Error adding pincode:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
