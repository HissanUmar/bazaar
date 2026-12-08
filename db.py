"""SQLite as a document store: each market/shop is one JSON doc; items are indexed for search (FTS5)."""
import json, sqlite3, time
from pathlib import Path

DB_PATH = Path(__file__).with_name("bazaar.db")

SCHEMA = """
CREATE TABLE IF NOT EXISTS markets(
  id TEXT PRIMARY KEY,
  doc TEXT NOT NULL CHECK (json_valid(doc))
);
CREATE TABLE IF NOT EXISTS shops(
  id TEXT PRIMARY KEY,
  market_id TEXT NOT NULL REFERENCES markets(id) ON DELETE CASCADE,
  position INTEGER NOT NULL,
  archetype TEXT NOT NULL,
  doc TEXT NOT NULL CHECK (json_valid(doc)),
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS shops_market ON shops(market_id, position);
-- search index over every menu item (rebuilt for a shop whenever it is saved)
CREATE VIRTUAL TABLE IF NOT EXISTS items_fts USING fts5(
  shop_id UNINDEXED, section, name, price UNINDEXED, unit UNINDEXED,
  tokenize = 'porter unicode61'
);
"""


def connect() -> sqlite3.Connection:
    con = sqlite3.connect(DB_PATH)
    con.row_factory = sqlite3.Row
    con.execute("PRAGMA foreign_keys=ON")
    con.execute("PRAGMA journal_mode=WAL")
    con.executescript(SCHEMA)
    return con


def put_market(con, doc: dict):
    con.execute("INSERT INTO markets(id,doc) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET doc=excluded.doc",
                (doc["id"], json.dumps(doc, ensure_ascii=False)))


def put_shop(con, market_id: str, doc: dict):
    con.execute(
        """INSERT INTO shops(id,market_id,position,archetype,doc,updated_at) VALUES(?,?,?,?,?,?)
           ON CONFLICT(id) DO UPDATE SET market_id=excluded.market_id, position=excluded.position,
           archetype=excluded.archetype, doc=excluded.doc, updated_at=excluded.updated_at""",
        (doc["id"], market_id, doc["position"], doc["archetype"], json.dumps(doc, ensure_ascii=False), int(time.time())))
    # keep the search index in sync with the document
    con.execute("DELETE FROM items_fts WHERE shop_id=?", (doc["id"],))
    con.executemany(
        "INSERT INTO items_fts(shop_id,section,name,price,unit) VALUES(?,?,?,?,?)",
        [(doc["id"], s["section"], it["name"], it["price"], it.get("unit")) for s in doc["menu"] for it in s["items"]])


def get_market(con, market_id: str):
    row = con.execute("SELECT doc FROM markets WHERE id=?", (market_id,)).fetchone()
    if not row:
        return None
    market = json.loads(row["doc"])
    market["shops"] = [json.loads(r["doc"]) | {"updated_at": r["updated_at"]} for r in con.execute(
        "SELECT doc, updated_at FROM shops WHERE market_id=? ORDER BY position", (market_id,))]
    return market


def get_shop(con, shop_id: str):
    row = con.execute("SELECT doc, updated_at FROM shops WHERE id=?", (shop_id,)).fetchone()
    return json.loads(row["doc"]) | {"updated_at": row["updated_at"]} if row else None


def delete_shop(con, shop_id: str) -> bool:
    con.execute("DELETE FROM items_fts WHERE shop_id=?", (shop_id,))
    return con.execute("DELETE FROM shops WHERE id=?", (shop_id,)).rowcount > 0


# English / Roman-Urdu synonyms -> search terms
SYN = {
    "pillow": ["pillow", "takiya", "cushion"], "takiya": ["pillow", "takiya", "cushion"], "tikya": ["pillow", "takiya"],
    "shalwar": ["shalwar", "kameez", "kurta", "suit"], "suit": ["suit", "shalwar", "kameez", "lawn"],
    "mango": ["mango", "aam", "chaunsa", "sindhri"], "aam": ["mango", "aam", "chaunsa"],
    "chai": ["chai", "tea", "patti"], "tea": ["chai", "tea", "patti"],
    "medicine": ["panadol", "paracetamol", "syrup", "tablet", "medicine"], "dawai": ["panadol", "syrup", "medicine"],
    "phone": ["phone", "mobile", "charger", "cover"], "mobile": ["phone", "mobile", "charger", "handsfree"],
    "bedsheet": ["bedsheet", "chadar", "razai"], "chadar": ["bedsheet", "chadar"],
}


def search(con, market_id: str, q: str):
    """Shops in a market that sell q, with the matching items. Prefix match, so 'pillow' finds 'pillows'."""
    w = "".join(ch for ch in q.lower().strip() if ch.isalnum() or ch == " ").strip()
    if not w:
        return []
    terms = SYN.get(w.rstrip("s"), SYN.get(w, w.split()))
    match = " OR ".join(f'name:"{t}"*' for t in terms)
    rows = con.execute(
        """SELECT f.shop_id, f.section, f.name, f.price, f.unit FROM items_fts f
           JOIN shops s ON s.id=f.shop_id WHERE s.market_id=? AND items_fts MATCH ? ORDER BY f.rank""",
        (market_id, match)).fetchall()
    # also match the shop's niche, e.g. "pharmacy", "bakery"
    kind_rows = con.execute(
        "SELECT id FROM shops WHERE market_id=? AND (" + " OR ".join(["lower(json_extract(doc,'$.kind')) LIKE ?"] * len(terms)) + ")",
        (market_id, *[f"%{t}%" for t in terms])).fetchall()
    out: dict[str, list] = {}
    for r in rows:
        out.setdefault(r["shop_id"], []).append({"section": r["section"], "name": r["name"], "price": r["price"], "unit": r["unit"]})
    for r in kind_rows:
        out.setdefault(r["id"], [])
    return [{"shop_id": k, "items": v} for k, v in out.items()]
