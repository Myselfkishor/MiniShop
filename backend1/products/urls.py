from django.urls import path
from . import views

urlpatterns = [
    path('products/', views.Product_list,name='product_list'),
    path('products/<int:pk>/', views.Product_detail,name='product_detail'),
]