//npm run seed 

import "dotenv/config"
import mongoose from "mongoose"
import bcrypt from "bcrypt"
import userModel from "./models/user.js"

const regions = [ "Muscat","Dhofar", "Musandam", "Al Buraimi", "Ad Dakhiliyah", "Al Batinah North","Al Batinah South", "Ash Sharqiyah North", "Ash Sharqiyah South", "Ad Dhahirah", "Al Wusta"]

const addAccount = async (account) => {
    const myResult = await userModel.findOne({ email: account.email })
    if (myResult) {
        console.log("Already exist: " + account.email)
    } else {
        account.password = await bcrypt.hash("Admin@123", 10)
        await userModel.create(account)
        console.log("Added: " + account.email)
    }
}

try {
    await mongoose.connect(`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@${process.env.DB_CLUSTER}/${process.env.DB_NAME}`)

    await addAccount({ fullName: "Admin", username: "admin", email: "admin@unchartedoman.om", role: "admin" })

    for (const region of regions) {
        const shortName = region.toLowerCase().replaceAll(" ", "")   
        await addAccount({
            fullName: region + " Region Manager",
            username: "rm_" + shortName,
            email: "rm." + shortName + "@unchartedoman.om",
            role: "regionManager",
            region: region
        })
    }
    console.log("Done !")
} catch (err) {
    console.log(err)
} finally {
    await mongoose.disconnect()
}
