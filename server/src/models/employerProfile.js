import mongoose from "mongoose";

const profileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    companyName: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    companyWebsite: {
      type: String,
      trim: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    industry: {
      type: String,
      required: true,
      trim: true,
    },
    companyLogo: {
      type: String,
    },
    socialLinks: {
      linkedin: { type: String, default: "" },
      businessEmail: { type: String, default: "" },
    },
  },
  { timestamps: true },
);

const EmployerProfile = mongoose.model("EmployerProfile", profileSchema);

export default EmployerProfile;
