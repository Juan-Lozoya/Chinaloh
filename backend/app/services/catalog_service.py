import asyncio
import httpx
from fastapi import HTTPException
from app.utils.redis import get_cached, set_cached
from app.clients.tmdb_service import (
  new_async_client, fetch_discover, fetch_genres
)

CACHE_KEY = "catalog"
_lock = asyncio.Lock()

def format_item(raw: dict):
  # date = raw.get("release_date") or raw.get("first_air_date") or ""
  return {
    "id": raw["id"],
    "title": raw.get("title") or raw.get("name") or "",
    "overview": raw.get("overview", ""),
    "poster_path": raw.get("poster_path")
  }

async def build_category(client, sem, media_type, genre):
  async with sem:
    data = await fetch_discover(client, media_type, genre["id"])

  return {
    "id": genre["id"],
    "name": genre["name"],
    "items": [format_item(i) for i in data.get("results", [])]
  }

async def build_media(client, sem, media_type):
  genres = await fetch_genres(client, media_type)
  categories = await asyncio.gather(
    *[build_category(client, sem, media_type, g) for g in genres]
  )

  return [c for c in categories if c["items"]]

async def build_catalog():
  sem = asyncio.Semaphore(8)
  async with new_async_client() as client:
    movies, tv = await asyncio.gather(
      build_media(client, sem, "movie"),
      build_media(client, sem, "tv")
    )
  return { "movies": movies, "tv": tv }

async def get_catalog():
  cached = await get_cached(CACHE_KEY)

  if cached:
    return cached

  async with _lock:
    cached = await get_cached(CACHE_KEY)
    if cached:
      return cached

    try:
      catalog = await build_catalog()
    except httpx.HTTPError:
      raise HTTPException(status_code=502, detail="Catalog provider unavailable")

    await set_cached(CACHE_KEY, catalog)
    return catalog