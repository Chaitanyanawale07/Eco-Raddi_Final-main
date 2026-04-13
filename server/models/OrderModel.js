const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
   
    scrapSeller: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'ScrapSeller', 
        required: true 
    },
    scrapCollector: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'ScrapCollector',
        default: null 
    },
    date: { 
        type: Date, 
        required: true 
    },
    time: { 
        type: String, 
        required: true 
    },
    selectedAddress: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Address', 
        required: true 
    }, // Reference Address Model
    category: { 
        type: [String], 
        required: true 
    },
    approxWeight: { 
        type: Number, 
        required: true 
    },
    photo: { 
        type: String 
    }, // Store file path or URL
    remark: { 
        type: String 
    },
    status: { 
        type: String, enum: ['pending', 'accepted', "cancelled"] ,//'Cancelled by ScrapSeller','Cancelled by ScrapCollector', 'Completed'], 
        default: 'pending' 
    },
    pincode: { 
        type: String, 
        required: true 
    }
}, { timestamps: true });

const Order = mongoose.model('Order', orderSchema);
module.exports = Order;
