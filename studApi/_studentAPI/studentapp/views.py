from django.shortcuts import render
from rest_framework.generics import GenericAPIView
from .serializers import *
from .models import *
from django.http import JsonResponse
# Create your views here.
from django.http import HttpResponse

# def hello(request):
#     return HttpResponse("<h1 align='center'> Hello Students </h1>")

class studentAPIView(GenericAPIView):
    serializer_class=StudentSerializers
    def get(self,request):
        students=Student.objects.all()
        # serializer=StudentSerializers(students,many=True)
        serializer=self.serializer_class(students,many=True)
        return JsonResponse(serializer.data,safe=False)

    
    def post(self,request):
        serializer=self.serializer_class(data=request.data,many=True)
        if serializer.is_valid(raise_exception=True):
            serializer.save()
        return JsonResponse(serializer.data,safe=False)

        
    def put(self,request):
        id=request.data.get('id')
        student=Student.objects.filter(id=id).first()
        if student:
            serializer=self.serializer_class(student,data=request.data)
            if serializer.is_valid(raise_exception=True):
                serializer.save()
                output=serializer.data
        else:
            output={'error':'no record found'}
        return JsonResponse(output,safe=False)

class DeleteStudentAPIview(GenericAPIView):
        def delete(self,request,id=None):
            student=Student.objects.filter(id=id).first()    
        
            if student:
                student.delete()
                return JsonResponse({"msg":"record Deleted Succesfully"},safe=False)
            else:
                output={'error':'no record found'}
            return JsonResponse(output,safe=False)
