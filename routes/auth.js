const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const { validate } = require("../middlewares/validationMiddleware");
const authCtrl = require("../controllers/authController");

// REGISTER
router.post(
  "/register",
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email required"),
    body("password").isLength({ min: 6 }).withMessage("Password min 6 chars"),
    body("role").optional().isIn(["superadmin", "hr", "employee"])
  ],
  validate,
  authCtrl.register
);

// LOGIN
router.post(
  "/login",
  [
    body("email").isEmail(),
    body("password").notEmpty()
  ],
  validate,
  authCtrl.login
);

// GET ALL USERS
router.get("/", authCtrl.getUsers);

// GET USER BY ID
router.get("/:id", authCtrl.getUserById);

// UPDATE USER
router.put(
  "/:id",
  [
    body("name").optional(),
    body("email").optional().isEmail(),
    body("role").optional().isIn(["superadmin", "hr", "employee"]),
  ],
  validate,
  authCtrl.updateUser
);

// DELETE USER
router.delete("/:id", authCtrl.deleteUser);

module.exports = router;
