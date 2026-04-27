require('dotenv').config();

const cors = require("cors");
const mongoose = require("mongoose");
const express = require("express");
const userRoutes = require("./routes/UserRoutes");

const app = express();

app.use(cors());
app.use(express.json());

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/netflix";
const PORT = process.env.PORT || 5000;

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("DB Connected"))
  .catch((err) => console.error(err.message));

app.use("/api/user", userRoutes);

app.listen(PORT, () => console.log(`server started on port ${PORT}`));