export class ActionRepository {
  /**
   * @param {import("pg").Pool} pool
   */
  constructor(pool) {
    this.pool = pool;
  }

  /**
   * Fetch actions for a given context id.
   * @param {string} contextId
   * @returns {Promise<Array<{ id: string, title: string, description: string }>>}
   */
  async getByContextId(contextId) {
    const { rows } = await this.pool.query(
      `
      SELECT id, title, description
      FROM actions
      WHERE context_id = $1
      ORDER BY title ASC
      `,
      [contextId]
    );

    return rows.map((r) => ({
      id: r.id,
      title: r.title,
      description: r.description
    }));
  }
}
