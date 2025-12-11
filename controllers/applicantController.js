const Applicant = require("../models/Applicant");

// GET All Applicants
exports.getApplicants = async (req, res) => {
  try {
    const applicants = await Applicant.find().sort({ appliedAt: -1 });
    res.json({ applicants });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE Applicant (Resume Upload)
exports.createApplicant = async (req, res) => {
  try {
    const resumeFile = req.file ? req.file.filename : null;

    const newApplicant = new Applicant({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      position: req.body.position,
      resume: resumeFile
    });

    await newApplicant.save();

    res.json({ message: "Applicant added successfully", applicant: newApplicant });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//UPDATE Applicant
exports.updateApplicant = async (req, res) => {
  try {
    const updated = await Applicant.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json({ message: "Updated", updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE Applicant
exports.deleteApplicant = async (req, res) => {
  try {
    await Applicant.findByIdAndDelete(req.params.id);
    res.json({ message: "Applicant Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
