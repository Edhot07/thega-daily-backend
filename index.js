const express = require("express");
const dotenv = require("dotenv").config();
const { mongoose } = require("mongoose");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const dns =
  process.env.NODE_ENV !== "production"
    ? require("dns").setServers(["8.8.8.8"])
    : "";

const app = express();
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log("Database not connected to MongoDB", err));

//Middleware
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: false }));

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  }),
);

// const port = process.env.PORT || 3000;
const port = 3000;

app.use("/", require("./routes/authRoutes"));

app.listen(port, () => {
  console.log(`Server is running on localhost:${port}`);
});
