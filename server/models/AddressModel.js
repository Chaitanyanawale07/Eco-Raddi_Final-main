const mongoose = require('mongoose');

const addressSchema = new mongoose.Schema({
    scrapSeller: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'ScrapSeller', 
        required: true 
    },
    label: { 
        type: String, 
        required: true 
    }, // e.g., "Home", "Office"
    fullAddress: { 
        type: String, 
        required: true 
    },
    landmark: { 
        type: String, 
        required: true 
    },
    pincode: { 
        type: String, 
        required: true 
    }
}, { timestamps: true });

const Address = mongoose.model('Address', addressSchema);
module.exports = Address;
