const mongoose = require("mongoose");

const databaseConnection = () => {
  mongoose
    .connect(process.env.DB_URI)
    .then(() => console.log("Database connected successfully"))
    .catch((err) => console.log("Database connection error:", err));
};

module.exports = databaseConnection;