import ActionRequest from "../../models/ActionRequest.js";
import Product from "../../models/Product.js";
import Category from "../../models/Category.js";

// SUBMIT A REQUEST
export const createRequest = async (req, res) => {
    try {
        if (req.admin.role === "ROOT_ADMIN") {
            return res.status(403).json({ message: "Root Admin cannot submit requests. Please perform direct actions." });
        }

        const { action, targetType, targetId, newData, reason } = req.body;

        // Verify target exists
        let target;
        if (targetType === "PRODUCT") {
            target = await Product.findById(targetId);
        } else {
            target = await Category.findById(targetId);
        }

        if (!target) {
            return res.status(404).json({ message: "Target resource not found" });
        }

        const request = await ActionRequest.create({
            requester: req.admin._id,
            action,
            targetType,
            targetId,
            newData,
            reason,
            status: "PENDING",
        });

        res.status(201).json({ message: "Request submitted for root admin approval", request });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET ALL PENDING REQUESTS (Root Admin only)
export const getRequests = async (req, res) => {
    try {
        // Fetch and strictly filter requests
        const allRequests = await ActionRequest.find({ status: "PENDING" })
            .populate("requester", "name email role")
            .populate("targetId")
            .sort("-createdAt");

        // Filter: Keep ONLY requests where the requester exists and is NOT a ROOT_ADMIN
        const requests = allRequests.filter(req => {
            const hasRequester = req.requester && typeof req.requester === 'object';
            const isNotRoot = hasRequester && req.requester.role !== "ROOT_ADMIN";
            return hasRequester && isNotRoot;
        });

        res.json(requests);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// APPROVE REQUEST
export const approveRequest = async (req, res) => {
    try {
        const { id } = req.params;
        const request = await ActionRequest.findById(id);

        if (!request) {
            return res.status(404).json({ message: "Request not found (it may have been deleted)" });
        }

        if (request.status !== "PENDING") {
            return res.status(400).json({ message: `Request is already ${request.status.toLowerCase()}` });
        }

        // Execute the action
        if (request.action === "DELETE") {
            if (request.targetType === "PRODUCT") {
                await Product.findByIdAndDelete(request.targetId);
            } else {
                await Category.findByIdAndDelete(request.targetId);
            }
        } else if (request.action === "UPDATE") {
            if (request.targetType === "PRODUCT") {
                await Product.findByIdAndUpdate(request.targetId, request.newData);
            } else {
                await Category.findByIdAndUpdate(request.targetId, request.newData);
            }
        }

        request.status = "APPROVED";
        request.approvedBy = req.admin._id;
        await request.save();

        res.json({ message: `Request successfully approved and ${request.action.toLowerCase()} executed.` });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// REJECT REQUEST
export const rejectRequest = async (req, res) => {
    try {
        const { id } = req.params;
        const request = await ActionRequest.findById(id);

        if (!request) return res.status(404).json({ message: "Request not found" });

        request.status = "REJECTED";
        request.approvedBy = req.admin._id;
        await request.save();

        res.json({ message: "Request rejected" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
