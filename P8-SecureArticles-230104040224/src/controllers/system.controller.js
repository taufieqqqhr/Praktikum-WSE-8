import { successResponse } from "../utils/response.js";

const healthCheck = (req, res) => {
  return successResponse(
    res,
    {
      status: "UP",
      timestamp: new Date().toISOString(),
    },
    "Service is healthy"
  );
};

export { healthCheck };
