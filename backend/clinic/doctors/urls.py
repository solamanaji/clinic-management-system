from django.urls import path
from .views import DoctorLeaveListView, DoctorListView, SlotListView

urlpatterns = [
    path('', DoctorListView.as_view()),
    path('slots/', SlotListView.as_view()), 
     path('<int:doctor_id>/leaves/', DoctorLeaveListView.as_view()), 
    
]
