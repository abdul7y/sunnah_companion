/**
 * Sunnah Service Layer
 *
 * Contains business logic for retrieving and formatting Sunnah guidance.
 * Resolvers are thin; this service owns validation + orchestration + formatting.
 */

import { getPostgresPool } from "../db/postgresPool.js";
import { ContextRepository } from "../repositories/ContextRepository.js";
import { ActionRepository } from "../repositories/ActionRepository.js";
import { DuaRepository } from "../repositories/DuaRepository.js";
import { validateContext, NotFoundError } from "../utils/errors.js";

export class SunnahService {
  _getRepos() {
    const pool = getPostgresPool();
    return {
      contextRepository: new ContextRepository(pool),
      actionRepository: new ActionRepository(pool),
      duaRepository: new DuaRepository(pool)
    };
  }

  /**
   * Retrieve Sunnah guidance for a given context.
   *
   * @param {string} context
   * @returns {Promise<{
   *   id: string,
   *   contextName: string,
   *   actions: Array<{ id: string, title: string, description: string }>,
   *   dua: { arabicText: string, translation: string }
   * }>}
   */
  async getSunnahGuidance(context) {
    const { contextRepository, actionRepository, duaRepository } = this._getRepos();

    // Validate input against DB-backed available contexts
    const availableContexts = await contextRepository.getAvailableContextKeys();
    const normalizedContext = validateContext(context, availableContexts);

    // Fetch context row
    const contextRow = await contextRepository.getByContextKey(normalizedContext);
    if (!contextRow) {
      throw new NotFoundError(`Sunnah guidance for context '${context}' not found`, {
        context
      });
    }

    // Fetch actions + dua
    const actions = await actionRepository.getByContextId(contextRow.id);
    const dua = await duaRepository.getByContextId(contextRow.id);

    if (!dua) {
      throw new NotFoundError(`Dua for context '${context}' not found`, { context });
    }

    return this._formatGuidance({
      id: contextRow.id,
      contextName: contextRow.contextName,
      actions,
      dua
    });
  }

  /**
   * Format guidance data to match GraphQL schema response.
   *
   * @private
   * @param {Object} guidance
   * @returns {Object}
   */
  _formatGuidance(guidance) {
    return {
      id: guidance.id,
      contextName: guidance.contextName,
      actions: guidance.actions.map((action) => ({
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
   * Get list of all available context keys.
   * @returns {Promise<string[]>}
   */
  async getAvailableContexts() {
    const { contextRepository } = this._getRepos();
    return contextRepository.getAvailableContextKeys();
  }
}

export const sunnahService = new SunnahService();
