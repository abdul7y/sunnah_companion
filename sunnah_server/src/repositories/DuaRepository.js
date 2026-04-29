export class DuaRepository {
  /**
   * @param {import("pg").Pool} pool
   */
  constructor(pool) {
    this.pool = pool;
  }

  /**
   * Fetch dua by context id.
   * @param {string} contextId
   * @returns {Promise<{ arabicText: string, translation: string } | null>}
   */
  async getByContextId(contextId) {
    const { rows } = await this.pool.query(
      `
      SELECT arabic_text, translation
      FROM duas
      WHERE context_id = $1
      LIMIT 1
      `,
      [contextId]
    );

    if (rows.length === 0) return null;

    const row = rows[0];
    return {
      arabicText: row.arabic_text,
      translation: row.translation
    };
  }
}
