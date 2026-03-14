const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("Flughafen", "postgres", "viki", {
  host: "localhost",
  dialect: "postgres",
});

module.exports = sequelize;
