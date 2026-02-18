from rest_framework.routers import DefaultRouter
from django.urls import include, path

from .views import (OwnerSiteViewSet, ProjectsViewSet, OwnerImagesViesSet, UserMessangerViewSet)

app_name = 'api'

router = DefaultRouter()
router.register('owner', OwnerSiteViewSet)
router.register('projects', ProjectsViewSet)
router.register('owner-images', OwnerImagesViesSet)
router.register('user-messangers', UserMessangerViewSet)

urlpatterns = [
    path('', include(router.urls)),
]