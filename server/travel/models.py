from django.db import models

# Create your models here.

class Category(models.Model):
    type = models.CharField(max_length=30,blank=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.type

class Expense(models.Model):
    expense_name = models.CharField(max_length=50)
    category = models.ForeignKey(Category,on_delete=models.CASCADE, related_name='categories')
    image = models.ImageField(upload_to='expence/', blank=True , null=True)
    description = models.TextField()
    amount_spend = models.IntegerField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.expense_name