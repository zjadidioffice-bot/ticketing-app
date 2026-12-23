const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { connectDB } = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
//ROUTES
app.use("/api/auth", authRoutes);

//TEST API
app.get("/", (req, res) => {
  res.json({
    message: "ticketing system api is running",
  });
});

//start server
const PORT = process.env.PORT || 3000;
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("server start up failed", error);
    process.exit(1);
  }
};

startServer();
