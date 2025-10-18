const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const app = express();
const productRoutes = require("./src/routes/productRoutes");
const userRoutes = require("./src/routes/userRoutes");
const connectDB = require("./src/config/db");
const errorHandler = require("./src/middleware/errorHandler");

const port = 4000;
connectDB();

// Middleware
app.use(cors({origin: ['http://localhost:5173', 'http://localhost:5175', 'https://entri-sample.vercel.app/'], credentials: true}));
app.use(express.json());
app.use(cookieParser());

app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);



app.use(errorHandler);

// Start server
app.listen(port, () => {
  console.log("Server running on http://localhost:4000");
});
