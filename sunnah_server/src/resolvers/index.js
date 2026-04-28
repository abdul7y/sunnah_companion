/**
 * GraphQL Resolvers
 * 
 * Resolvers handle the GraphQL query logic. They are kept thin
 * and delegate all business logic to the service layer.
 */

import { sunnahService } from "../services/SunnahService.js";
import { withErrorHandling } from "../utils/errors.js";

export const resolvers = {
  Query: {
    /**
     * Get Sunnah guidance by context
     * 
     * This resolver:
     * 1. Takes a context parameter from the GraphQL query
     * 2. Delegates to the service layer for business logic
     * 3. Returns the formatted Sunnah guidance
     * 4. Errors are automatically caught and converted to GraphQL errors
     * 
     * @param {Object} parent - Parent object (unused)
     * @param {Object} args - Query arguments
     * @param {string} args.context - The context string
     * @param {Object} context - Apollo context (unused)
     * @returns {Object} - Sunnah guidance object
     */
    getSunnahGuidance: withErrorHandling(
      async (parent, args, context) => {
        const { context: contextParam } = args;
        return sunnahService.getSunnahGuidance(contextParam);
      }
    )
  }
};
