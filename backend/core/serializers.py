from rest_framework import serializers
from .models import Product, Customer, Order, OrderItem, StockMovement


class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = "__all__"

    # Validaciones de negocio para productos
    def validate_price(self, value):
        if value < 0:
            raise serializers.ValidationError("Price must be greater than or equal to 0.")
        return value

    def validate_cost(self, value):
        if value < 0:
            raise serializers.ValidationError("Cost must be greater than or equal to 0.")
        return value

    def validate_stock(self, value):
        if value < 0:
            raise serializers.ValidationError("Stock cannot be negative.")
        return value


class CustomerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Customer
        fields = "__all__"

    # Ejemplo de validación simple de nombre
    def validate_name(self, value):
        if len(value.strip()) < 2:
            raise serializers.ValidationError("Name must have at least 2 characters.")
        return value


class OrderItemSerializer(serializers.ModelSerializer):
    product_detail = ProductSerializer(source="product", read_only=True)

    class Meta:
        model = OrderItem
        fields = [
            "id",
            "order",
            "product",
            "product_detail",
            "quantity",
            "unit_price",
            "subtotal",
        ]
        read_only_fields = ["subtotal"]

    # Validaciones de negocio para items de la orden
    def validate_quantity(self, value):
        if value <= 0:
            raise serializers.ValidationError("Quantity must be greater than zero.")
        return value

    def validate_unit_price(self, value):
        if value < 0:
            raise serializers.ValidationError("Unit price must be greater than or equal to 0.")
        return value

    def validate(self, attrs):
        product = attrs.get("product")
        if product and not product.is_active:
            raise serializers.ValidationError("Cannot add an inactive product to an order.")
        return attrs

    # Después de crear/actualizar un item, recalculamos el total de la orden
    def create(self, validated_data):
        order_item = super().create(validated_data)
        order_item.order.recalc_total()
        return order_item

    def update(self, instance, validated_data):
        order_item = super().update(instance, validated_data)
        order_item.order.recalc_total()
        return order_item


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            "id",
            "customer",
            "created_at",
            "status",
            "total_amount",
            "items",
        ]
        read_only_fields = ["total_amount", "created_at"]

    # Ejemplo: asegurar que la orden tenga cliente (si eso es regla del negocio)
    def validate_customer(self, value):
        if value is None:
            raise serializers.ValidationError("Customer is required for an order.")
        return value


class StockMovementSerializer(serializers.ModelSerializer):
    product_detail = ProductSerializer(source="product", read_only=True)

    class Meta:
        model = StockMovement
        fields = [
            "id",
            "product",
            "product_detail",
            "movement_type",
            "quantity",
            "reason",
            "created_at",
        ]
        read_only_fields = ["created_at"]

    def validate_quantity(self, value):
        if value == 0:
            raise serializers.ValidationError("Quantity cannot be zero.")
        return value
