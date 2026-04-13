const Address = require('../models/AddressModel');
const ScrapSeller = require('../models/ScrapSellerModel');

const addAddress = async (req, res) => {
    try {
        const scrapSellerId = req.user.id;
        console.log(scrapSellerId);

        const { label, fullAddress, landmark, pincode } = req.body;

        // Check if Scrap Seller exists
        const scrapSeller = await ScrapSeller.findById(scrapSellerId);
        if (!scrapSeller) {
            return res.status(404).json({ message: "Scrap Seller not found" });
        }

        // Create new address
        const newAddress = new Address({
            scrapSeller: scrapSellerId,
            label,
            fullAddress,
            landmark,
            pincode
        });
        await newAddress.save();

         // Add address to Scrap Seller's address list using findByIdAndUpdate
        await ScrapSeller.findByIdAndUpdate(
            scrapSellerId,
            { $push: { addresses: newAddress._id } },
            { new: true }
        );

        res.status(200).json({ 
            message: "Address added successfully", 
            address: newAddress, 
        });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

const getAllAddresses = async (req, res) => {
    try {
        const scrapSellerId = req.user.id;

        // Check if Scrap Seller exists
        const scrapSeller = await ScrapSeller.findById(scrapSellerId).populate('addresses');
        if (!scrapSeller) {
            return res.status(404).json({
                 message: "Scrap Seller not found" 
            });
        }

        res.status(200).json({ 
            addresses: scrapSeller.addresses 
        });
    } catch (error) {
        res.status(500).json({ 
            message: "Server Error", error: error.message 
    });
    }
};
const deleteAddress = async (req, res) => {
    try {
        const { addressId } = req.body;
        console.log(addressId);
        const scrapSellerId = req.user.id; 

        // Find the address
        const address = await Address.findById(addressId);
        if (!address) {
            return res.status(404).json({ message: "Address not found" });
        }

        // Ensure the address belongs to the authenticated Scrap Seller
        if (address.scrapSeller.toString() !== scrapSellerId) {
            return res.status(403).json({ message: "Unauthorized to delete this address" });
        }

        // Remove the address reference from the Scrap Seller's addresses list
        await ScrapSeller.findByIdAndUpdate(scrapSellerId, {
            $pull: { addresses: addressId }
        });

        // Delete the address
        await Address.findByIdAndDelete(addressId);

        return res.status(200).json({
            success: true,
            message: "Address deleted successfully",
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message,
        });
    }
};


module.exports = { addAddress, getAllAddresses, deleteAddress };
