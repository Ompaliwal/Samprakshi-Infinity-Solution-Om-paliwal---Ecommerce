const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");

const productRoutes = require("./routes/productRoutes");
const authRoutes = require("./routes/authRoutes");

const errorHandler = require("./middleware/errorMiddleware");

dotenv.config();

// Connect Database
connectDB();

const app = express();

// ======================
// MIDDLEWARES
// ======================

app.use(cors());

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

// ======================
// HEALTH CHECK
// ======================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "E-Commerce API Running Successfully",
  });
});

// ======================
// ROUTES
// ======================

app.use("/api/auth", authRoutes);

app.use("/api/products", productRoutes);

// ======================
// ERROR HANDLER
// ======================

app.use(errorHandler);

// ======================
// SERVER
// ======================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `🚀 Server Running On Port ${PORT}`
  );
});