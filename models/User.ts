import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  githubId: { type: String, required: true, unique: true },
  email: { type: String, required: true },
  name: { type: String },
  image: { type: String },
  role: { type: String, default: "user" }, // optional: user/admin/etc.
  joinedAt: { type: Date, default: Date.now },
});

export default mongoose.models.User || mongoose.model("User", UserSchema);
