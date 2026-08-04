require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const houseRoutes = require("./routes/houseRoutes");   // 👈 ADD THIS

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/houses", houseRoutes);   // 👈 ADD THIS

app.get("/", (req, res) => {
  res.send("House Rent Backend is Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});