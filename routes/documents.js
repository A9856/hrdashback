const router = require("express").Router();
const upload = require("../middlewares/upload");
const { protect } = require("../middlewares/authMiddleware");

const {
  getHRDocuments,
  deleteDocument,
  createDocument,
} = require("../controllers/documentController");

router.get("/hr", protect, getHRDocuments);

router.post("/", protect, upload.single("file"), createDocument);

router.delete("/hr/:id", protect, deleteDocument);

module.exports = router;

