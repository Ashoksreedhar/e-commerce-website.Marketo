import userModel from "../model/userModels.js";
import jwt from "jsonwebtoken"

export const protect = async (req, res, next) => {
    try {
        const token = req.headers.authorization;
        if (!token) {
            return res.json({ error: "No token provider" })
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decoded.userId).select("-password")
        if (!user) {
            return res.json({ error: "User not found" })
        }
        req.user = user
        next()
    } catch (error) {
        res.json({ error: error.message })
    }
}

export const authroizeRoles = (...roles) => { 
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.json({ error: "Access denied" })
        }
        next()
    }
}
