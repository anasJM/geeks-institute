require("dotenv").config();
const express = require("express");
const gameRouter = require("./routes/Games.js");
const mongoose = require("mongoose");

// data base connection
// -------------------------------------------
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};
// -------------------------------------------
connectDB();

const app = express();

// Middelwares
app.use(express.json());

// Routes
app.use("/games", gameRouter);

// Server listening
app.listen(3000, () => console.log("The server is listening on the port 3000"));
