const { Flight, Reservation, Passenger } = require("../models");
const nodemailer = require("nodemailer");

// Create transporter using Ethereal for testing
let transporter;
(async () => {
  const testAccount = await nodemailer.createTestAccount();
  transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });
})();

// POST /reservations/:flight_id
exports.createReservation = async (req, res) => {
  try {
    const { flight_id } = req.params; // ✅ read flight_id from URL

    const { email, passengers } = req.body; // email + passengers come from body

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
        reservation_id: reservation.id, // ✅ correct
      });
    }

    // 6️⃣ Send confirmation email via Ethereal
    const info = await transporter.sendMail({
      from: '"Airline Dev" <no-reply@example.com>',
      to: email,
      subject: `Flight #${flight_id} Reservation Confirmed`,
      text: `Your reservation for flight #${flight_id} is confirmed for ${passengers.length} passenger(s).`,
    });

    reservation.confirmed = true;
    await reservation.save();

    const previewURL = nodemailer.getTestMessageUrl(info);

    res.json({
      message: "Reservation created successfully",
      emailPreview: previewURL,
      reservationId: reservation.id,
    });
    console.log(previewURL); // Log the preview URL for easy access
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.getReservations = async (req, res) => {
  try {
    const { page = 1, limit = 10, email, flight_id } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (email) where.email = email;
    if (flight_id) where.flight_id = flight_id;

    const reservations = await Reservation.findAndCountAll({
      where,
      include: [
        { model: Passenger, as: "passengers" }, // important: lowercase 'passengers'
      ],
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
