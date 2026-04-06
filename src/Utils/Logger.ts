import { createLogger } from "winston";
import winston from "winston";
import path from "path";

if (!process.env.LOG_PATH) throw new Error("Log path is not defined");
const Logger: winston.Logger = createLogger({
  transports: [
    new winston.transports.File({
      level: "info",
      filename: path.join(
        process.env.LOG_PATH || "./log/",
        "apilog-server.log"
      ),
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
      ),
    }),
    new winston.transports.File({
      level: "error",
      filename: path.join(process.env.LOG_PATH || "./log/", "apilog-error.log"),
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
      ),
    }),
  ],
});

export default Logger;
