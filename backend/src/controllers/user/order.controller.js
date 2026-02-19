import mongoose from "mongoose";
import Order from "../../models/Order.js";
import Cart from "../../models/Cart.js";
import Product from "../../models/Product.js";
import Coupon from "../../models/Coupon.js";
import { validateCoupon } from "../../services/coupon.service.js";
import sendEmail from "../../services/email.service.js";

// =======================
// PLACE ORDER (ATOMIC & TRANSACTIONAL)
// =======================
export const placeOrder = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { couponCode, paymentMethod = "CARD", shippingInfo, phoneNumber } = req.body;

    if (!shippingInfo || !phoneNumber) {
      throw new Error("Shipping info and phone number are required");
    }

    const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");

    if (!cart || cart.items.length === 0) {
      throw new Error("Cart is empty");
    }

    let totalAmount = 0;
    const orderItems = [];

    // -----------------------
    // 1. Atomic Stock Deduction
    // -----------------------
    for (const item of cart.items) {
      // Use atomic update with stock check
      // This prevents race conditions where 2 users buy the last item
      const product = await Product.findOneAndUpdate(
        { _id: item.product._id, stock: { $gte: item.quantity } },
        { $inc: { stock: -item.quantity } },
        { new: true, session }
      );

      if (!product) {
        throw new Error(`Insufficient stock for ${item.product.name} or product unavailable`);
      }

      totalAmount += product.price * item.quantity;

      orderItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price,
      });
    }

    // -----------------------
    // 2. Apply Coupon (Atomic)
    // -----------------------
    let discountAmount = 0;
    let appliedCoupon = null;

    if (couponCode) {
      const result = await Coupon.findOneAndUpdate(
        {
          code: couponCode,
          isActive: true,
          expiresAt: { $gt: new Date() },
          $or: [
            { usageLimit: { $exists: false } },
            { usageLimit: null },
            { $expr: { $lt: ["$usedCount", "$usageLimit"] } },
          ],
        },
        { $inc: { usedCount: 1 } },
        { new: true, session }
      );

      if (!result) {
        throw new Error("Coupon invalid, expired, or limit reached.");
      }

      // Re-validate calculation logic
      const { discountAmount: discount } = await validateCoupon({
        code: couponCode,
        orderAmount: totalAmount,
      });

      discountAmount = discount;
      appliedCoupon = {
        code: result.code,
        discountType: result.discountType,
        discountValue: result.discountValue,
      };
    }

    const finalAmount = totalAmount - discountAmount;

    // -----------------------
    // 3. Create Order
    // -----------------------
    const [order] = await Order.create(
      [
        {
          user: req.user._id,
          items: orderItems,
          totalAmount,
          discountAmount,
          finalAmount,
          coupon: appliedCoupon,
          paymentMethod,
          shippingInfo,
          phoneNumber,
          status: "PLACED",
        },
      ],
      { session }
    );

    // -----------------------
    // 4. Clear Cart
    // -----------------------
    cart.items = [];
    await cart.save({ session });

    // Commit Transaction
    await session.commitTransaction();
    session.endSession();

    // -----------------------
    // 5. Send Email (After Commit)
    // -----------------------
    try {
      const itemsHtml = orderItems.map((item) => {
        // finding name might be tricky since we only have IDs in orderItems now
        // but we can look up from the cart object we fetched earlier which is populated
        const cartItem = cart.items.find((ci) => ci.product._id.toString() === item.product.toString());
        return `
          <div style="display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee;">
            <div style="flex: 2;">
              <p style="margin: 0; font-weight: 500; color: #333;">${cartItem?.product.name || "Premium Product"}</p>
              <p style="margin: 0; font-size: 12px; color: #777;">Qty: ${item.quantity}</p>
            </div>
            <div style="flex: 1; text-align: right; font-weight: 600; color: #2c3e50;">
              ₹${(item.price * item.quantity).toFixed(2)}
            </div>
          </div>
        `;
      }).join("");

      await sendEmail({
        to: req.user.email,
        subject: `🛍️ Order Confirmed! #${order._id.toString().slice(-6).toUpperCase()}`,
        text: `
          <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 30px; border: 1px solid #e0e0e0; border-radius: 12px; background-color: #ffffff;">
            <div style="text-align: center; margin-bottom: 30px;">
              <div style="background-color: #27ae60; color: white; width: 60px; height: 60px; line-height: 60px; border-radius: 50%; font-size: 30px; margin: 0 auto 15px;">✓</div>
              <h1 style="color: #2c3e50; margin: 0;">Order Confirmed!</h1>
              <p style="color: #7f8c8d; font-size: 16px;">Order ID: #${order._id}</p>
            </div>

            <div style="color: #34495e; margin-bottom: 25px;">
              <p>Hi <strong>${req.user.name}</strong>,</p>
              <p>Thank you for your purchase! We've received your order and are getting it ready for shipment.</p>
            </div>

            <div style="background-color: #f8f9fa; border-radius: 8px; padding: 20px; margin-bottom: 25px;">
              <h3 style="margin-top: 0; color: #2c3e50; border-bottom: 2px solid #eee; padding-bottom: 10px;">Order Summary</h3>
              ${itemsHtml}
              
              <div style="margin-top: 15px;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                  <span>Subtotal:</span>
                  <span>₹${order.totalAmount.toFixed(2)}</span>
                </div>
                ${order.discountAmount > 0
            ? `
                <div style="display: flex; justify-content: space-between; margin-bottom: 5px; color: #27ae60;">
                  <span>Discount:</span>
                  <span>-₹${order.discountAmount.toFixed(2)}</span>
                </div>
                `
            : ""
          }
                <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 18px; margin-top: 10px; color: #2c3e50;">
                  <span>Total:</span>
                  <span>₹${order.finalAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div style="margin-bottom: 25px;">
              <h3 style="color: #2c3e50; margin-bottom: 10px;">Shipping To:</h3>
              <p style="margin: 0; color: #555;">
                ${order.shippingInfo.address}<br>
                ${order.shippingInfo.city}, ${order.shippingInfo.state} ${order.shippingInfo.zipCode}<br>
                Phone: ${order.phoneNumber}
              </p>
            </div>

            <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
            
            <div style="text-align: center; color: #95a5a6; font-size: 14px;">
              <p>Need help with your order? <a href="#" style="color: #3498db; text-decoration: none;">Contact Support</a></p>
              <p style="margin-top: 10px;">The MyShop Team</p>
            </div>
          </div>
        `,
      });
    } catch (emailError) {
      console.error("Order confirmation email failed:", emailError);
    }

    res.status(201).json(order);
  } catch (error) {
    if (session.inTransaction()) {
      await session.abortTransaction();
    }
    session.endSession();
    console.error("Place Order Error:", error);
    res.status(400).json({ message: error.message });
  }
};

// =======================
// GET USER ORDERS
// =======================
export const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate("items.product", "name price")
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =======================
// GET USER ORDER BY ID
// =======================
export const getUserOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findOne({
      _id: id,
      user: req.user._id,
    }).populate("items.product");

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// =======================
// CANCEL USER ORDER (TRANSACTIONAL)
// =======================
export const cancelUserOrder = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { id } = req.params;

    const order = await Order.findOne({
      _id: id,
      user: req.user._id,
    }).session(session);

    if (!order) {
      throw new Error("Order not found");
    }

    if (order.status !== "PLACED") {
      throw new Error("Order cannot be cancelled at this stage");
    }

    // 1. Atomic Stock Restoration
    for (const item of order.items) {
      await Product.findByIdAndUpdate(
        item.product,
        { $inc: { stock: item.quantity } },
        { session }
      );
    }

    // 2. Atomic Coupon Restoration
    if (order.coupon && order.coupon.code) {
      await Coupon.findOneAndUpdate(
        { code: order.coupon.code },
        { $inc: { usedCount: -1 } },
        { session }
      );
    }

    order.status = "CANCELLED";
    await order.save({ session });

    await session.commitTransaction();
    session.endSession();

    res.status(200).json({
      success: true,
      message: "Order cancelled successfully",
      order,
    });
  } catch (error) {
    if (session.inTransaction()) {
      await session.abortTransaction();
    }
    session.endSession();
    res.status(400).json({ message: error.message });
  }
};
