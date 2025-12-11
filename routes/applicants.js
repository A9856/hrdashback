const router = require("express").Router();
const upload = require("../middlewares/upload");

const {
  getApplicants,
  createApplicant,
  updateApplicant,
  deleteApplicant
} = require("../controllers/applicantController");

// GET
router.get("/", getApplicants);

// POST (resume upload)
router.post("/", upload.single("resume"), createApplicant);

// PUT
router.put("/:id",upload.single("resume"), updateApplicant);

// DELETE
router.delete("/:id", deleteApplicant);

module.exports = router;
