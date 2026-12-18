from django.shortcuts import render
from rest_framework.decorators import(
    api_view,permission_classes,authentication_classes)
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework.response import Response
from rest_framework import status
from .models import CartItem,Order,OrderItem
from .serializers import CartItemSerializer,OrderSerializer
from django.db import transaction
from django.db.models import F
from decimal import Decimal

@api_view(['POST'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def add_to_cart(request):

    serializer = CartItemSerializer(data=request.data)

    if serializer.is_valid():
        product = serializer.validated_data['product']
        quantity = serializer.validated_data['quantity']

        cart_item, created = CartItem.objects.get_or_create(
            user=request.user,
            product=product,
            defaults={'quantity':quantity}
        )

        if not created:
            cart_item.quantity += quantity
            cart_item.save()

        response_serializer = CartItemSerializer(cart_item)

        return Response(
            response_serializer.data,
            status = status.HTTP_201_CREATED if created else status.HTTP_200_OK
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['GET'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def cart_list(request):

    cart_items = CartItem.objects.filter(user=request.user)

    serializer = CartItemSerializer(cart_items, many=True)

    return Response(serializer.data)


@api_view(['PATCH'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def update_cart(request, pk):

    try:
        cart_item = CartItem.objects.get(
            pk = pk,
            user = request.user
        )
    except CartItem.DoesNotExist:
        return Response(
            {"error" : "Cart item not found"},
            status = status.HTTP_404_NOT_FOUND
        )

    quantity = request.data.get('quantity')

    if quantity is None or quantity < 1:
        return Response(
            {"error":"Quantity must be at least 1"},
            status = status.HTTP_400_BAD_REQUEST
        )

    cart_item.quantity = quantity
    cart_item.save()

    serializer = CartItemSerializer(cart_item)

    return Response(serializer.data)


@api_view(['DELETE'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def remove_from_cart(request,pk):

    try:
        cart_item = CartItem.objects.get(
            pk = pk,
            user = request.user
        )
    except CartItem.DoesNotExist :
        return Response(
            {"error": "Cart item not found"},
            status = status.HTTP_404_NOT_FOUND
        )
    cart_item.delete()

    return Response(
        {"message": "Item removed from cart successfully"},
        status = status.HTTP_200_OK
    )


@api_view(['POST'])
@permission_classes([IsAuthenticated])
@authentication_classes([JWTAuthentication])
def checkout(request):

    cart_items = CartItem.objects.filter(user=request.user).select_related('product')

    if not cart_items.exists():
        return Response(
            {"error": "Your cart is empty"},
            status=400
        )

    with transaction.atomic():

        total = sum(
            (item.product.price * item.quantity for item in cart_items),
            Decimal('0.00')
        )

        order = Order.objects.create(
            user=request.user,
            total_amount=total
        )

        for item in cart_items:
            OrderItem.objects.create(
                order=order,
                product=item.product,
                product_name=item.product.name,
                price=item.product.price,
                quantity=item.quantity
            )

        cart_items.delete()

    serializer = OrderSerializer(order)

    return Response(
        serializer.data,
        status=201
    )

@api_view(['GET'])
@authentication_classes([JWTAuthentication])
@permission_classes([IsAuthenticated])
def order_history(request):

    orders = Order.objects.filter(
        user=request.user
    ).prefetch_related('items')

    serializer = OrderSerializer(orders,many=True)

    return Response(serializer.data)
