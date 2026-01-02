const notFoundMiddleware = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: "Endpoint not found",
  });
};

export default notFoundMiddleware;
