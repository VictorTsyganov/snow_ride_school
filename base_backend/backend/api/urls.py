from rest_framework.routers import DefaultRouter
from django.urls import include, path

from .views import (OwnerSiteViewSet, ProjectsViewSet, ImagesViesSet)

app_name = 'api'

router = DefaultRouter()
router.register('owner', OwnerSiteViewSet)
router.register('projects', ProjectsViewSet)
router.register('owner-images', ImagesViesSet)

urlpatterns = [
    path('', include(router.urls)),
]