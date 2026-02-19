import Order from "../../models/Order.js";
import Product from "../../models/Product.js";
import Coupon from "../../models/Coupon.js";
import sendEmail from "../../services/email.service.js";

/**
 * ✅ CREATE ORDER (ADMIN)
 * Use-case: manual/admin-created order
 */
export const createOrder = async (req, res) => {
  try {
    const { items } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({
        message: "Order must contain at least one item",
      });
    }

    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);

      if (!product) {
        return res.status(400).json({
          message: "Invalid product ID",
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${product.name}`,
        });
      }

      // Deduct stock
      product.stock = Number(product.stock) - Number(item.quantity);
      await product.save();

      totalAmount += product.price * item.quantity;

      orderItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price,
      });
    }

    const order = await Order.create({
      user: null, // admin-created order
      items: orderItems,
      totalAmount,
      finalAmount: totalAmount,
      status: "PLACED",
      shippingInfo: {
        address: "Admin Created Order",
        city: "N/A",
        state: "N/A",
        zipCode: "000000"
      },
      phoneNumber: "0000000000",
      createdBy: req.admin._id,
    });

    res.status(201).json({
      success: true,
      order,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * ✅ GET ALL ORDERS (ADMIN)
 */
export const getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("items.product", "name price")
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * ✅ UPDATE ORDER STATUS (ADMIN)
 */
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ["PLACED", "SHIPPED", "DELIVERED", "CANCELLED"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid order status",
      });
    }

    const order = await Order.findById(req.params.id).populate("user", "name email");

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // 🛡️ STOP: If order is already cancelled, no more changes allowed
    if (order.status === "CANCELLED") {
      return res.status(400).json({
        message: "Order is already cancelled and cannot be modified",
      });
    }

    const oldStatus = order.status;
    order.status = status;

    // 🔁 Restore stock if cancelled (Logic remains same)
    if (oldStatus !== "CANCELLED" && status === "CANCELLED") {
      for (const item of order.items) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity },
        });
      }
      if (order.coupon && order.coupon.code) {
        await Coupon.findOneAndUpdate({ code: order.coupon.code }, { $inc: { usedCount: -1 } });
      }
    }

    // Use findByIdAndUpdate to bypass full document validation (e.g. missing legacy fields)
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status: status },
      { new: true, runValidators: false } // Disable validation to prevent legacy data crashes
    ).populate("user", "name email");

    // Persist status change in local variable for email logic
    order.status = status;

    // 📧 Send Notification Email
    if (oldStatus !== status && order.user?.email) {
      try {
        await sendEmail({
          to: order.user.email,
          subject: `🚚 Order Status Update: ${status}`,
          text: `
            <div style="font-family: sans-serif; max-width: 600px; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
              <h2 style="color: #2c3e50;">Order Status Updated!</h2>
              <p>Hello <strong>${order.user.name || 'Customer'}</strong>,</p>
              <p>Your order <strong>#${order._id.toString().slice(-6).toUpperCase()}</strong> has been updated to:</p>
              <div style="padding: 15px; background: #f8f9fa; border-left: 5px solid #3498db; font-size: 20px; font-weight: bold; color: #2980b9; margin: 20px 0;">
                ${status}
              </div>
              <p>Thank you for shopping with us!</p>
              <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
            </div>
          `
        });
      } catch (err) {
        console.error("Email failed:", err);
      }
    }

    res.status(200).json({ success: true, order });
  } catch (error) {
    console.error("Order Status Update Error:", error);
    res.status(500).json({ message: error.message });
  }
};

/**
 * ❌ CANCEL ORDER (ADMIN)
 * Admin can cancel any order EXCEPT DELIVERED
 */
export const cancelOrderByAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // ❌ Do not allow cancelling delivered orders
    if (order.status === "DELIVERED") {
      return res.status(400).json({
        message: "Delivered orders cannot be cancelled",
      });
    }

    // If already cancelled, do nothing
    if (order.status === "CANCELLED") {
      return res.status(400).json({
        message: "Order is already cancelled",
      });
    }

    // 🔁 Restore stock
    for (const item of order.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: item.quantity },
      });
    }

    // 🎟️ Restore coupon usage
    if (order.coupon && order.coupon.code) {
      await Coupon.findOneAndUpdate(
        { code: order.coupon.code },
        { $inc: { usedCount: -1 } }
      );
    }

    order.status = "CANCELLED";
    await order.save();

    res.status(200).json({
      success: true,
      message: "Order cancelled successfully by admin",
      order,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
