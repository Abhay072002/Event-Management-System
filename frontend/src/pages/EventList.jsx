import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../axios/instance";

const EventList = () => {
    const { user } = useAuth();
    const [events, setEvents] = useState([]);

    const fetchEvents = async () => {
        try {
            const res = await api.get("/events");
            setEvents(res.data.events);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    const handleDelete = async (id) => {
        try {
            await api.delete(`/events/${id}`);
            fetchEvents();
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="container py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="fw-bold mb-0">All Events</h4>
                <Link to="/create-event" className="btn btn-primary btn-sm">+ Create Event</Link>
            </div>

            {events.length === 0 ? (
                <p className="text-muted">No events found. Create your first event!</p>
            ) : (
                <table className="table table-bordered table-hover bg-white">
                    <thead className="table-light">
                        <tr>
                            <th>Title</th>
                            <th>Description</th>
                            <th>Date</th>
                            <th>Location</th>
                            <th>Created By</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {events.map((event) => (
                            <tr key={event._id}>
                                <td>{event.title}</td>
                                <td>{event.description}</td>
                                <td>{new Date(event.date).toLocaleDateString()}</td>
                                <td>{event.location}</td>
                                <td>{event.createdBy?.name}</td>
                                <td>
                                    {event.createdBy?._id === user?._id && (
                                        <div className="d-flex gap-2">
                                            <Link to={`/edit-event/${event._id}`} className="btn btn-sm btn-outline-primary">Edit</Link>
                                            <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(event._id)}>Delete</button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default EventList;