module.exports = (sequelize, DataTypes) => {
  const Passenger = sequelize.define("Passenger", {
    firstName: DataTypes.STRING,
    middleName: DataTypes.STRING,
    lastName: DataTypes.STRING,
    egn: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        is: {
          args: /^[0-9]{10}$/,
          msg: "EGN must be exactly 10 digits",
        },
      },
    },
    phone: DataTypes.STRING,
    nationality: DataTypes.STRING,

    ticketType: {
      type: DataTypes.ENUM("economy", "business"),
    },
  });

  return Passenger;
};
