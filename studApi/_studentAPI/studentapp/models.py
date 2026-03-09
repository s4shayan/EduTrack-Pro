from django.db import models

# Create your models here.
from django.db import models

# Create your models here.

class Student(models.Model):
    firstname  = models.CharField(max_length= 250)
    Lastname  = models.CharField(max_length= 250)
    admissionDate  = models.DateField()
    program  = models.CharField(max_length= 50)
    address  = models.CharField(max_length= 500)