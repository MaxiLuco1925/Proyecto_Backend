from django.contrib import admin
from .models import Mesa, Cliente, Reserva

# Register your models here.
admin.site.register(Mesa)
admin.site.register(Cliente)
admin.site.register(Reserva)
