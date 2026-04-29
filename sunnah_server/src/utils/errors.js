import { GraphQLError } from "graphql";
import { logger } from "./logger.js";

/**
 * Custom error classes for better error handling
 */

export class ValidationError extends GraphQLError {
  constructor(message, context = null) {
    super(message, {
      extensions: {
        code: "VALIDATION_ERROR",
        context: context
      }
    });
    this.name = "ValidationError";
  }
}

export class NotFoundError extends GraphQLError {
  constructor(message, context = null) {
    super(message, {
      extensions: {
        code: "NOT_FOUND",
        context: context
      }
    });
    this.name = "NotFoundError";
  }
}

export class InternalServerError extends GraphQLError {
  constructor(message, context = null) {
    const extensions = {
      code: "INTERNAL_SERVER_ERROR"
    };

    if (context !== null) {
      extensions.context = context;
    }

    super(message, { extensions });
    this.name = "InternalServerError";
  }
}

/**
 * Validates if a context string is valid
 * @param {string} context - The context to validate
 * @param {Array<string>} validContexts - List of valid contexts
 * @throws {ValidationError} - If context is invalid
 */
export function validateContext(context, validContexts) {
  if (!context || typeof context !== "string") {
    throw new ValidationError("Context must be a non-empty string", {
      provided: context
    });
  }

  const normalizedContext = context.toLowerCase().trim();

  if (!validContexts.includes(normalizedContext)) {
    throw new ValidationError(
      `Invalid context: '${context}'. Supported contexts are: ${validContexts.join(", ")}`,
      { provided: context, valid: validContexts }
    );
  }

  return normalizedContext;
}

/**
 * Generic error handler for resolvers
 * @param {Function} resolver - The resolver function to wrap
 * @returns {Function} - Wrapped resolver with error handling
 */
export function withErrorHandling(resolver) {
  return async (...args) => {
    try {
      return await resolver(...args);
    } catch (error) {
      if (error instanceof GraphQLError) {
        throw error;
      }

      // args: (parent, args, context)
      const apolloContext = args[2] || {};
      const requestId = apolloContext?.requestId || null;

      // Log internal errors but do not expose sensitive details to client
      logger.error(
        { err: error, requestId },
        "Resolver caught unexpected error"
      );

      throw new InternalServerError("An unexpected error occurred", {
        requestId
      });
    }
  };
}
