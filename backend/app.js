const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use("/api/v1/auth", require("./routes/authRoutes"));
app.use("/api/v1/events", require("./routes/eventRoutes"));
app.use("/api/v1/admin", require("./routes/adminRoutes"));

module.exports = app;