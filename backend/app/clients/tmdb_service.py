import requests
import json
import httpx
from app.utils.keys import MovieDB_Key

BASE_URL = "https://api.themoviedb.org/3"

headers = {
  "accept": "application/json",
  "Authorization": f"Bearer {MovieDB_Key}"
}

TIMEOUT = httpx.Timeout(10.0)

def new_async_client():
  return httpx.AsyncClient(headers=headers, timeout=TIMEOUT)

def get_trending_movies_week():
  response = requests.get(
    f"{BASE_URL}/trending/movie/week?language=en-US",
    headers=headers
  )

  response.raise_for_status()

  return response.json()


def get_trending_tv_week():
  response = requests.get(
    f"{BASE_URL}/trending/tv/week?language=en-US",
    headers=headers
  )

  response.raise_for_status()

  return response.json()

def search_movie(params):
  response = requests.get(
    f"{BASE_URL}/search/movie",
    headers=headers, 
    params=params
  )

  response.raise_for_status()

  return response.json()

async def fetch_genres(client, media_type: str):
  r = await client.get(
    f"{BASE_URL}/genre/{media_type}/list"
  )

  r.raise_for_status()

  return r.json()["genres"]

async def fetch_discover(client, media_type: str, genre_id: int):
  params = {
    "with_genres": genre_id,
    "sort_by": "popularity.desc",
    "include_adult": True,
    "page": 1
  }
  if media_type == "movie":
    params["vote_count.gte"] = 100

  r = await client.get(f"{BASE_URL}/discover/{media_type}", params=params)
  r.raise_for_status()
  return r.json()
