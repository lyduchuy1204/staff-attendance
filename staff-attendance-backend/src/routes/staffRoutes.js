const express = require("express");
const router = express.Router();
const {
  getAllStaffs,
  createStaff,
  updateStaff,
  deleteStaff,
} = require("../controllers/staffController");

router.get("/", getAllStaffs);
router.post("/", createStaff);
router.put("/:id", updateStaff);
router.delete("/:id", deleteStaff);

module.exports = router;
