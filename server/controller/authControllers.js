import userModel from "../model/userModels.js";
import bcrypt from 'bcryptjs'
import jwt from "jsonwebtoken"

export const registeration = async (req, res) => {
    const { username, email, password } = req.body
    // username: "Ashok", email: "ashok@gmail.com", password: "1234"
    try {
        if (!username || !email || !password) {
            return res.json({ error: "All filed is required" })
        }
        const userEmail = await userModel.findOne({ email })
        if (userEmail) {
            return res.status(400).json({ error: "Choose another email" })
        }
        const hashedPassword = await bcrypt.hash(password, 5);
        const user = await userModel.create({
            username,
            email,
            password: hashedPassword
        })
        res.json({ message: "Registeration successfully", user })

    } catch (error) {
        res.json({ error: error.message })
    }
}

export const login = async (req, res) => {
    const { email, password } = req.body
    try {
        const user = await userModel.findOne({ email })
        if (!user) {
            return res.json({ error: "User not registered" })
        }
        const isValid = await bcrypt.compare(password, user.password)
        if (!isValid) {
            return res.json({ error: "Invalid password" })
        }
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET
        )
        res.json({ message: "Login successuflly", token,user })

    } catch (error) {
        res.json({ error: error.message })
    }
}