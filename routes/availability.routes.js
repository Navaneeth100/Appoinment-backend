import express from "express";
import Availability from "../models/Availability.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const data = await Availability.findOneAndUpdate(
    { provider: req.body.provider },
    req.body,
    { upsert: true, new: true }
  );
  res.json(data);
});

router.get("/:providerId", async (req, res) => {
  const data = await Availability.findOne({ provider: req.params.providerId });
  res.json(data);
});

export default router;
