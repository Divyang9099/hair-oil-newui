import { validateCoupon } from "../../services/coupon.service.js";

export const checkCouponValidity = async (req, res) => {
    try {
        const { code, orderAmount } = req.body;

        if (!code || !orderAmount) {
            return res.status(400).json({ message: "Code and order amount are required" });
        }

        const result = await validateCoupon({ code, orderAmount });

        res.json({
            valid: true,
            discountAmount: result.discountAmount,
            coupon: {
                code: result.coupon.code,
                discountType: result.coupon.discountType,
                discountValue: result.coupon.discountValue
            }
        });
    } catch (error) {
        res.status(400).json({ valid: false, message: error.message });
    }
};
