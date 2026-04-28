/**
 * Main Server File
 * 
 * Sets up Apollo Server with GraphQL
 * Initializes the application and starts listening on the configured port
 */

import { ApolloServer } from "apollo-server";
import { typeDefs } from "./schema/typeDefs.js";
import { resolvers } from "./resolvers/index.js";

const PORT = process.env.PORT || 4000;
const NODE_ENV = process.env.NODE_ENV || "development";

/**
 * Initialize Apollo Server
 */
const server = new ApolloServer({
  typeDefs,
  resolvers,
  formatError: (error) => {
    // Log the error in development
    if (NODE_ENV === "development") {
      console.error("GraphQL Error:", error);
    }

    // Return formatted error response
    return {
      message: error.message,
      code: error.extensions?.code || "INTERNAL_SERVER_ERROR",
      context: error.extensions?.context || null
    };
  }
});

/**
 * Start the server
 */
async function startServer() {
  try {
    // Start Apollo Server
    await server.listen({ port: PORT });

    console.log(`\n🚀 Sunnah Companion Backend Server Started`);
    console.log(`📍 Server running on http://localhost:${PORT}`);
    console.log(`🔗 GraphQL endpoint: http://localhost:${PORT}/graphql`);
    console.log(`\n💡 Environment: ${NODE_ENV}`);
    console.log(`\n✨ Ready to receive queries!\n`);
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
}

// Start the server
startServer();
