const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  let status = 500;
  let message = "Internal server error";

  if (err.name === "ValidationError") {
    status = 400;
    message = Object.values(err.errors)
      .map((error) => error.message)
      .join(", ");
  }

  else if (err.name === "CastError") {
    status = 400;
    message = "Invalid resource ID";
  }

  else if (err.code === 11000) {
    status = 409;
    message = "Record already exists";
  }

  else if (err.type === "entity.parse.failed") {
    status = 400;
    message = "Invalid JSON request";
  }

  else if (err.status === 413) {
    status = 413;
    message = "Request is too large";
  }

  res.status(status).json({
    success: false,
    message
  });
};

export default errorHandler;