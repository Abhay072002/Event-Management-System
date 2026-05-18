import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import api from "../axios/instance";

const EditEvent = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            title: "",
            description: "",
            date: "",
            location: "",
            
        },
        validationSchema: Yup.object({
            title: Yup.string().required("Title is required"),
            description: Yup.string().required("Description is required"),
            date: Yup.string().required("Date is required"),
            location: Yup.string().required("Location is required"),
        }),
        onSubmit: async (values, { setErrors }) => {
            try {
                await api.put(`/events/${id}`, values);
                navigate("/");
            } catch (error) {
                setErrors({ submit: error.response?.data?.message || "Failed to update event" });
            }
        },
    });

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const res = await api.get(`/events/${id}`);
                const event = res.data.event;
                formik.setValues({
                    title: event.title,
                    description: event.description,
                    date: event.date?.split("T")[0],
                    location: event.location,
                    category: event.category || "",
                });
            } catch (error) {
                console.log(error);
            }
        };
        fetchEvent();
    }, [id]);

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="bg-white p-5 rounded-4 shadow-sm">
                        <h3 className="fw-bold mb-4">Edit Event</h3>
                        {formik.errors.submit && (
                            <div className="alert alert-danger">{formik.errors.submit}</div>
                        )}
                        <form onSubmit={formik.handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label">Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    className={`form-control ${formik.touched.title && formik.errors.title ? "is-invalid" : ""}`}
                                    value={formik.values.title}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                />
                                {formik.touched.title && formik.errors.title && (
                                    <div className="invalid-feedback">{formik.errors.title}</div>
                                )}
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Description</label>
                                <textarea
                                    name="description"
                                    className={`form-control ${formik.touched.description && formik.errors.description ? "is-invalid" : ""}`}
                                    rows={3}
                                    value={formik.values.description}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                />
                                {formik.touched.description && formik.errors.description && (
                                    <div className="invalid-feedback">{formik.errors.description}</div>
                                )}
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Date</label>
                                <input
                                    type="date"
                                    name="date"
                                    className={`form-control ${formik.touched.date && formik.errors.date ? "is-invalid" : ""}`}
                                    value={formik.values.date}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                />
                                {formik.touched.date && formik.errors.date && (
                                    <div className="invalid-feedback">{formik.errors.date}</div>
                                )}
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Location</label>
                                <input
                                    type="text"
                                    name="location"
                                    className={`form-control ${formik.touched.location && formik.errors.location ? "is-invalid" : ""}`}
                                    value={formik.values.location}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                />
                                {formik.touched.location && formik.errors.location && (
                                    <div className="invalid-feedback">{formik.errors.location}</div>
                                )}
                            </div>
                           
                            <button type="submit" className="btn btn-primary w-100">
                                Update Event
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditEvent;