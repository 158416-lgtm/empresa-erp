from django.contrib import admin
from django.urls import path
from django.http import JsonResponse

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

def test_api(request):
    return JsonResponse({
        "message": "ERP funcionando correctamente"
    })

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/test/', test_api),

    path('api/token/', TokenObtainPairView.as_view()),
    path('api/token/refresh/', TokenRefreshView.as_view()),
]