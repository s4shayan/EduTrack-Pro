from django.urls import path

from .views import *

urlpatterns=[
    # path('hello',hello,name='hello'),
    path('student',studentAPIView.as_view()),
    path('student/delete/<int:id>',DeleteStudentAPIview.as_view())
]