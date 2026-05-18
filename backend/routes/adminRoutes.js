const express = require("express");
const router = express.Router();
const { getDashboardStats, getAllUsers, deleteUser, getAllEvents, deleteEvent } = require("../controllers/adminController");
const { isAuthenticated, isAdmin } = require("../middleware/auth");

router.get("/dashboard", isAuthenticated, isAdmin, getDashboardStats);
router.get("/users", isAuthenticated, isAdmin, getAllUsers);
router.delete("/users/:userId", isAuthenticated, isAdmin, deleteUser);
router.get("/events", isAuthenticated, isAdmin, getAllEvents);
router.delete("/events/:eventId", isAuthenticated, isAdmin, deleteEvent);

module.exports = router;