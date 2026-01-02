import express from "express";
import cors from "cors";
import helmet from "helmet";
import pinoHttp from "pino-http";
import YAML from "yamljs";
import swaggerUi from "swagger-ui-express";

import env from "./config/env.js";
import logger from "./utils/logger.js";

import correlationIdMiddleware from "./middlewares/correlationId.middleware.js";
import notFoundMiddleware from "./middlewares/notFound.middleware.js";
import errorMiddleware from "./middlewares/error.middleware.js";

import systemRoutes from "./routes/system.routes.js";
import articlesRoutes from "./routes/articles.routes.js";

const app = express();

// basic middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());

// observability
app.use(correlationIdMiddleware);
app.use(
  pinoHttp({
    logger,
    customProps: (req) => ({
      correlationId: req.correlationId,
    }),
  })
);

// routes
app.use(systemRoutes);
app.use("/api/articles", articlesRoutes);

// swagger docs
const openapiSpec = YAML.load("./src/docs/openapi.yaml");
app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapiSpec));

// not found & error handler
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
