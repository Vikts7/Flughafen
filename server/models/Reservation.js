module.exports = (sequelize, DataTypes) => {
  const Reservation = sequelize.define("Reservation", {
    email: DataTypes.STRING,
    confirmed: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  });

  return Reservation;
};
