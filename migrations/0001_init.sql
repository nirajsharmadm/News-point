CREATE TABLE IF NOT EXISTS stories (
 id TEXT PRIMARY KEY, title TEXT NOT NULL, slug TEXT UNIQUE NOT NULL,
 summary TEXT NOT NULL, body TEXT NOT NULL, category TEXT NOT NULL,
 author TEXT NOT NULL, image_key TEXT, image_credit TEXT, youtube_id TEXT,
 status TEXT NOT NULL CHECK(status IN ('draft','review','published')),
 featured INTEGER NOT NULL DEFAULT 0, breaking INTEGER NOT NULL DEFAULT 0,
 created_at TEXT NOT NULL, updated_at TEXT NOT NULL, published_at TEXT
);
CREATE INDEX IF NOT EXISTS stories_public ON stories(status,published_at DESC);
CREATE INDEX IF NOT EXISTS stories_category ON stories(category,status,published_at DESC);
