const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const UserModel = require("./User");
const FlightModel = require("./Flight");
const ReservationModel = require("./Reservation");
const PassengerModel = require("./Passenger");

const User = UserModel(sequelize, DataTypes);
const Flight = FlightModel(sequelize, DataTypes);
const Reservation = ReservationModel(sequelize, DataTypes);
const Passenger = PassengerModel(sequelize, DataTypes);

User.hasMany(Reservation, { foreignKey: "user_id" });
Reservation.belongsTo(User, { foreignKey: "user_id", as: "user" }); // ✅ add 'as'

Flight.hasMany(Reservation, {
  foreignKey: "flight_id",
  as: "reservations",
});

Reservation.belongsTo(Flight, {
  foreignKey: "flight_id",
});

Reservation.hasMany(Passenger, {
  foreignKey: "reservation_id",
  as: "passengers",
});

Passenger.belongsTo(Reservation, {
  foreignKey: "reservation_id",
});

module.exports = {
  sequelize,
  User,
  Flight,
  Reservation,
  Passenger,
};
