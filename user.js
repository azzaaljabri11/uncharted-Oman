import mongoose from "mongoose";


const userSchema = new mongoose.Schema(
    {
        fullName: { type: String, required: true },
        username: { type: String, required: true, unique: true },
        email: { type: String, required: true, unique: true },
        phone: { type: String, default: "" },         
        securityQuestion: { type: String, default: "" },  
        securityAnswer: { type: String, default: "" },    
        password: { type: String, required: true },
        role: { type: String, enum: ["user", "owner", "regionManager", "admin"], default: "user" },
        region: { type: String, default: "" },        
        isActive: { type: Boolean, default: true }
    },
    {
        versionKey: false,
        timestamps: true
    }
)

const userModel = new mongoose.model("UsersTbl", userSchema, "UsersTbl")

export default userModel
