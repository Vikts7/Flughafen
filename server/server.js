require("dotenv").config();
const express = require("express");
const cors = require("cors");

const { sequelize } = require("./models");

const userRoutes = require("./routes/users");
const flightRoutes = require("./routes/flights");
const reservationRoutes = require("./routes/reservations");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/users", userRoutes);
app.use("/flights", flightRoutes);
app.use("/reservations", reservationRoutes);

sequelize.sync().then(() => {
  app.listen(5000, () => {
    console.log("Server running on port 5000");
  });
});
