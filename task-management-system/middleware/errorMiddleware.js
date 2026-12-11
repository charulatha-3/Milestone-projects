const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
};

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || res.statusCode;
  if (!statusCode || statusCode < 400) statusCode = 500;

  // Mongoose schema validation errors
  if (err.name === "ValidationError") {
    statusCode = 400;
    const errors = Object.values(err.errors).map((item) => item.message);
    return res.status(statusCode).json({
      success: false,
      message: "Validation failed.",
      errors
    });
  }

  // Invalid MongoDB ObjectId cast
  if (err.name === "CastError") {
    statusCode = 400;
    return res.status(statusCode).json({
      success: false,
      message: "Invalid task ID format."
    });
  }

  // Duplicate key error (kept for future schema extensions)
  if (err.code === 11000) {
    statusCode = 400;
    return res.status(statusCode).json({
      success: false,
      message: "A record with this value already exists."
    });
  }

  console.error(err);
  res.status(statusCode).json({
    success: false,
    message: statusCode === 500 ? "Internal server error." : err.message
  });
};

module.exports = { notFound, errorHandler };
