from typing import Any
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from .. import crud, schemas
from ..database import get_db

router = APIRouter(prefix="/products", tags=["Products"])

@router.post("/", response_model=schemas.ProductResponse, status_code=status.HTTP_201_CREATED)
def create_product(product: schemas.ProductCreate, db: Session = Depends(get_db)) -> Any:
    """Create a new product."""
    return crud.create_product(db=db, product_in=product)

@router.get("/", response_model=schemas.ProductPaginatedResponse)
def read_products(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)) -> Any:
    """Retrieve products with pagination."""
    products, total = crud.get_products(db, skip=skip, limit=limit)
    return {
        "items": products,
        "total": total,
        "skip": skip,
        "limit": limit
    }

@router.get("/{product_id}", response_model=schemas.ProductResponse)
def read_product(product_id: int, db: Session = Depends(get_db)) -> Any:
    """Retrieve a specific product by ID."""
    db_product = crud.get_product(db, product_id=product_id)
    if db_product is None:
        raise HTTPException(status_code=404, detail="Product not found")
    return db_product

@router.put("/{product_id}", response_model=schemas.ProductResponse)
def update_product(
    product_id: int, 
    product_update: schemas.ProductUpdate, 
    db: Session = Depends(get_db)
) -> Any:
    """Update an existing product."""
    return crud.update_product(db=db, product_id=product_id, product_update=product_update)

@router.delete("/{product_id}", response_model=schemas.MessageResponse)
def delete_product(product_id: int, db: Session = Depends(get_db)) -> Any:
    """Delete a product."""
    return crud.delete_product(db=db, product_id=product_id)
