const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const scrapSellerSchema = new mongoose.Schema({
    firstName: { 
        type: String, 
        required: true 
    },
    lastName: { 
        type: String, 
        required: true 
    },
    phone: { 
        type: String, 
        required: true, 
        unique: true 
    },
    email: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    password: { 
        type: String, 
        required: true 
    },
    addresses: [
        { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'Address' 
        }
    ],
    scheduledOrders: [
        { 
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'Order' 
        }
    ]
}, { timestamps: true });

// Hash password before saving
scrapSellerSchema.pre("save", async function (next) {
    if (this.isModified("password")) {
        this.password = await bcrypt.hash(this.password, 10);
    }
    next();
});

const ScrapSeller = mongoose.model('ScrapSeller', scrapSellerSchema);
module.exports = ScrapSeller;
