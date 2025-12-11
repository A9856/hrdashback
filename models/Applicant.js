const mongoose = require("mongoose");

const ApplicantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  position: { type: String, required: true },  // kis role ke liye apply kiya
  resume: String,                               // uploaded file ka path
  status: { type: String, default: "pending" }, // pending / shortlisted / hired
  appliedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Applicant", ApplicantSchema);
