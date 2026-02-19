import User from "../../models/User.js";

// GET USER PROFILE
export const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE USER PROFILE
export const updateUserProfile = async (req, res) => {
    try {
        const { name, phoneNumber, defaultAddress } = req.body;
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (name) user.name = name;
        if (phoneNumber) user.phoneNumber = phoneNumber;
        if (defaultAddress) {
            user.defaultAddress = {
                address: defaultAddress.address || user.defaultAddress.address,
                city: defaultAddress.city || user.defaultAddress.city,
                state: defaultAddress.state || user.defaultAddress.state,
                zipCode: defaultAddress.zipCode || user.defaultAddress.zipCode,
            };
        }

        const updatedUser = await user.save();
        res.status(200).json(updatedUser);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
