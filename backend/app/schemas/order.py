from datetime import datetime
from decimal import Decimal
from typing import List
from pydantic import BaseModel, ConfigDict, Field, computed_field

class OrderItemCreate(BaseModel):
    product_id: int
    quantity: int = Field(..., gt=0)

class ProductInOrder(BaseModel):
    id: int
    name: str
    sku: str

    model_config = ConfigDict(from_attributes=True)

class CustomerInOrder(BaseModel):
    id: int
    full_name: str
    email: str

    model_config = ConfigDict(from_attributes=True)

class OrderItemResponse(BaseModel):
    id: int
    product_id: int
    quantity: int
    unit_price: Decimal
    subtotal: Decimal
    product: ProductInOrder

    model_config = ConfigDict(from_attributes=True)

class OrderCreate(BaseModel):
    customer_id: int
    items: List[OrderItemCreate] = Field(..., min_length=1)

class OrderResponse(BaseModel):
    id: int
    customer_id: int
    status: str
    total_amount: Decimal
    created_at: datetime
    customer: CustomerInOrder
    items: List[OrderItemResponse]

    model_config = ConfigDict(from_attributes=True)

class OrderListResponse(BaseModel):
    id: int
    customer_id: int
    status: str
    total_amount: Decimal
    created_at: datetime
    customer: CustomerInOrder
    
    # We'll use a property for item_count if it's not directly in the model
    # but here we'll define it as a field that can be populated by the CRUD layer
    item_count: int

    model_config = ConfigDict(from_attributes=True)

class OrderPaginatedResponse(BaseModel):
    items: list[OrderResponse]
    total: int
    skip: int
    limit: int
