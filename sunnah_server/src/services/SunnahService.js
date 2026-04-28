/**
 * Sunnah Service Layer
 * 
 * This service layer contains all business logic for retrieving and processing
 * Sunnah guidance. It acts as a bridge between the resolvers and the data sources.
 * This keeps resolvers thin and makes the code testable and maintainable.
 */

import { getSunnahByContext, getAvailableContexts } from "../datasources/sunnahDataSource.js";
import { validateContext, NotFoundError } from "../utils/errors.js";

export class SunnahService {
  /**
   * Retrieve Sunnah guidance for a given context
   * 
   * @param {string} context - The context string (e.g., 'eating', 'sleeping')
   * @returns {Object} - Sunnah guidance with context name, actions, and dua
   * @throws {ValidationError} - If context is invalid
   * @throws {NotFoundError} - If guidance is not found
   */
  getSunnahGuidance(context) {
    // Validate the context against available contexts
    const availableContexts = getAvailableContexts();
    const normalizedContext = validateContext(context, availableContexts);

    // Fetch the guidance from data source
    const guidance = getSunnahByContext(normalizedContext);

    if (!guidance) {
      throw new NotFoundError(
        `Sunnah guidance for context '${context}' not found`,
        { context }
      );
    }

    // Return the guidance in the expected format
    return this._formatGuidance(guidance);
  }

  /**
   * Format guidance data to match the GraphQL schema
   * 
   * @private
   * @param {Object} guidance - Raw guidance object from data source
   * @returns {Object} - Formatted guidance object
   */
  _formatGuidance(guidance) {
    return {
      id: guidance.id,
      contextName: guidance.contextName,
      actions: guidance.actions.map(action => ({
        id: action.id,
        title: action.title,
        description: action.description
      })),
      dua: {
        arabicText: guidance.dua.arabicText,
        translation: guidance.dua.translation
      }
    };
  }

  /**
   * Get list of all available contexts
   * 
   * @returns {Array<string>} - List of available context names
   */
  getAvailableContexts() {
    return getAvailableContexts();
  }
}

// Export a singleton instance
export const sunnahService = new SunnahService();
