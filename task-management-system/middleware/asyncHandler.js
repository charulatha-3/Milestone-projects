// Keeps controller code clean by forwarding rejected promises to errorMiddleware.
const asyncHandler = (controller) => (req, res, next) =>
  Promise.resolve(controller(req, res, next)).catch(next);

module.exports = asyncHandler;
