import mongoose from "mongoose";

const TrialSchema = new mongoose.Schema(
  {
    company: { type: String, required: true },
    status: { type: String, required: true },
    progress: { type: String, required: true },
    type: { type: String },
    mrr: { type: Number },
    lastSFUpdate: { type: Date },
    quarter: { type: String },
  },
  { timestamps: true }
);

// Prevent re-registration of model during hot reloads in dev
export default mongoose.models.Trial || mongoose.model("Trial", TrialSchema);
