const Staff = require("../models/Staff");

// @desc    Lấy tất cả nhân viên
// @route   GET /api/staffs
const getAllStaffs = async (req, res) => {
  try {
    const staffs = await Staff.find().sort({ createdAt: -1 });
    res.json(staffs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Tạo nhân viên mới
// @route   POST /api/staffs
const createStaff = async (req, res) => {
  try {
    const { name, department, status } = req.body;
    const staff = await Staff.create({ name, department, status });
    res.status(201).json(staff);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Cập nhật nhân viên
// @route   PUT /api/staffs/:id
const updateStaff = async (req, res) => {
  try {
    const staff = await Staff.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!staff) {
      return res.status(404).json({ message: "Staff not found" });
    }
    res.json(staff);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Xóa nhân viên
// @route   DELETE /api/staffs/:id
const deleteStaff = async (req, res) => {
  try {
    const staff = await Staff.findByIdAndDelete(req.params.id);
    if (!staff) {
      return res.status(404).json({ message: "Staff not found" });
    }
    res.json({ message: "Staff deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllStaffs,
  createStaff,
  updateStaff,
  deleteStaff,
};
