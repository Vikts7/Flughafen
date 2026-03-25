const { Flight, Reservation, Passenger } = require("../models");
const nodemailer = require("nodemailer");
require("dotenv").config();

// ✅ Setup Gmail transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Verify transporter once when server starts
transporter.verify((err, success) => {
  if (err) console.error("Email config error:", err);
  else console.log("Email ready to send!");
});

// POST /reservations/:flight_id
exports.createReservation = async (req, res) => {
  try {
    const { flight_id } = req.params;
    const { email, passengers } = req.body;

    if (!email || !passengers || passengers.length === 0) {
      return res
        .status(400)
        .json({ message: "Email and passengers are required" });
    }

    // 1️⃣ Check if flight exists
    const flight = await Flight.findByPk(flight_id);
    if (!flight) return res.status(404).json({ message: "Flight not found" });

    // 2️⃣ Count seats per ticket type
    const economyCount = passengers.filter(
      (p) => p.ticketType.toLowerCase() === "economy",
    ).length;
    const businessCount = passengers.filter(
      (p) => p.ticketType.toLowerCase() === "business",
    ).length;

    if (economyCount > flight.economyCapacity)
      return res.status(400).json({ message: "Not enough economy seats" });
    if (businessCount > flight.businessCapacity)
      return res.status(400).json({ message: "Not enough business seats" });

    // 3️⃣ Update flight capacity
    flight.economyCapacity -= economyCount;
    flight.businessCapacity -= businessCount;
    await flight.save();

    const user_id = req.user?.id || null;

    // 4️⃣ Create reservation
    const reservation = await Reservation.create({
      email,
      flight_id,
      user_id,
    });

    // 5️⃣ Create passengers
    for (const p of passengers) {
      await Passenger.create({
        firstName: p.firstName,
        middleName: p.middleName,
        lastName: p.lastName,
        egn: p.egn,
        phone: p.phone,
        nationality: p.nationality,
        ticketType: p.ticketType.toLowerCase(),
        reservation_id: reservation.id,
      });
    }

    // 6️⃣ Send confirmation email safely
    try {
      const passengersTable = passengers
        .map(
          (p, idx) => `
        <tr>
          <td>${idx + 1}</td>
          <td>${p.firstName} ${p.middleName || ""} ${p.lastName}</td>
          <td>${p.egn}</td>
          <td>${p.nationality}</td>
          <td>${p.phone}</td>
          <td>${p.ticketType}</td>
        </tr>
      `,
        )
        .join("");

      const info = await transporter.sendMail({
        from: '"Airline Dev" <vittoriatsdev@gmail.com>',
        to: email,
        subject: `Reservation Confirmed: ${flight.fromLocation} → ${flight.toLocation}`,
        html: `
          <h2>✅ Reservation Confirmed</h2>
          <p>Your flight from <b>${flight.fromLocation}</b> to <b>${flight.toLocation}</b> Flight #${flight_id} is booked.</p>
          <p>Departure: ${new Date(flight.departureTime).toLocaleString()}</p>
          <p>Arrival: ${new Date(flight.arrivalTime).toLocaleString()}</p>
          <p>User Email: ${email}</p>
          <h3>Passengers:</h3>
          <table border="1" cellpadding="5" cellspacing="0">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>EGN</th>
                <th>Nationality</th>
                <th>Phone</th>
                <th>Ticket</th>
              </tr>
            </thead>
            <tbody>
              ${passengersTable}
            </tbody>
          </table>
          <br/>
          <p>Thank you for choosing us ✈️</p>
        `,
      });

      console.log("REAL EMAIL SENT:", info.response);
      reservation.confirmed = true;
    } catch (emailErr) {
      console.error("Failed to send reservation email:", emailErr);
      reservation.confirmed = false;
    }

    await reservation.save();

    res.json({
      message: "Reservation created successfully",
      reservationId: reservation.id,
      emailSent: reservation.confirmed,
    });
  } catch (err) {
    console.error(err);
    if (err.name === "SequelizeValidationError") {
      return res.status(400).json({
        message: "Validation error",
        errors: err.errors.map((e) => e.message),
      });
    }
    res.status(500).json({ message: "Server error" });
  }
};

// GET /reservations
exports.getReservations = async (req, res) => {
  try {
    const { page = 1, limit = 10, email, flight_id } = req.query;
    const offset = (page - 1) * limit;

    const where = { user_id: req.user.id };
    if (email) where.email = email;
    if (flight_id) where.flight_id = flight_id;

    const reservations = await Reservation.findAndCountAll({
      where,
      include: [{ model: Passenger, as: "passengers" }, { model: Flight }],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [["createdAt", "DESC"]],
    });

    res.json({
      total: reservations.count,
      pages: Math.ceil(reservations.count / limit),
      data: reservations.rows,
    });
  } catch (err) {
    res.status(500).json(err);
  }
};
