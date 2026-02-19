import mongoose from "mongoose";

const actionRequestSchema = new mongoose.Schema(
    {
        requester: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Admin",
            required: true,
        },
        action: {
            type: String,
            enum: ["UPDATE", "DELETE"],
            required: true,
        },
        targetType: {
            type: String,
            enum: ["PRODUCT", "CATEGORY"],
            required: true,
        },
        targetId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            refPath: "targetTypeModel",
        },
        newData: {
            type: Object, // Stores the updated fields if action is UPDATE
        },
        reason: {
            type: String,
            default: "Standard maintenance",
        },
        status: {
            type: String,
            enum: ["PENDING", "APPROVED", "REJECTED"],
            default: "PENDING",
        },
        approvedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Admin",
        },
    },
    { timestamps: true }
);

// Virtual for dynamic ref
actionRequestSchema.virtual("targetTypeModel").get(function () {
    return this.targetType === "PRODUCT" ? "Product" : "Category";
});

export default mongoose.model("ActionRequest", actionRequestSchema);
