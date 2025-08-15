# doctors/admin.py
from django.contrib import admin
from .models import Doctor, Slot, Leave

admin.site.register(Doctor)
admin.site.register(Slot)
admin.site.register(Leave)

