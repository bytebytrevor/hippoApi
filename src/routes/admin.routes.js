import express from "express";
import { protectAdmin } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/dashboard", protectAdmin, (req, res) => {
    res.json({ message: "Welcome Admin" });
});

export default router;