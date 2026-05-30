from typing import List, Tuple, Optional
from sqlalchemy.orm import Session
from sqlalchemy import select, func
from fastapi import HTTPException
from ..models.customer import Customer
from ..models.order import Order
from ..schemas.customer import CustomerCreate

def get_customer(db: Session, customer_id: int) -> Optional[Customer]:
    """Retrieve a customer by its ID."""
    return db.get(Customer, customer_id)

def get_customer_by_email(db: Session, email: str) -> Optional[Customer]:
    """Retrieve a customer by its email address."""
    return db.execute(select(Customer).where(Customer.email == email)).scalar_one_or_none()

def get_customers(db: Session, skip: int = 0, limit: int = 100) -> Tuple[List[Customer], int]:
    """Retrieve a list of customers with pagination and total count."""
    total = db.execute(select(func.count()).select_from(Customer)).scalar() or 0
    customers = db.execute(select(Customer).offset(skip).limit(limit)).scalars().all()
    return list(customers), total

def create_customer(db: Session, customer_in: CustomerCreate) -> Customer:
    """Create a new customer, checking for email uniqueness."""
    if get_customer_by_email(db, customer_in.email):
        raise HTTPException(status_code=400, detail="Email already registered")
    
    db_customer = Customer(**customer_in.model_dump())
    db.add(db_customer)
    db.commit()
    db.refresh(db_customer)
    return db_customer

def delete_customer(db: Session, customer_id: int) -> dict:
    """Delete a customer, ensuring they have no associated orders."""
    db_customer = get_customer(db, customer_id)
    if not db_customer:
        raise HTTPException(status_code=404, detail="Customer not found")
    
    # Check if customer has any orders
    has_orders = db.execute(
        select(Order).where(Order.customer_id == customer_id).limit(1)
    ).scalar_one_or_none()
    
    if has_orders:
        raise HTTPException(
            status_code=400, 
            detail="Cannot delete customer with existing orders"
        )
        
    db.delete(db_customer)
    db.commit()
    return {"message": "Customer deleted successfully"}
