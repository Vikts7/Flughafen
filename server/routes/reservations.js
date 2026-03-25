const router = require("express").Router();
const reservationController = require("../controllers/reservationController");
const { verifyToken } = require("../middleware/auth");

router.get("/", verifyToken, reservationController.getReservations);
router.post(
  "/:flight_id",
  verifyToken,
  reservationController.createReservation,
);

module.exports = router;
