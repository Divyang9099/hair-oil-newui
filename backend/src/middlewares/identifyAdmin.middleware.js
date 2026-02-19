import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

const identifyAdmin = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer ")
    ) {
        token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
        return next(); // Just continue without req.admin
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const admin = await Admin.findById(decoded.id).select("-password");
        if (admin) {
            req.admin = admin;
        }
        next();
    } catch (error) {
        // If token is invalid, we still continue but without req.admin
        // (Optionally could return error, but for public routes like GET products, we want it to work)
        next();
    }
};

export default identifyAdmin;
