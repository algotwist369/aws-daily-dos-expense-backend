const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db.js");
const authRoutes = require("./routes/authRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const regionRoutes = require("./routes/regionRoutes");

const cors = require("cors");


dotenv.config();
connectDB();

const app = express();
app.use(express.json());
// app.use(cors({
//   origin: ['https://dosadsexpence.in','https://daily.dosadsexpence.in/', 'http://localhost:3000', 'http://localhost:5173', '*'],
//   methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
//   allowedHeaders: ["Content-Type", "Authorization"],
//   credentials: true
// }));

const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:5173",
  "https://daily.dosadsexpence.in",
  "http://daily.dosadsexpence.in"
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Server is running",
    timestamp: new Date().toISOString(),
    routes: {
      auth: "/api/auth",
      region: "/api/region",
      expense: "/api/expense"
    }
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/region", regionRoutes);
app.use("/api/expense", expenseRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
