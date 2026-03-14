const router = require("express").Router();
const reservationController = require("../controllers/reservationController");

router.get("/", reservationController.getReservations);
router.post("/:flight_id", reservationController.createReservation);

module.exports = router;
