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

// DB connection + server start
mongoose.connect("mongodb://127.0.0.1:27017/quizdb")
  .then(() => {
    console.log("Database connected");
    app.listen(8080, () => console.log("API running on port 8080"));
  })
  .catch(err => console.error("DB connection error:", err));
