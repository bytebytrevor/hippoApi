// DELETE OR PROTECT THIS FILE

import dotenv from "dotenv";
import mongoose from "mongoose";
import Customer from "../models/Customer.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

await Customer.create({
    name: "Trevor Ngwenya",
    email: "trevorm.dev@gmail.com",
    phone: "0771728515",
});

console.log("Customer created");
process.exit();