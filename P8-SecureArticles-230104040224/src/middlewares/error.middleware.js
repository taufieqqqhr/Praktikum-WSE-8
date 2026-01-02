import logger from "../utils/logger.js";

const errorMiddleware = (err, req, res, next) => {
  logger.error(
    {
      err,
      correlationId: req.correlationId,
      path: req.originalUrl,
      method: req.method,
    },
    "Unhandled error"
  );

  const statusCode = err.statusCode || 500;
  const message =
    process.env.APP_ENV === "production"
      ? "Internal server error"
      : err.message || "Internal server error";

  res.status(statusCode).json({
    success: false,
    message,
    correlationId: req.correlationId,
  });
};

export default errorMiddleware;
