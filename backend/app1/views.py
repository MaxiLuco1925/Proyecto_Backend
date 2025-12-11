from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status, viewsets
from .models import Cliente, Mesa, Reserva
from .serializers import MesaSerializer, ReservaSerializer


@api_view(['POST'])
def login_cliente(request):
    correo = request.data.get('correo')
    contrasena = request.data.get('contrasena')
    try:
        cliente = Cliente.objects.get(correo=correo)
        if cliente.check_password(contrasena):
            return Response({
                'id': cliente.id,
                'nombre': cliente.nombre,
                'correo': cliente.correo
            })
        else:
            return Response({'error': 'Credenciales incorrectas'}, status=400)
    except Cliente.DoesNotExist:
        return Response({'error': 'Credenciales incorrectas'}, status=400)
    
@api_view(['POST'])
def registrar_cliente(request):
    data = request.data
    
    if Cliente.objects.filter(correo=data.get('correo')).exists():
        return Response({'error': 'El correo ya está registrado'}, status=400)
    
    cliente = Cliente(
        nombre=data.get('nombre'),
        telefono=data.get('telefono'),
        correo=data.get('correo')
    )
    cliente.set_password(data.get('contrasena'))
    cliente.save()
    
    return Response({
        'id': cliente.id,
        'nombre': cliente.nombre,
        'correo': cliente.correo,
        'telefono': cliente.telefono,
        'mensaje': 'Registro exitoso'
    }, status=status.HTTP_201_CREATED)

class MesaViewSet(viewsets.ModelViewSet):
    queryset = Mesa.objects.all()
    serializer_class = MesaSerializer

class ReservaViewSet(viewsets.ModelViewSet):
    queryset = Reserva.objects.all().order_by('fecha_reserva')
    serializer_class = ReservaSerializer