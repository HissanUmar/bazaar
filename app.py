"""Minimum backend: JSON API over SQLite + serves the 3D page.
Run:  uvicorn app:app --reload   then open http://localhost:8000"""
from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
import db
from models import Shop

app = FastAPI(title="Bazaar API")
WEB = Path(__file__).with_name("web")


@app.get("/api/markets/{market_id}")
def market(market_id: str):
    with db.connect() as con:
        m = db.get_market(con, market_id)
    if not m:
        raise HTTPException(404, "market not found")
    return m


@app.get("/api/shops/{shop_id}")
def shop(shop_id: str):
    with db.connect() as con:
        s = db.get_shop(con, shop_id)
    if not s:
        raise HTTPException(404, "shop not found")
    return s


@app.put("/api/markets/{market_id}/shops/{shop_id}")
def save_shop(market_id: str, shop_id: str, body: Shop):
    if body.id != shop_id:
        raise HTTPException(400, "id in body must match the URL")
    with db.connect() as con:
        if not con.execute("SELECT 1 FROM markets WHERE id=?", (market_id,)).fetchone():
            raise HTTPException(404, "market not found")
        db.put_shop(con, market_id, body.model_dump(exclude_none=True))
        return db.get_shop(con, shop_id)


@app.delete("/api/shops/{shop_id}")
def remove_shop(shop_id: str):
    with db.connect() as con:
        if not db.delete_shop(con, shop_id):
            raise HTTPException(404, "shop not found")
    return {"deleted": shop_id}


@app.get("/api/markets/{market_id}/search")
def find(market_id: str, q: str):
    with db.connect() as con:
        return db.search(con, market_id, q)


@app.get("/")
def index():
    return FileResponse(WEB / "index.html")


app.mount("/web", StaticFiles(directory=WEB), name="web")
