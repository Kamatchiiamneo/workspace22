const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const quizRouter = require("./routes/quizRoutes"); // Router for Quiz API

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS configuration
// app.use(cors({
//   origin: "*",
//   methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
//   allowedHeaders: "Content-Type,Authorization",
// }));
app.use(cors({
  origin: 'https://8081-bfcecebcc331268403facfadone.premiumproject.examly.io',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true // if you need cookies/auth
}));
//app.use(cors());
// MongoDB Atlas connection
const mongoURI = "mongodb+srv://kamatchiu_db_user:Pass@123@cluster0.d7j3bxb.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log("MongoDB Atlas connected successfully");
  app.listen(8080, () => console.log("Server running on PORT 8080"));
})
.catch(err => console.error("DB connection error:", err));

// Routes
app.use("/api/quizzes", quizRouter);

// Root endpoint
app.get("/", (req, res) => {
  res.send("Quiz API is running!");
});
