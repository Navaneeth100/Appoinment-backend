import express from "express";
import Appointment from "../models/Appointment.js";

const router = express.Router();

router.get("/provider/:id", async (req, res) => {
  const data = await Appointment.find({ provider: req.params.id });

  const total = data.length;
  const completed = data.filter(a => a.status === "completed").length;
  const cancelled = data.filter(a => a.status === "cancelled").length;

  const timeMap = {};
  data.forEach(a => {
    timeMap[a.time] = (timeMap[a.time] || 0) + 1;
  });

  res.json({
    total,
    completed,
    cancelled,
    busiestTime: Object.keys(timeMap).sort((a,b) => timeMap[b] - timeMap[a])[0]
  });
});

export default router;