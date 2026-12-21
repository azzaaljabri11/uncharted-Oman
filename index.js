import express from "express"
import cors from "cors"
import "dotenv/config"
import mongoose from "mongoose"
import bcrypt from "bcrypt"
import nodemailer from "nodemailer"
import userModel from "./models/user.js"

const UnchartedOmanApp = new express()

UnchartedOmanApp.use(express.json())
UnchartedOmanApp.use(cors())


UnchartedOmanApp.listen(process.env.PORT, async () => {
    try {
        console.log(`Server running at port ${process.env.PORT}`)
        await mongoose.connect(`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@${process.env.DB_CLUSTER}/${process.env.DB_NAME}`)
        console.log("Database connected !")
    } catch (err) {
        console.log(err)
    }
})


const mailer = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
})

const sendWelcomeEmail = async (user) => {
    await mailer.sendMail({
        from: `"Uncharted Oman" <${process.env.EMAIL_USER}>`,
        to: user.email,
        subject: "Welcome to Uncharted Oman!",
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 520px; margin: auto; border: 1px solid #e2e5e0; border-radius: 10px; overflow: hidden;">
                <div style="background: #12372f; color: #ffffff; padding: 24px;">
                    <h2 style="margin: 0;">Welcome to Uncharted Oman</h2>
                </div>
                <div style="padding: 24px; color: #3f4b47;">
                    <p>Hi <b>${user.fullName}</b>,</p>
                    <p>Your account was created successfully as a <b>${user.role === "owner" ? "Place Owner" : "Regular User"}</b>.</p>
                    <p>Username: <b>${user.username}</b></p>
                    <p>Start exploring the hidden gems of Oman!</p>
                    <p style="color: #6b7570; font-size: 13px;">The Uncharted Oman team</p>
                </div>
            </div>
        `
    })
}



const checkRole = (allowedRoles) => {
    return async (req, res, next) => {
        try {
            const myResult = await userModel.findOne({ email: req.headers.useremail })
            if (!myResult) {
                return res.status(401).send({ message: "Please login first !" })
            }
            if (!allowedRoles.includes(myResult.role)) {
                return res.status(403).send({ message: "You are not allowed to do this !" })
            }
            next()
        } catch (err) {
            console.log(err)
        }
    }
}



const isStrongPassword = (password) => {
    return typeof password === "string" && password.length >= 8 && /[A-Za-z]/.test(password) && /[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password)
}


UnchartedOmanApp.post("/register", async (req, res) => {
    try {
        if (req.body.role !== "user" && req.body.role !== "owner") {
            return res.status(400).send({ message: "You can only register as a Visitor or a Place Owner !" })
        }

        if (!isStrongPassword(req.body.password)) {
            return res.status(400).send({ message: "Password must be at least 8 characters with a letter, a number and a special character !" })
        }

        if (!req.body.securityQuestion || !req.body.securityAnswer) {
            return res.status(400).send({ message: "Choose a security question and write an answer !" })
        }

        if (req.body.role === "owner" && !req.body.phone) {
            return res.status(400).send({ message: "Phone number is required for Place Owners !" })
        }

        // check BEFORE creating the account
        // collation strength 2 = ignore capital/small letters ("Wafa_A" = "wafa_a")
        const usernameExist = await userModel.findOne({ username: req.body.username }).collation({ locale: "en", strength: 2 })
        if (usernameExist) {
            return res.status(400).send({ message: "Username already taken !" })
        }
        const emailExist = await userModel.findOne({ email: req.body.email }).collation({ locale: "en", strength: 2 })
        if (emailExist) {
            return res.status(400).send({ message: "Email already registered !" })
        }

        const encryptedPassword = await bcrypt.hash(req.body.password, 10)
       
        const encryptedAnswer = await bcrypt.hash(req.body.securityAnswer.trim().toLowerCase(), 10)
        const newUser = {
            fullName: req.body.fullName,
            username: req.body.username,
            email: req.body.email,
            phone: req.body.phone,
            password: encryptedPassword,
            role: req.body.role,
            securityQuestion: req.body.securityQuestion,
            securityAnswer: encryptedAnswer
        }
        const myResult = await userModel.create(newUser)

        
        try {
            await sendWelcomeEmail(myResult)
            console.log("Welcome email sent to " + myResult.email)
        } catch (err) {
            console.log("Welcome email not sent: " + err.message)
        }
        // log the new user in directly (send the data WITHOUT the password)
        res.send({
            message: "Registration Successful !",
            user: {
                _id: myResult._id,
                fullName: myResult.fullName,
                username: myResult.username,
                email: myResult.email,
                role: myResult.role,
                region: myResult.region
            }
        })
    } catch (err) {
        console.log(err)
        res.status(500).send({ message: "Server error !" })
    }
})



UnchartedOmanApp.post("/login", async (req, res) => {
    try {
        const myResult = await userModel.findOne({
            $or: [{ email: req.body.email }, { username: req.body.email }]
        })
        
        if (!myResult) {
            return res.status(401).send({ message: "Invalid username/email or password !" })
        }

        const chkPassword = await bcrypt.compare(req.body.password, myResult.password)
        if (!chkPassword) {
            return res.status(401).send({ message: "Invalid username/email or password !" })
        }

        if (!myResult.isActive) {
            return res.status(403).send({ message: "Your account is disabled !" })
        }

        
        res.send({
            message: "Login Success !",
            user: {
                _id: myResult._id,
                fullName: myResult.fullName,
                username: myResult.username,
                email: myResult.email,
                role: myResult.role,
                region: myResult.region
            }
        })
    } catch (err) {
        console.log(err)
        res.status(500).send({ message: "Server error !" })
    }
})



UnchartedOmanApp.post("/getSecurityQuestion", async (req, res) => {
    try {
        const myResult = await userModel.findOne({ email: req.body.email })
        if (!myResult) {
            return res.status(404).send({ message: "No account found with this email !" })
        }
        if (!myResult.securityQuestion) {
            return res.status(400).send({ message: "This account has no security question. Please contact the admin !" })
        }
        res.send({ securityQuestion: myResult.securityQuestion })
    } catch (err) {
        console.log(err)
        res.status(500).send({ message: "Server error !" })
    }
})

UnchartedOmanApp.put("/resetPassword", async (req, res) => {
    try {
        const myResult = await userModel.findOne({ email: req.body.email })
        if (!myResult) {
            return res.status(404).send({ message: "No account found with this email !" })
        }

        const chkAnswer = await bcrypt.compare((req.body.securityAnswer || "").trim().toLowerCase(), myResult.securityAnswer)
        if (!chkAnswer) {
            return res.status(401).send({ message: "Wrong answer !" })
        }

        if (!isStrongPassword(req.body.password)) {
            return res.status(400).send({ message: "Password must be at least 8 characters with a letter, a number and a special character !" })
        }

        const encryptedPassword = await bcrypt.hash(req.body.password, 10)
        await userModel.findOneAndUpdate({ email: req.body.email }, { password: encryptedPassword })
        res.send({ message: "Password updated !" })
    } catch (err) {
        console.log(err)
        res.status(500).send({ message: "Server error !" })
    }
})



UnchartedOmanApp.put("/changePassword", checkRole(["user", "owner"]), async (req, res) => {
    try {
        const myResult = await userModel.findOne({ email: req.headers.useremail })

        const chkPassword = await bcrypt.compare(req.body.oldPassword || "", myResult.password)
        if (!chkPassword) {
            return res.status(401).send({ message: "Current password is wrong !" })
        }

        if (!isStrongPassword(req.body.password)) {
            return res.status(400).send({ message: "Password must be at least 8 characters with a letter, a number and a special character !" })
        }

        if (req.body.password === req.body.oldPassword) {
            return res.status(400).send({ message: "New password must be different from the current password !" })
        }

        myResult.password = await bcrypt.hash(req.body.password, 10)
        await myResult.save()
        res.send({ message: "Password changed successfully !" })
    } catch (err) {
        console.log(err)
        res.status(500).send({ message: "Server error !" })
    }
})



UnchartedOmanApp.get("/allUsers", checkRole(["admin"]), async (req, res) => {
    try {
        const myResult = await userModel.find({}, { password: 0 })
        res.send(myResult)
    } catch (err) {
        console.log(err)
    }
})


