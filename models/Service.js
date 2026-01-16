import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
  name: String,
  duration: Number,
  price: Number,
  provider: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

export default mongoose.model("Service", serviceSchema);