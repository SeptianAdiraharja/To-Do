// Import library
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware untuk parsing JSON
app.use(express.json());
app.use(cors());

// Import routes
const authRoutes = require("./routes/auth");
const todoRoutes = require("./routes/todos");

// Gunakan routes
app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);

// Koneksi ke MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

// Jalankan server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
