from django.shortcuts import render
from rest_framework import viewsets,generics
from django.contrib.auth.models import User
from .models import Category, Expense
from .serializers import CategorySerializer, ExpenseSerializer, UserSerializer
from rest_framework.permissions import AllowAny, IsAuthenticated

# Create your views here.

class Category_detailedView(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticated]

class Expense_detailedView(viewsets.ModelViewSet):
    queryset = Expense.objects.all()
    serializer_class = ExpenseSerializer
    permission_classes = [AllowAny]

class Register_view(generics.ListCreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [AllowAny]
