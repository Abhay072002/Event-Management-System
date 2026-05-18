import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";
import api from "../../axios/instance";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalEvents: 0,
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get("/admin/dashboard");
                setStats(res.data);
            } catch (error) {
                console.log(error);
            }
        };
        fetchStats();
    }, []);

    const chartData = {
        labels: ["Total Users", "Total Events"],
        datasets: [
            {
                label: "Overview",
                data: [stats.totalUsers, stats.totalEvents],
                backgroundColor: ["#0d6efd", "#198754"],
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: { display: false },
        },
    };

    return (
        <div className="container py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="fw-bold mb-0">Admin Dashboard</h4>
                <div className="d-flex gap-2">
                    <Link to="/admin/users" className="btn btn-primary btn-sm">Manage Users</Link>
                    <Link to="/admin/events" className="btn btn-outline-primary btn-sm">Manage Events</Link>
                </div>
            </div>

            <div className="row g-3 mb-4">
                <div className="col-md-6">
                    <div className="border rounded p-3 bg-white text-center">
                        <h3 className="fw-bold">{stats.totalUsers}</h3>
                        <p className="text-muted mb-0">Total Users</p>
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="border rounded p-3 bg-white text-center">
                        <h3 className="fw-bold">{stats.totalEvents}</h3>
                        <p className="text-muted mb-0">Total Events</p>
                    </div>
                </div>
            </div>

            <div className="bg-white border rounded p-4">
                <h6 className="fw-bold mb-3">Overview</h6>
                <Bar data={chartData} options={chartOptions} />
            </div>
        </div>
    );
};

export default AdminDashboard;