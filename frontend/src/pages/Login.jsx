import { useNavigate, Link } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useAuth } from "../context/AuthContext";
import api from "../axios/instance";

const Login = () => {
    const navigate = useNavigate();
    const { setUser } = useAuth();

    const formik = useFormik({
        initialValues: {
            email: "",
            password: "",
        },
        validationSchema: Yup.object({
            email: Yup.string().email("Invalid email").required("Email is required"),
            password: Yup.string().min(6, "Min 6 characters").required("Password is required"),
        }),
        onSubmit: async (values, { setErrors }) => {
            try {
                const res = await api.post("/auth/login", values);
                localStorage.setItem("user", JSON.stringify(res.data.user));
                setUser(res.data.user);
                if (res.data.user.role === "admin") {
                    navigate("/admin");
                } else {
                    navigate("/");
                }
            } catch (error) {
                setErrors({ submit: error.response?.data?.message || "Login failed" });
            }
        },
    });

    return (
        <div className="d-flex justify-content-center align-items-center vh-100"
            style={{ backgroundColor: "rgb(240, 244, 248)" }}>
            <div className="bg-white p-5 rounded-4 shadow"
                style={{ width: "100%", maxWidth: "450px" }}>
                <div className="text-center mb-4">
                    <h3 className="fw-bold">Welcome Back</h3>
                    <p className="text-muted">Sign in to your account</p>
                </div>
                {formik.errors.submit && (
                    <div className="alert alert-danger">{formik.errors.submit}</div>
                )}
                <form onSubmit={formik.handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            name="email"
                            className={`form-control ${formik.touched.email && formik.errors.email ? "is-invalid" : ""}`}
                            placeholder="Enter your email"
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.email && formik.errors.email && (
                            <div className="invalid-feedback">{formik.errors.email}</div>
                        )}
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            name="password"
                            className={`form-control ${formik.touched.password && formik.errors.password ? "is-invalid" : ""}`}
                            placeholder="Enter your password"
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.password && formik.errors.password && (
                            <div className="invalid-feedback">{formik.errors.password}</div>
                        )}
                    </div>
                    <button type="submit" className="btn btn-primary w-100">
                        Login
                    </button>
                    <p className="text-center mt-3 text-muted">
                        Don't have an account? <Link to="/register">Register</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;