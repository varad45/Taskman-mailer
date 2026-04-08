const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const connectDB = require("./config/db");
const couponRoutes = require("./routes/couponRoutes");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
connectDB();

app.use("/api", couponRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
