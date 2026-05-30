from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from .. import crud, schemas
from ..database import get_db

router = APIRouter(prefix="/orders", tags=["Orders"])

@router.post("/", response_model=schemas.OrderResponse, status_code=status.HTTP_201_CREATED)
def create_order(order: schemas.OrderCreate, db: Session = Depends(get_db)) -> Any:
    """Create a new order atomically."""
    return crud.create_order(db=db, order_data=order)

@router.get("/", response_model=schemas.OrderPaginatedResponse)
def read_orders(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)) -> Any:
    """Retrieve orders with pagination."""
    orders, total = crud.get_orders(db, skip=skip, limit=limit)
    return {
        "items": orders,
        "total": total,
        "skip": skip,
        "limit": limit
    }

@router.get("/{order_id}", response_model=schemas.OrderResponse)
def read_order(order_id: int, db: Session = Depends(get_db)) -> Any:
    """Retrieve a specific order with full nested details."""
    db_order = crud.get_order(db, order_id=order_id)
    if db_order is None:
        raise HTTPException(status_code=404, detail="Order not found")
    return db_order

@router.delete("/{order_id}", response_model=schemas.MessageResponse)
def delete_order(order_id: int, db: Session = Depends(get_db)) -> Any:
    """Delete an order and restore stock levels."""
    return crud.delete_order(db=db, order_id=order_id)
