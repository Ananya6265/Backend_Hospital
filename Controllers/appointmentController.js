const Appointment = require("../Models/appointmentModel");

// BOOK APPOINTMENT
exports.bookAppointment = async (req, res) => {
  try {
    const { doctorId, date, time, notes } = req.body;

    if (!doctorId || !date || !time) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const appt = new Appointment({
      doctorId,
      userId: req.user.id, // user from JWT
      date,
      time,
      notes,
      status: "booked"
    });

    await appt.save();

    res.status(201).json({ message: "Appointment booked", appt });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// GET MY APPOINTMENTS
exports.getMyAppointments = async (req, res) => {
  try {
    const appts = await Appointment.find({ userId: req.user.id }).populate("doctorId");

    res.json(appts);

  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};

// CANCEL APPOINTMENT
exports.cancelAppointment = async (req, res) => {
  try {
    const updated = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: "cancelled" },
      { new: true }
    );

    res.json({ message: "Appointment cancelled", updated });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};
