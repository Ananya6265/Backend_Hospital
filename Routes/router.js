const express = require("express");
const router = express.Router();

const { addDoctor, getAllDoctors, getDoctorById, deleteDoctor } =
  require("../Controllers/doctorController");

const { bookAppointment, getMyAppointments, cancelAppointment } =
  require("../Controllers/appointmentController");

const { register, login } = require("../Controllers/authController");

const { verifyToken, isAdmin } = require("../middlewares/authMiddleware");

router.post("/auth/register", register);
router.post("/auth/login", login);

router.post("/doctors/add", verifyToken, isAdmin, addDoctor);
// router.get("/doctors/all", getAllDoctors);
// router.get("/doctors/:id", getDoctorById);
// router.delete("/doctors/:id", verifyToken, isAdmin, deleteDoctor);

router.post("/appointments/book", verifyToken, bookAppointment);
router.get("/appointments/my", verifyToken, getMyAppointments);
router.put("/appointments/cancel/:id", verifyToken, cancelAppointment);

module.exports = router;
