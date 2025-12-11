const router = require("express").Router();
const upload = require("../middlewares/upload");

const {
  getEmployees,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} = require("../controllers/employeeController");

router.get("/", getEmployees);
router.get("/:id", getEmployee);
router.post("/", upload.single("photo"), createEmployee);
router.put("/:id", upload.single("photo"), updateEmployee);
router.delete("/:id", deleteEmployee);

module.exports = router;
