const express = require("express");
const Student = require("../models/Student");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// JWT authentication
router.use(authMiddleware);

// Create Student
router.post("/", async (req, res) => {
  const student = await Student.create(req.body);

  res.status(201).json({
    message: "Student created successfully",
    student,
  });
});

// Get All Students
router.get("/", async (req, res) => {
  const students = await Student.find();

  res.json({
    message: "Students fetched successfully",
    students,
  });
});

// Get Single Student
router.get("/:id", async (req, res) => {
  const student = await Student.findById(req.params.id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  res.json({
    message: "Student fetched successfully",
    student,
  });
});

// Update Student
router.put("/:id", async (req, res) => {
  const student = await Student.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  res.json({
    message: "Student updated successfully",
    student,
  });
});

// Delete Student
router.delete("/:id", async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);

  if (!student) {
    return res.status(404).json({
      message: "Student not found",
    });
  }

  res.json({
    message: "Student deleted successfully",
  });
});

module.exports = router;