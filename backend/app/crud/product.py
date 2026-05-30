from typing import List, Tuple, Optional
from sqlalchemy.orm import Session
from sqlalchemy import select, func
from fastapi import HTTPException
from ..models.product import Product
from ..models.order import OrderItem
from ..schemas.product import ProductCreate, ProductUpdate

def get_product(db: Session, product_id: int) -> Optional[Product]:
    """Retrieve a product by its ID."""
    return db.get(Product, product_id)

def get_product_by_sku(db: Session, sku: str) -> Optional[Product]:
    """Retrieve a product by its SKU."""
    return db.execute(select(Product).where(Product.sku == sku)).scalar_one_or_none()

def get_products(db: Session, skip: int = 0, limit: int = 100) -> Tuple[List[Product], int]:
    """Retrieve a list of products with pagination and total count."""
    total = db.execute(select(func.count()).select_from(Product)).scalar() or 0
    products = db.execute(select(Product).offset(skip).limit(limit)).scalars().all()
    return list(products), total

def create_product(db: Session, product_in: ProductCreate) -> Product:
    """Create a new product, checking for SKU uniqueness."""
    if get_product_by_sku(db, product_in.sku):
        raise HTTPException(status_code=400, detail="SKU already exists")
    
    db_product = Product(**product_in.model_dump())
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

def update_product(db: Session, product_id: int, product_update: ProductUpdate) -> Product:
    """Update an existing product's details."""
    db_product = get_product(db, product_id)
    if not db_product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    update_data = product_update.model_dump(exclude_unset=True)
    
    # If SKU is being changed, check if the new SKU is already taken by another product
    if "sku" in update_data and update_data["sku"] != db_product.sku:
        if get_product_by_sku(db, update_data["sku"]):
            raise HTTPException(status_code=400, detail="New SKU already exists")
            
    for field, value in update_data.items():
        setattr(db_product, field, value)
        
    db.commit()
    db.refresh(db_product)
    return db_product

def delete_product(db: Session, product_id: int) -> dict:
    """Delete a product, ensuring it hasn't been used in any orders."""
    db_product = get_product(db, product_id)
    if not db_product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    # Check if product is referenced in any order_items
    has_orders = db.execute(
        select(OrderItem).where(OrderItem.product_id == product_id).limit(1)
    ).scalar_one_or_none()
    
    if has_orders:
        raise HTTPException(
            status_code=400, 
            detail="Cannot delete product that has been ordered"
        )
        
    product_name = db_product.name
    db.delete(db_product)
    db.commit()
    return {"message": f"Product '{product_name}' deleted successfully"}

def update_product_stock(db: Session, product_id: int, quantity_change: int) -> Product:
    """
    Update product stock level. 
    Uses with_for_update to lock the row during the transaction.
    """
    # Select with row-level lock
    db_product = db.execute(
        select(Product).where(Product.id == product_id).with_for_update()
    ).scalar_one_or_none()
    
    if not db_product:
        raise HTTPException(status_code=404, detail="Product not found")
        
    new_qty = db_product.quantity_in_stock + quantity_change
    if new_qty < 0:
        raise ValueError(f"Insufficient stock for product '{db_product.name}'")
        
    db_product.quantity_in_stock = new_qty
    db.flush() # Flush changes to the current transaction without committing yet
    return db_product
