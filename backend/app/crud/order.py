from __future__ import annotations
from typing import List, Tuple, Optional
from decimal import Decimal
from sqlalchemy.orm import Session, joinedload, selectinload
from sqlalchemy import select, func
from fastapi import HTTPException
from ..models.order import Order, OrderItem
from ..models.customer import Customer
from ..models.product import Product
from ..schemas.order import OrderCreate

def get_order(db: Session, order_id: int) -> Optional[Order]:
    """
    Retrieve an order by ID with efficient loading of 
    customer (joined) and items (selectin).
    """
    return db.execute(
        select(Order)
        .options(
            joinedload(Order.customer),
            selectinload(Order.items).joinedload(OrderItem.product)
        )
        .where(Order.id == order_id)
    ).scalar_one_or_none()

def get_orders(db: Session, skip: int = 0, limit: int = 100) -> Tuple[List[Order], int]:
    """Retrieve all orders with pagination and efficient loading."""
    total = db.execute(select(func.count()).select_from(Order)).scalar() or 0
    
    orders = db.execute(
        select(Order)
        .options(
            joinedload(Order.customer),
            selectinload(Order.items)
        )
        .offset(skip)
        .limit(limit)
    ).scalars().all()
    
    return list(orders), total

def create_order(db: Session, order_data: OrderCreate) -> Order:
    """
    Create a new order atomically.
    Validates customer, products, and stock levels before committing.
    """
    try:
        # Step 1: Verify customer exists
        customer = db.get(Customer, order_data.customer_id)
        if not customer:
            raise HTTPException(status_code=404, detail="Customer not found")

        # Step 2 & 3: Create initial order
        db_order = Order(
            customer_id=order_data.customer_id,
            status="pending",
            total_amount=Decimal("0.00")
        )
        db.add(db_order)
        db.flush() # Get order.id

        total_amount = Decimal("0.00")

        # Step 4: Process items and update stock
        for item in order_data.items:
            # Get product with lock to prevent race conditions during stock update
            product = db.execute(
                select(Product).where(Product.id == item.product_id).with_for_update()
            ).scalar_one_or_none()

            if not product:
                raise HTTPException(
                    status_code=404, 
                    detail=f"Product {item.product_id} not found"
                )

            if product.quantity_in_stock < item.quantity:
                raise HTTPException(
                    status_code=400,
                    detail=f"Insufficient stock for '{product.name}'. Available: {product.quantity_in_stock}, Requested: {item.quantity}"
                )

            # Create OrderItem
            unit_price = product.price
            subtotal = unit_price * item.quantity
            total_amount += subtotal

            db_order_item = OrderItem(
                order_id=db_order.id,
                product_id=product.id,
                quantity=item.quantity,
                unit_price=unit_price,
                subtotal=subtotal
            )
            db.add(db_order_item)

            # Update stock
            product.quantity_in_stock -= item.quantity
            db.flush()

        # Step 5: Set final total
        db_order.total_amount = total_amount
        
        # Step 6: Final commit
        db.commit()
        
        # Step 7 & 8: Refresh and return full object
        db.refresh(db_order)
        return get_order(db, db_order.id)

    except Exception as e:
        db.rollback()
        if isinstance(e, HTTPException):
            raise e
        raise HTTPException(status_code=500, detail=f"Order creation failed: {str(e)}")

def delete_order(db: Session, order_id: int) -> dict:
    """Delete an order and restore product stock levels."""
    db_order = get_order(db, order_id)
    if not db_order:
        raise HTTPException(status_code=404, detail="Order not found")

    try:
        # Restore stock if order wasn't already cancelled
        if db_order.status != "cancelled":
            for item in db_order.items:
                product = db.get(Product, item.product_id)
                if product:
                    product.quantity_in_stock += item.quantity
        
        db.delete(db_order)
        db.commit()
        return {"message": f"Order #{order_id} deleted and stock restored"}
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Order deletion failed: {str(e)}")
