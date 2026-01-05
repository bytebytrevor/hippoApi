// DELETE OR PROTECT THIS FILE

import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import Admin from "../models/Admin.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

const hashedPassword = await bcrypt.hash("Hipp0@admin001#", 10);

await Admin.create({
    email: "trevormngwenya@gmail.com",
    password: hashedPassword,
});

console.log("Admin created");
process.exit();