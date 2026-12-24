from fastapi import APIRouter, Depends
from app.dependencies.auth import get_current_user
from app.services.catalog_service import get_catalog
from app.core.responses import response

router = APIRouter(dependencies=[Depends(get_current_user)])

@router.get("/catalog")
async def catalog():
  return response(True, "Catalog Retrieved", await get_catalog())
