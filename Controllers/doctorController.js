exports.addDoctor = async (req, res) => {
  try {
    const { name, specialization, experience, fees } = req.body;

    if (!name || !specialization || !experience || !fees) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const doctor = new Doctor({
      name,
      specialization,
      experience,
      fees,
    });

    await doctor.save();

    res.status(201).json({ message: "Doctor added successfully", doctor });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};
