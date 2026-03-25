const { Flight, Reservation, Passenger, User } = require("../models");
const { Op } = require("sequelize"); // Import operators

exports.getFlights = async (req, res) => {
  try {
    const { page = 1, limit = 10, from, to } = req.query;

    const offset = (page - 1) * limit;
    const where = {};

    if (from) {
      where.fromLocation = { [Op.iLike]: `%${from}%` }; // case-insensitive search
    }
    if (to) {
      where.toLocation = { [Op.iLike]: `%${to}%` };
    }

    const flights = await Flight.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [["departureTime", "ASC"]],
    });

    res.json({
      total: flights.count,
      pages: Math.ceil(flights.count / limit),
      data: flights.rows,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
};

exports.createFlight = async (req, res) => {
  try {
    const flight = await Flight.create({
      ...req.body,
      initialEconomyCapacity: req.body.economyCapacity,
      initialBusinessCapacity: req.body.businessCapacity,
    });
    res.json(flight);
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
};

exports.getOne = async (req, res) => {
  try {
    const { id } = req.params;

    const includeReservations = req.user
      ? [
          {
            model: Reservation,
            as: "reservations", // must match Flight.hasMany(Reservation, { as: "reservations" })
            include: [
              { model: Passenger, as: "passengers" }, // must match Reservation.hasMany(Passenger, { as: "passengers" })
            ],
          },
        ]
      : [];
    const flight = await Flight.findOne({
      where: { id },
      include: [
        {
          model: Reservation,
          as: "reservations", // must match Flight.hasMany(Reservation, { as: "reservations" })
          include: [
            { model: Passenger, as: "passengers" }, // must match Reservation.hasMany(Passenger, { as: "passengers" })
            {
              model: User,
              as: "user",
              attributes: ["firstName", "lastName", "email"],
            }, // must match Reservation.belongsTo(User, { as: "user" })
          ],
        },
      ],
    });

    if (!flight) return res.status(404).json({ message: "Flight not found" });

    // Calculate reserved seats
    // let reservedEconomy = 0;
    // let reservedBusiness = 0;
    // flight.reservations.forEach((reservation) => {
    //   reservation.passengers.forEach((p) => {
    //     if (p.ticketType === "economy") reservedEconomy++;
    //     if (p.ticketType === "business") reservedBusiness++;
    //   });
    // });

    const flightData = {
      ...flight.toJSON(),
      economyRemaining: flight.economyCapacity,
      businessRemaining: flight.businessCapacity,
      economyTotal: flight.initialEconomyCapacity,
      businessTotal: flight.initialBusinessCapacity,
    };

    res.json(flightData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.deleteFlight = async (req, res) => {
  try {
    await Flight.destroy({
      where: { id: req.params.id },
    });
    res.json({ message: "Flight deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
