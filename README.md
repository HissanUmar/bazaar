# Bazaar — local

SQLite document store + FastAPI + the Three.js grid market.

```bash
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python seed.py                 # creates bazaar.db, loads 24 shops
uvicorn app:app --reload       # open http://localhost:8000
```
API docs (try every endpoint in the browser): http://localhost:8000/docs

## Files
- `models.py` — Pydantic schema. A shop is one JSON document; bad docs are rejected.
- `db.py` — SQLite: `markets`, `shops` (doc = JSON), `items_fts` (FTS5 search index, rebuilt on every save) + synonyms.
- `seed.py` — validates `seed_data.json` and writes every shop into `bazaar.db`. Safe to re-run (upsert).
- `app.py` — API + serves `web/index.html`.
- `web/index.html` — the 3D market, now loading from the API.

## API
| | |
|---|---|
| `GET /api/markets/gali-grid` | layout + all shop docs |
| `GET /api/shops/{id}` | one shop doc |
| `PUT /api/markets/gali-grid/shops/{id}` | create/update a shop (validated) |
| `DELETE /api/shops/{id}` | remove a shop |
| `GET /api/markets/gali-grid/search?q=takiya` | shops + matching items |

## Change a price
Open `/docs` → `PUT /api/markets/.../shops/{id}` → paste the doc from `GET /api/shops/{id}` with the new price → Execute → reload the page.
Or open `bazaar.db` with the VS Code "SQLite Viewer" extension to browse it.
