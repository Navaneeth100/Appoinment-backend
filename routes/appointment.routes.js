import express from "express";
import Appointment from "../models/Appointment.js";

const router = express.Router();

router.get("/provider/:providerId/:date", async (req, res) => {
  try {
    const { providerId, date } = req.params;

    const appointments = await Appointment.find({
      provider: providerId,
      date,
      status: "booked"
    });

    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", async (req, res) => {
  const { provider, date, time } = req.body;

  const now = new Date();
  const slotTime = new Date(`${date}T${time}`);

  if (slotTime < now) {
    return res.status(400).json({ message: "Past slot not allowed" });
  }

  const exists = await Appointment.findOne({ provider, date, time, status: "booked" });
  if (exists) {
    return res.status(400).json({ message: "Slot already booked" });
  }

  const appointment = await Appointment.create(req.body);
  res.json(appointment);
});


router.get("/user/:id", async (req, res) => {
  const appointments = await Appointment.find({ user: req.params.id })
    .populate("service");
  res.json(appointments);
});

router.delete("/:id", async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);

  const slotTime = new Date(`${appointment.date}T${appointment.time}`);
  if (slotTime < new Date()) {
    return res.status(400).json({ message: "Cannot cancel past appointment" });
  }

  appointment.status = "cancelled";
  await appointment.save();

  res.json({ success: true });
});

export default router;