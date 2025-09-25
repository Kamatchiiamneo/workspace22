// index.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const quizRoutes = require("./routes/quizRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(cors({ origin: "*" }));

// Routes
app.use("/api/quizzes", quizRoutes);

// Database connection + start server
const PORT = process.env.PORT || 8080;
const MONGO_URI = "mongodb://127.0.0.1:27017/demoname";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Database connected");
    app.listen(PORT, () => {
      console.log('API running on http://localhost:${PORT}');
    });
  })
  .catch((error) => console.error("DB connection failed:", error));
