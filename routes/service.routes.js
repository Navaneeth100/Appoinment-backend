import express from "express";
import Service from "../models/Service.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const service = await Service.create(req.body);
  res.json(service);
});

router.get("/", async (_, res) => {
  const services = await Service.find().populate("provider");
  res.json(services);
});

router.put("/:id", async (req, res) => {
  const updated = await Service.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

router.delete("/:id", async (req, res) => {
  await Service.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

export default router;