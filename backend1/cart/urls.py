from django.urls import path
from .import views

urlpatterns =[
    path('add/', views.add_to_cart, name='add_to_cart'),
    path('',views.cart_list,name='cart-list'),
    path('update/<int:pk>/', views.update_cart, name='update-cart'),
    path('remove/<int:pk>/', views.remove_from_cart, name='remove-from-cart'),
    path('checkout/', views.checkout, name='checkout'),
    path('orders/', views.order_history, name='order-history'),
 ]