import userModel from "../model/userModels.js"

export const userProfile = async (req, res) => {
    try {
        res.json({ profile:req.user })
    } catch (error) {
        res.json({ error: error.message })
    }
}

export const userUpdate = async (req, res) => {
    const userId = req.params.id
    try {
        const user = await userModel.findByIdAndUpdate(
            userId,
            req.body,
            { new: true }
        ).select("-password")
        res.json({ message: "User updated successfully", user })
    } catch (error) {
        res.json({ error: error.message })
    }
}