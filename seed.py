"""Load seed_data.json into bazaar.db. Every shop is validated, then saved straight into SQLite.
Run again any time: it upserts, so it never duplicates."""
import json
from pathlib import Path
import db
from models import Market, Shop

data = json.loads(Path(__file__).with_name("seed_data.json").read_text(encoding="utf-8"))
market = Market(**data["market"]).model_dump()

con = db.connect()
with con:
    db.put_market(con, market)
    for raw in data["shops"]:
        shop = Shop(**raw).model_dump(exclude_none=True)
        db.put_shop(con, market["id"], shop)

n = con.execute("SELECT count(*) FROM shops").fetchone()[0]
k = con.execute("SELECT count(*) FROM items_fts").fetchone()[0]
print(f"seeded {db.DB_PATH.name}: market '{market['id']}', {n} shops, {k} menu items indexed")
