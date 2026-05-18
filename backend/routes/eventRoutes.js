const express = require("express");
const router = express.Router();
const {
    createEvent,
    getAllEvents,
    getMyEvents,
    getSingleEvent,
    updateEvent,
    deleteEvent
} = require("../controllers/eventController");
const { isAuthenticated } = require("../middleware/auth");

router.get("/", isAuthenticated, getAllEvents);
router.get("/my-events", isAuthenticated, getMyEvents);
router.get("/:id", isAuthenticated, getSingleEvent);
router.post("/create", isAuthenticated, createEvent);
router.put("/:id", isAuthenticated, updateEvent);
router.delete("/:id", isAuthenticated, deleteEvent);

module.exports = router;