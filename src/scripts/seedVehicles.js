import dotenv from "dotenv";
import mongoose from "mongoose";
import Vehicle from "../models/Vehicle.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

await Vehicle.insertMany([
  {
    name: "Toyota Vitz",
    category: "economy",
    pricePerDay: 35,
    description:
      "Fuel-efficient compact car ideal for city driving and short trips.",
    transmission: "automatic",
    fuelType: "petrol",
    seats: 5,
    images: [
      "https://picsum.photos/seed/vitz-front/800/600",
      "https://picsum.photos/seed/vitz-side/800/600"
    ],
    isAvailable: true,
  },
  {
    name: "Toyota Fortuner",
    category: "suv",
    pricePerDay: 120,
    description:
      "Spacious and powerful SUV suitable for family trips and long-distance travel.",
    transmission: "automatic",
    fuelType: "diesel",
    seats: 7,
    images: [
      "https://picsum.photos/seed/fortuner-front/800/600",
      "https://picsum.photos/seed/fortuner-interior/800/600"
    ],
    isAvailable: true,
  },
  {
    name: "Toyota Hilux",
    category: "pickup",
    pricePerDay: 95,
    description:
      "Reliable 4x4 pickup truck, perfect for rugged terrain and heavy-duty use.",
    transmission: "manual",
    fuelType: "diesel",
    seats: 5,
    images: [
      "https://picsum.photos/seed/hilux-front/800/600",
      "https://picsum.photos/seed/hilux-rear/800/600"
    ],
    isAvailable: true,
  }
]);

console.log("Vehicles seeded successfully");
process.exit();
