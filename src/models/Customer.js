import mongoose from "mongoose";

const customerSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: 
    {
        type: String,
        required: true,
        unique: true,
    },
    phone: {
        type: String,
    }
}, {timestamps: true});

export default mongoose.model("Customer", customerSchema);