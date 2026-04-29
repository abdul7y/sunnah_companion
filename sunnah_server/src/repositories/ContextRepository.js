export class ContextRepository {
  /**
   * @param {import("pg").Pool} pool
   */
  constructor(pool) {
    this.pool = pool;
  }

  /**
   * Returns all available context keys (e.g. eating, sleeping).
   * @returns {Promise<string[]>}
   */
  async getAvailableContextKeys() {
    const { rows } = await this.pool.query(
      "SELECT context_key FROM contexts ORDER BY context_key ASC"
    );
    return rows.map((r) => r.context_key);
  }

  /**
   * Fetch a context row by its context_key (normalized key).
   * @param {string} contextKey
   * @returns {Promise<{ id: string, contextKey: string, contextName: string } | null>}
   */
  async getByContextKey(contextKey) {
    const { rows } = await this.pool.query(
      "SELECT id, context_key, context_name FROM contexts WHERE context_key = $1 LIMIT 1",
      [contextKey]
    );

    if (rows.length === 0) return null;

    const row = rows[0];
    return {
      id: row.id,
      contextKey: row.context_key,
      contextName: row.context_name
    };
  }
}
