import express from "express";
import {
    getAllVehicles,
    getAllVehiclesAdmin,
    getVehicleById
} from "../controllers/vehicle.controller.js";

const router = express.Router();

router.get("/", getAllVehicles);
router.get("/:id", getVehicleById);
router.get("/admin", getAllVehiclesAdmin);

export default router;