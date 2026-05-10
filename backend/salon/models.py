from django.db import models

# Create your models here.
class Empleada(models.Model):
    nombre = models.CharField(max_length=255)
    telefono = models.CharField(max_length=30)
    activa = models.BooleanField(default=True)

    def __str__(self):
        return self.nombre


class Servicio(models.Model):
    nombre = models.CharField(max_length=255)
    categoria = models.CharField(max_length=255)
    precio_base = models.DecimalField(max_digits=10, decimal_places=2)

    porcentaje_empleada_default = models.DecimalField(
        max_digits=5,
        decimal_places=2,
    )

    porcentaje_empresa_default = models.DecimalField(
        max_digits=5,
        decimal_places=2,
    )

    def __str__(self):
        return self.nombre