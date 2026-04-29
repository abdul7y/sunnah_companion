-- Contexts: store the lookup key (context_key), display name (context_name), and the legacy response id.
CREATE TABLE IF NOT EXISTS contexts (
  id TEXT PRIMARY KEY,
  context_key TEXT NOT NULL UNIQUE,
  context_name TEXT NOT NULL
);

-- Actions belong to a context.
CREATE TABLE IF NOT EXISTS actions (
  id TEXT PRIMARY KEY,
  context_id TEXT NOT NULL REFERENCES contexts(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL
);

-- Dua is 1:1 with a context.
CREATE TABLE IF NOT EXISTS duas (
  context_id TEXT PRIMARY KEY REFERENCES contexts(id) ON DELETE CASCADE,
  arabic_text TEXT NOT NULL,
  translation TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_actions_context_id ON actions(context_id);
