from rest_framework import viewsets
from users.models import OwnerSite, User, OwnerSiteImage
from projects.models import Project
from .serializers import (
    OwnerSiteSerializer,
    ProjectCreateSerializer,
    ProjectShowSerializer,
    UpdateOwnerSiteSerializer,
    ImageOwnerSiteCreateSerializer
)
from djoser.views import UserViewSet as DjoserUserViewSet
from .permissions import StaffOrReadOnly


class OwnerSiteViewSet(viewsets.ModelViewSet):
    """ Owner site info."""

    queryset = OwnerSite.objects.all()
    permission_classes = (StaffOrReadOnly, )
    http_method_names = ['get', 'patch']

    def get_serializer_class(self):
        if (self.request.method == 'PATCH'):
            return UpdateOwnerSiteSerializer
        return OwnerSiteSerializer


class UserViewSet(DjoserUserViewSet):
    """ User site info."""

    queryset = User.objects.all()
    permission_classes = (StaffOrReadOnly, )


class ProjectsViewSet(viewsets.ModelViewSet):
    """ Projects site info."""

    queryset = Project.objects.all()
    permission_classes = (StaffOrReadOnly, )

    def get_serializer_class(self):
        if (self.request.method == 'POST'
                or self.request.method == 'PATCH'):
            return ProjectCreateSerializer
        return ProjectShowSerializer


class ImagesViesSet(viewsets.ModelViewSet):
    """ Images site info."""

    queryset = OwnerSiteImage.objects.all()
    http_method_names = ['post']
    serializer_class = ImageOwnerSiteCreateSerializer
