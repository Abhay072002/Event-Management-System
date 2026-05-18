import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Home = () => {
    const { user } = useAuth();

    return (
        <div className="container py-5">
            <div className="text-center py-5">
                <h1 className="fw-bold mb-3">Welcome to EventManager</h1>
                <div className="d-flex justify-content-center gap-3">
                    {user ? (
                        <Link to="/events" className="btn btn-primary px-4">Go to Events</Link>
                    ) : (
                        <>
                            <Link to="/register" className="btn btn-primary px-4">Register</Link>
                            <Link to="/login" className="btn btn-outline-primary px-4">Login</Link>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Home;