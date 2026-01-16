import mongoose from "mongoose";

const availabilitySchema = new mongoose.Schema({
  provider: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  workingDays: [String],
  startTime: String,
  endTime: String,
  blockedDates: [String]
});

export default mongoose.model("Availability", availabilitySchema);
