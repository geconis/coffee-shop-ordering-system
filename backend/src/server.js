const cors = require("cors");
const express = require("express");
const logger = require("./utils/logger");
const errorHandler = require("./middleware/errorHandler");
const categoryRoutes = require("./routes/categoryRoutes");
const productRoutes = require("./routes/productRoutes");
const menuItemRoutes = require("./routes/menuItemRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

app.use((req, res, next) => {
  logger.info("Request received", {
    method: req.method,
    url: req.originalUrl,
  });

  const start = Date.now();

  res.on("finish", () => {
    logger.info("HTTP request completed", {
      method: req.method,
      url: req.originalUrl,
      ip: req.ip,
      statusCode: res.statusCode,
      responseTime: `${Date.now() - start}ms`,
    });
  });

  next();
});

app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/menu-items", menuItemRoutes);
app.use("/api/orders", orderRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Coffee Shop API is running",
  });
});

app.use(errorHandler);

app.listen(PORT, "0.0.0.0", () => {
  logger.info("Server started", {
    port: PORT,
  });
});