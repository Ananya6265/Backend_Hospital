const Doctor = require("../Models/doctorModel");

// ADD DOCTOR
exports.addDoctor = async (req, res) => {
  try {
    const { name, specialty, experience, fees } = req.body;

    if (!name || !specialty || !experience || !fees) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const doctor = new Doctor({
      name,
      specialty,
      experience,
      fees,
    });

    await doctor.save();

    res.status(201).json({ message: "Doctor added successfully", doctor });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// GET ALL DOCTORS
exports.getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// GET DOCTOR BY ID
exports.getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// DELETE DOCTOR
exports.deleteDoctor = async (req, res) => {
  try {
    await Doctor.findByIdAndDelete(req.params.id);
    res.json({ message: "Doctor deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};
