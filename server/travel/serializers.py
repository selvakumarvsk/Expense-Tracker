from rest_framework import serializers
from .models import Category, Expense
from django.contrib.auth.models import User

class CategorySerializer(serializers.ModelSerializer):
    class Meta():
        model = Category
        fields = '__all__'

class ExpenseSerializer(serializers.ModelSerializer):
    category = serializers.PrimaryKeyRelatedField(queryset=Category.objects.all())

    class Meta():
        model = Expense
        fields = '__all__'

    def to_representation(self, instance):
        data = super().to_representation(instance)
        data['category'] = instance.category.type
        return data
    
class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True,min_length = 8)
    class Meta:
        model = User
        fields = ['username','email','password']

    def create(self, validated_data):
        data = User.objects.create_user(**validated_data)
        return data