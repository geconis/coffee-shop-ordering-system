const logger = require("../utils/logger");

const errorHandler = (error, req, res, next) => {
  logger.error("Request processing error", {
    method: req.method,
    url: req.originalUrl,
    message: error.message,
    stack: error.stack,
  });

  if (res.headersSent) {
    return next(error);
  }

  res.status(500).json({
    error: "Internal server error",
  });
};

module.exports = errorHandler;