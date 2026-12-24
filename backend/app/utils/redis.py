import redis.asyncio as redis
from redis.exceptions import RedisError
import json
from app.utils.keys import Redis_URL

redis_client = redis.from_url(Redis_URL, decode_responses=True)

async def set_trends_weekly(key, object):
  await redis_client.setex(
    key,
    3600 * 24 * 7,
    json.dumps(object)
  )

async def get_cached(key):
  try:
    raw = await redis_client.get(key)
    return json.loads(raw) if raw else None
  except RedisError:
    return None

async def set_cached(key, object):
  try:
    await redis_client.setex(key, 3600 * 24 * 7, json.dumps(object))
  except RedisError:
    pass