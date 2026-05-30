from typing import Any
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from .. import crud, schemas
from ..database import get_db

router = APIRouter(prefix="/customers", tags=["Customers"])

@router.post("/", response_model=schemas.CustomerResponse, status_code=status.HTTP_201_CREATED)
def create_customer(customer: schemas.CustomerCreate, db: Session = Depends(get_db)) -> Any:
    """Create a new customer."""
    return crud.create_customer(db=db, customer_in=customer)

@router.get("/", response_model=schemas.CustomerPaginatedResponse)
def read_customers(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)) -> Any:
    """Retrieve customers with pagination."""
    customers, total = crud.get_customers(db, skip=skip, limit=limit)
    return {
        "items": customers,
        "total": total,
        "skip": skip,
        "limit": limit
    }

@router.get("/{customer_id}", response_model=schemas.CustomerResponse)
def read_customer(customer_id: int, db: Session = Depends(get_db)) -> Any:
    """Retrieve a specific customer by ID."""
    db_customer = crud.get_customer(db, customer_id=customer_id)
    if db_customer is None:
        raise HTTPException(status_code=404, detail="Customer not found")
    return db_customer

@router.delete("/{customer_id}", response_model=schemas.MessageResponse)
def delete_customer(customer_id: int, db: Session = Depends(get_db)) -> Any:
    """Delete a customer."""
    return crud.delete_customer(db=db, customer_id=customer_id)
