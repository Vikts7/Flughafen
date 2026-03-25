module.exports = (sequelize, DataTypes) => {
  const Flight = sequelize.define("Flight", {
    fromLocation: DataTypes.STRING,
    toLocation: DataTypes.STRING,

    departureTime: DataTypes.DATE,
    arrivalTime: DataTypes.DATE,

    aircraftType: DataTypes.STRING,
    aircraftNumber: DataTypes.STRING,

    pilotName: DataTypes.STRING,

    economyCapacity: DataTypes.INTEGER,
    businessCapacity: DataTypes.INTEGER,

    initialEconomyCapacity: DataTypes.INTEGER,
    initialBusinessCapacity: DataTypes.INTEGER,
  });

  return Flight;
};
