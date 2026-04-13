const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const scrapCollectorSchema = new mongoose.Schema({
    firstName: { 
        type: String, 
        required: true 
    },
    lastName: { 
        type: String, 
        required: true 
    },
    email: { 
        type: String, 
        required: true, 
        unique: true 
    },
    phone: { 
        type: String, 
        required: true, 
        unique: true 
    },
    password: { 
        type: String, 
        required: true 
    },
    aadharCard: { 
        type: String, 
        required: true 
    }, // Store file path
    preferredLocationPincode: {
        type: [String],  // Array of strings to store multiple pincodes
        required: true
    },
    vehicleType: { 
        type: [String], 
        required: true 
    },
    orders: [
        { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'Order' 
        }
    ]
}, { timestamps: true });

// Hash password before saving
scrapCollectorSchema.pre("save", async function (next) {
    if (this.isModified("password")) {
        this.password = await bcrypt.hash(this.password, 10);
    }
    next();
});

const ScrapCollector = mongoose.model('ScrapCollector', scrapCollectorSchema);
module.exports = ScrapCollector;
