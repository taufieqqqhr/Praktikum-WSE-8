import dotenv from "dotenv";

dotenv.config();

const env = {
  appName: process.env.APP_NAME || "SecureArticlesAPI",
  appEnv: process.env.APP_ENV || "development",
  port: process.env.PORT || 3000,

  dbUri: process.env.DB_URI,

  logLevel: process.env.LOG_LEVEL || "info",
};

// validasi sederhana env wajib
if (!env.dbUri) {
  throw new Error("DB_URI is not defined in environment variables");
}

export default env;
