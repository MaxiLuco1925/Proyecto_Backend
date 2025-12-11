from django.db import models
import bcrypt
from django.core.validators import MinValueValidator, MaxValueValidator

# Create your models here.
class Mesa(models.Model):
    numero = models.IntegerField(unique=True)
    capacidad = models.IntegerField(validators=[MinValueValidator(1), MaxValueValidator(20)])
    
    def __str__(self):
        return f"Mesa {self.numero} ({self.capacidad} personas.)"
    
class Cliente(models.Model):
    nombre = models.CharField(max_length=100)
    telefono = models.CharField(max_length=15)
    correo = models.EmailField(unique=True)
    contrasena = models.CharField(max_length=255)
    
    def __str__(self):
        return self.nombre
    
    def set_password(self, password):
        salt = bcrypt.gensalt()
        hashed = bcrypt.hashpw(password.encode('utf-8'), salt)
        self.contrasena = hashed.decode('utf-8')

    def check_password(self, password):
        return bcrypt.checkpw(password.encode('utf-8'), self.contrasena.encode('utf-8'))
    
class Reserva(models.Model):
    cliente = models.ForeignKey(Cliente, on_delete=models.CASCADE)
    mesa = models.ForeignKey(Mesa, on_delete=models.CASCADE)
    fecha_reserva = models.DateField()
    hora_reserva = models.TimeField()
    cantidad_personas = models.IntegerField(validators=[MinValueValidator(1), MaxValueValidator(15)])
    
    ESTADOS = [
        ('RESERVADO', 'Reservado'),
        ('COMPLETADA', 'Completada'),
        ('ANULADA', 'Anulada'),
        ('NO_ASISTEN', 'No Asisten'),
    ]
    estado = models.CharField(max_length=20, choices=ESTADOS, default='RESERVADO')
    
    observacion = models.TextField(blank=True, null=True)
    
    def __str__(self):
        return f"Reserva {self.pk} - {self.cliente.nombre}"