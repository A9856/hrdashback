const Employee = require("../models/Employee");
const path = require("path");

// CREATE EMPLOYEE
exports.createEmployee = async (req, res) => {
  try {
    let data = req.body;

    // Agar file upload hui ho
    if (req.file) {
      // Relative path store kar rahe hain
      data.photo = path.join("uploads", req.file.filename);
    }

    const emp = await Employee.create(data);
    res.status(201).json({ message: "Employee created", emp });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

// GET ALL EMPLOYEES
exports.getEmployees = async (_, res) => {
  try {
    const list = await Employee.find();
    // res.json(list);
    res.json({ employees: list });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET EMPLOYEE BY ID
exports.getEmployee = async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ message: "Employee not found" });
    res.json(emp);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE EMPLOYEE
exports.updateEmployee = async (req, res) => {
  try {
    let data = req.body;

    // Agar new file upload hui ho
    if (req.file) {
      data.photo = path.join("uploads", req.file.filename);
    }

    const updated = await Employee.findByIdAndUpdate(req.params.id, data, { new: true });
    if (!updated) return res.status(404).json({ message: "Employee not found" });

    res.json({ message: "Employee updated", updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE EMPLOYEE
exports.deleteEmployee = async (req, res) => {
  try {
    const deleted = await Employee.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Employee not found" });

    res.json({ message: "Employee deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
