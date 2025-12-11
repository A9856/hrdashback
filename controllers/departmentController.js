const Department = require("../models/Department");

exports.getDepartments = async (req, res) => {
  const list = await Department.find().sort({ createdAt: -1 });
  res.json({ departments: list });
};

exports.createDepartment = async (req, res) => {
  const { name } = req.body;
  const dep = await Department.create({ name });
  res.json({ message: "Department added", dep });
};

exports.updateDepartment = async (req, res) => {
  const dep = await Department.findByIdAndUpdate(
    req.params.id,
    { name: req.body.name },
    { new: true }
  );
  res.json({ message: "Updated", dep });
};

exports.deleteDepartment = async (req, res) => {
  await Department.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};
