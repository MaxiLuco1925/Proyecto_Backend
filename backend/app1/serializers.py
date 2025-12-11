from rest_framework import serializers

from .models import Mesa, Cliente, Reserva


class ClienteRegistroSerializer(serializers.ModelSerializer):
    class Meta:
        model = Cliente
        fields = ['nombre', 'telefono', 'correo', 'contrasena']

class ClienteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Cliente
        fields = ['id', 'nombre', 'telefono', 'correo']

class MesaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Mesa
        fields = '__all__'

class ReservaSerializer(serializers.ModelSerializer):
    cliente_nombre = serializers.ReadOnlyField(source='cliente.nombre')
    cliente_telefono = serializers.ReadOnlyField(source='cliente.telefono')
    mesa_numero = serializers.ReadOnlyField(source='mesa.numero')

    class Meta:
        model = Reserva
        fields = '__all__'

    def validate(self, data):
        if data['cantidad_personas'] > data['mesa'].capacidad:
             raise serializers.ValidationError(
                 f"La mesa solo tiene capacidad para {data['mesa'].capacidad} personas"
             )
        reservas_existentes = Reserva.objects.filter(
            mesa=data['mesa'], 
            fecha_reserva=data['fecha_reserva'],
            hora_reserva=data['hora_reserva']
        ).exclude(estado='ANULADA')

        if self.instance:
            reservas_existentes = reservas_existentes.exclude(pk=self.instance.pk)

        if reservas_existentes.exists():
            raise serializers.ValidationError("La mesa ya está reservada para esa fecha y hora")

        return data