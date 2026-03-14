const router = require("express").Router();
const flightController = require("../controllers/flightController");

router.get("/", flightController.getFlights);
router.post("/", flightController.createFlight);
router.delete("/:id", flightController.deleteFlight);
router.get("/:id", flightController.getOne);

module.exports = router;
