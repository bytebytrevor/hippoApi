import mongoose from "mongoose";

const vehicleSchema = mongoose.Schema({
    category: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        required:true,
    },
    pricePerDay: {
        type: Number,
        required: true,
        min: 0
    },
    description: {
        type: String,
        required: true,
    },
    transmission: {
      type: String,
      enum: ["manual", "automatic"],
    },

    fuelType: {
      type: String,
      enum: ["petrol", "diesel", "hybrid", "electric"],
    },
    seats: {
      type: Number,
      min: 1,
    },
    images: {
        type: [String],
        default: [],
    },
    isAvailable: {
        type: Boolean,
        required: true,
    }
}, { timestamps: true });

export default mongoose.model("Vehicle", vehicleSchema);