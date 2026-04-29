import pino from "pino";
import pinoHttp from "pino-http";
import { randomUUID } from "crypto";

export const logger = pino({
  level: process.env.LOG_LEVEL || "info",
  redact: {
    paths: [
      "req.headers.authorization",
      "req.headers.cookie",
      "req.body.password",
      "req.body.token"
    ],
    remove: true
  },
  base: undefined
});

export function pinoRequestLogger() {
  return pinoHttp({
    logger,
    genReqId: (req) => {
      const header = req.headers["x-request-id"];
      if (typeof header === "string" && header.trim()) return header.trim();
      return randomUUID();
    },
    customLogLevel: function (_req, res, err) {
      if (err || res.statusCode >= 500) return "error";
      if (res.statusCode >= 400) return "warn";
      return "info";
    },
    autoLogging: {
      ignore: function (_req, res) {
        // Keep logs readable; GraphQL is already logged per request.
        // (If you want full logs, remove this.)
        return res.statusCode === 304;
      }
    }
  });
}

export function withErrorLogging(fn) {
  return async function wrapped(req, res, next) {
    try {
      return await fn(req, res, next);
    } catch (err) {
      const requestId = res?.locals?.requestId || req?.id;
      logger.error(
        { err, requestId, method: req?.method, url: req?.originalUrl },
        "Unhandled error"
      );
      throw err;
    }
  };
}
