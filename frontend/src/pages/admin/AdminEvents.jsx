import { useEffect, useState } from "react";
import api from "../../axios/instance";

const AdminEvents = () => {
    const [events, setEvents] = useState([]);

    const fetchEvents = async () => {
        try {
            const res = await api.get("/admin/events");
            setEvents(res.data.events);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    const handleDelete = async (eventId) => {
        try {
            await api.delete(`/admin/events/${eventId}`);
            fetchEvents();
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="container py-4">
            <h4 className="fw-bold mb-4">Manage Events</h4>
            <div className="bg-white border rounded p-3">
                <table className="table table-bordered table-hover">
                    <thead className="table-light">
                        <tr>
                            <th>Title</th>
                            <th>Location</th>
                            <th>Date</th>
                            <th>Created By</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {events.map((event) => (
                            <tr key={event._id}>
                                <td>{event.title}</td>
                                <td>{event.location}</td>
                                <td>{new Date(event.date).toLocaleDateString()}</td>
                                <td>{event.createdBy?.name}</td>
                                <td>
                                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(event._id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminEvents;