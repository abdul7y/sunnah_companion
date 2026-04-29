/**
 * Main Server File
 *
 * Sets up Express + Apollo Server with GraphQL
 * Adds REST health check endpoint
 * Initializes the application and starts listening on the configured port
 */

import express from "express";
import http from "http";
import { ApolloServer } from "apollo-server-express";

import { typeDefs } from "./schema/typeDefs.js";
import { resolvers } from "./resolvers/index.js";
import { env } from "./config/env.js";
import { logger, pinoRequestLogger } from "./utils/logger.js";

async function startServer() {
  const app = express();

  // Structured request logging (+ request id)
  app.use(pinoRequestLogger());

  // Basic health check endpoint
  app.get("/health", (req, res) => {
    const payload = {
      status: "ok",
      uptime: process.uptime(),
      timestamp: new Date().toISOString()
    };

    res.status(200).json(payload);
  });

  // Apollo Server (mounted on /graphql)
  const apolloServer = new ApolloServer({
    typeDefs,
    resolvers,
    context: ({ req }) => ({
      requestId: req?.id || null
    }),
    formatError: (error) => {
      const code = error.extensions?.code || "INTERNAL_SERVER_ERROR";
      const context = error.extensions?.context || null;

      // Log internal errors without leaking sensitive details to client
      if (code === "INTERNAL_SERVER_ERROR") {
        logger.error(
          {
            err: error,
            requestId: error?.extensions?.requestId || null
          },
          "GraphQL internal error"
        );
      }

      // Preserve existing GraphQL response structure
      return {
        message: error.message,
        code,
        context
      };
    }
  });

  await apolloServer.start();
  apolloServer.applyMiddleware({ app, path: "/graphql" });

  const httpServer = http.createServer(app);
  httpServer.listen(env.PORT, () => {
    logger.info(
      {
        port: env.PORT,
        nodeEnv: env.NODE_ENV
      },
      "Sunnah Companion Backend server started"
    );

    logger.info(
      {
        url: `http://localhost:${env.PORT}/graphql`
      },
      "GraphQL endpoint ready"
    );
  });

  // Graceful shutdown
  const shutdown = () => {
    logger.info("Shutting down server...");
    httpServer.close(() => {
      logger.info("Server closed");
      process.exit(0);
    });
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

startServer().catch((error) => {
  logger.error({ err: error }, "Failed to start server");
  process.exit(1);
});
