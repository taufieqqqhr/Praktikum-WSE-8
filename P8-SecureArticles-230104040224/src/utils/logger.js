import pino from "pino";
import env from "../config/env.js";

const logger = pino({
  level: env.logLevel,
  base: {
    app: env.appName,
    env: env.appEnv,
  },
  timestamp: pino.stdTimeFunctions.isoTime,
});

export default logger;
