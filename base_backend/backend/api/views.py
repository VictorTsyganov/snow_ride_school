from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django_filters import rest_framework as filters
from users.models import OwnerSite, User, OwnerSiteImage, UserMessanger
from projects.models import Project
from .serializers import (
    OwnerSiteSerializer,
    ProjectCreateSerializer,
    ProjectShowSerializer,
    UpdateOwnerSiteSerializer,
    OwnerSiteImageCreateSerializer,
    UserMessangerSerializer
)
from djoser.views import UserViewSet as DjoserUserViewSet
from .permissions import StaffOrReadOnly, AuthorOrStaffOrReadOnly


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


class FilterProjects(filters.FilterSet):
    author_first_name = filters.CharFilter(
        field_name='author__first_name', lookup_expr='icontains')
    author_last_name = filters.CharFilter(
        field_name='author__last_name', lookup_expr='icontains')
    author_role = filters.CharFilter(
        field_name='author__role', lookup_expr='exact')
    riding_type = filters.CharFilter(
        field_name='riding_type', lookup_expr='exact')
    region = filters.CharFilter(
        field_name='region', lookup_expr='icontains')

    class Meta:
        model = Project
        fields = ['author_first_name', 'author_last_name', 'author_role', 'region', 'riding_type']


class ProjectsViewSet(viewsets.ModelViewSet):
    """ Projects site info."""

    queryset = Project.objects.all()
    permission_classes = (AuthorOrStaffOrReadOnly, )
    filter_backends = (filters.DjangoFilterBackend,)
    filterset_class = FilterProjects

    def get_serializer_class(self):
        if (self.request.method == 'POST'
                or self.request.method == 'PATCH'):
            return ProjectCreateSerializer
        return ProjectShowSerializer
    
    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

    @action(
        detail=False,
        methods=['get', 'patch', 'delete'],
        url_path='my_project',
        permission_classes=(permissions.IsAuthenticated,),
    )
    def my_project(self, request):
        instance = request.user
        project = instance.projects.first()
        if request.method == 'GET':
            if not project:
                return Response(status=status.HTTP_204_NO_CONTENT)
            serializer = self.get_serializer(project)
            return Response(serializer.data)
        if request.method == "PATCH":
            serializer = self.get_serializer(
                instance,
                request.data,
                partial=True
            )
            serializer.is_valid(raise_exception=True)
            serializer.save(role=instance.role, partial=True)
            return Response(serializer.data)
        return Response(status=status.HTTP_405_METHOD_NOT_ALLOWED)


class OwnerImagesViesSet(viewsets.ModelViewSet):
    """ Images site info."""

    queryset = OwnerSiteImage.objects.all()
    http_method_names = ['post']
    serializer_class = OwnerSiteImageCreateSerializer


class UserMessangerViewSet(viewsets.ModelViewSet):
    """ User messanger info."""

    queryset = UserMessanger.objects.all()
    permission_classes = (permissions.AllowAny, )
    http_method_names = ['post']
    serializer_class = UserMessangerSerializer
