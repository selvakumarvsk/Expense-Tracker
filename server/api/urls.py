from django.urls import path,include
from travel.views import Category_detailedView,Expense_detailedView,Register_view
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from rest_framework.routers import DefaultRouter

route = DefaultRouter()
route.register('category',Category_detailedView, basename='category')
route.register('expence',Expense_detailedView, basename='expence')

urlpatterns = [
    path('',include(route.urls)),
    path('register/',Register_view.as_view()),

    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]