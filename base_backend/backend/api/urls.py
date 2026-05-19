from rest_framework.routers import DefaultRouter
from django.urls import include, path

from .views import (OwnerSiteViewSet,
                    ProjectsViewSet,
                    OwnerImagesViesSet,
                    UserMessangerViewSet,
                    ReviewViewSet,
                    CommentViewSet
                    )

app_name = 'api'

router = DefaultRouter()
router.register('owner', OwnerSiteViewSet)
router.register('projects', ProjectsViewSet)
router.register('owner-images', OwnerImagesViesSet)
router.register('user-messangers', UserMessangerViewSet)
router.register(
    r'projects/(?P<project_id>\d+)/reviews',
    ReviewViewSet,
    basename='reviews'
)
router.register(
    r'projects/(?P<project_id>\d+)/reviews/(?P<review_id>\d+)/comments',
    CommentViewSet,
    basename='comments'
)

urlpatterns = [
    path('', include(router.urls)),
]