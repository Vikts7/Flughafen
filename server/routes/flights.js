const router = require("express").Router();
const flightController = require("../controllers/flightController");
const { verifyToken, isAdmin, optionalAuth } = require("../middleware/auth");

router.get("/", flightController.getFlights);
router.post("/", verifyToken, isAdmin, flightController.createFlight);
router.delete("/:id", verifyToken, isAdmin, flightController.deleteFlight);
router.get("/:id", optionalAuth, flightController.getOne);

module.exports = router;
