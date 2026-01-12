import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  image: { type: String, required: true },
  name: { type: String, required: true },
  age: { type: Number, required: true },
  role: {
    type: String,
    enum: ["frontend", "backend"],
    default: "frontend",
    required: true,
  },
});

const Profile = mongoose.model("profiles", userSchema);
export default Profile;
