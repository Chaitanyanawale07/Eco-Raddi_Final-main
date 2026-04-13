const mongoose = require('mongoose');

const pinCodeOrderSchema = new mongoose.Schema({
    pinCode: { 
        type: String, 
        required: true, 
        unique: true 
    }, // Unique pin code
    orders: [{ 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Order' 
    }] // Array of orders linked to this pin code
}, { timestamps: true });

const PinCodeOrder = mongoose.model('PinCodeOrder', pinCodeOrderSchema);
module.exports = PinCodeOrder;
