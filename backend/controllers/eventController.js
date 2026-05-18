const Event = require("../models/eventModel");

exports.createEvent = async (req, res) => {
    try {
        const { title, description, date, location, category } = req.body;
        if (!title || !description || !date || !location) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }
        const event = await Event.create({
            title,
            description,
            date,
            location,
            category,
            createdBy: req.userId
        });
        res.status(201).json({
            success: true,
            message: "Event created successfully",
            event
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.getAllEvents = async (req, res) => {
    try {
        const events = await Event.find()
            .populate("createdBy", "name email")
            .sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            count: events.length,
            events
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.getMyEvents = async (req, res) => {
    try {
        const events = await Event.find({ createdBy: req.userId })
            .sort({ createdAt: -1 });
        res.status(200).json({
            success: true,
            count: events.length,
            events
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.getSingleEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id)
            .populate("createdBy", "name email");
        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event not found"
            });
        }
        res.status(200).json({
            success: true,
            event
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.updateEvent = async (req, res) => {
    try {
        let event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event not found"
            });
        }
        
        if (event.createdBy.toString() !== req.userId.toString()) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to update this event"
            });
        }
        event = await Event.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        res.status(200).json({
            success: true,
            message: "Event updated successfully",
            event
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

exports.deleteEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({
                success: false,
                message: "Event not found"
            });
        }
        
        if (event.createdBy.toString() !== req.userId.toString()) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to delete this event"
            });
        }
        await Event.findByIdAndDelete(req.params.id);
        res.status(200).json({
            success: true,
            message: "Event deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};