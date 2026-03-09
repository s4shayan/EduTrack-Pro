from .models import *
from rest_framework import serializers

class StudentSerializers(serializers.ModelSerializer):
    class Meta:
        model=Student
        fields=('id','firstname','Lastname','admissionDate','program','address')