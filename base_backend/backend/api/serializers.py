from rest_framework.response import Response
from rest_framework import serializers, status
from users.models import OwnerSite, User, Messanger, OwnerSiteMessangers, OwnerSiteRuMessangers, OwnerSiteImage
from projects.models import Project, Image
from users.validators import validate_password
from djoser.serializers import UserCreateSerializer as BaseUserCreateSerializer
from djoser.serializers import SetPasswordSerializer, PasswordResetConfirmRetypeSerializer
from easy_thumbnails.templatetags.thumbnail import thumbnail_url
from django.shortcuts import get_object_or_404


class UserOwnerSiteSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = (
            'id',
            'username',
            'email',
            'phone',
            'first_name',
            'last_name',
            'ru_first_name',
            'ru_last_name',
            'role'
        )


class MessangerSerializer(serializers.ModelSerializer):

    id = serializers.CharField(validators=[])

    class Meta:
        model = Messanger
        fields = '__all__'


class ThumbnailSerializer(serializers.ImageField):
    def __init__(self, alias_name, **kwargs):
        self.alias_name = alias_name
        super().__init__(**kwargs)

    def to_representation(self, instance):
        if instance:
            return thumbnail_url(instance, self.alias_name)
        return None


class ImageShowOwnerSiteSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()
    small_thumbnail = ThumbnailSerializer(alias_name='small', source='image', read_only=True)
    medium_thumbnail = ThumbnailSerializer(alias_name='medium', source='image', read_only=True)
    large_thumbnail = ThumbnailSerializer(alias_name='large', source='image', read_only=True)
    fullscreen_thumbnail = ThumbnailSerializer(alias_name='fullscreen', source='image', read_only=True)

    class Meta:
        model = Image
        fields = ('id', 'image_url', 'small_thumbnail', 'medium_thumbnail','large_thumbnail', 'fullscreen_thumbnail')

    def get_image_url(self, obj):
        return obj.image.url


class OwnerSiteSerializer(serializers.ModelSerializer):

    user = UserOwnerSiteSerializer()
    messangers = MessangerSerializer(many=True,)
    ru_messangers = MessangerSerializer(many=True,)
    images = ImageShowOwnerSiteSerializer(many=True, read_only=True)

    class Meta:
        model = OwnerSite
        fields = '__all__'


class UserOwnerSiteUpdateializer(serializers.ModelSerializer):

    username = serializers.CharField(validators=[])
    id = serializers.CharField(validators=[])

    class Meta:
        model = User
        fields = (
            'id',
            'username',
            'email',
            'phone',
            'first_name',
            'last_name',
            'ru_first_name',
            'ru_last_name',
            'role'
        )


class NewUserOwnerSiteCreateSerializer(BaseUserCreateSerializer):
    class Meta:
        model = User
        fields = (
            'id',
            'username',
            'email',
            'phone',
            'first_name',
            'last_name',
            'ru_first_name',
            'ru_last_name',
            'password',
            'role'
        )

    def validate_password(self, value):
        validate_password(value)
        return value
    
    def create(self, validated_data):
        if (validated_data['role'] == 'admin'):
            validated_data['is_superuser'] = True
            validated_data['is_staff'] = True
        user = super().create(validated_data)
        return user
      

class UpdateOwnerSiteSerializer(serializers.ModelSerializer):

    user = UserOwnerSiteUpdateializer()
    messangers = MessangerSerializer(many=True,)
    ru_messangers = MessangerSerializer(many=True,)

    class Meta:
        model = OwnerSite
        fields = '__all__'

    def messangers_bulk_create(self, owner, messangers):
        ing_objs = []
        for messanger in messangers:
            new_messanger = Messanger.objects.create(**messanger)
            ing_objs.append(
                OwnerSiteMessangers(
                    ownersite_id=owner, messanger_id=new_messanger
                )
            )
        return OwnerSiteMessangers.objects.bulk_create(ing_objs)

    def ru_messangers_bulk_create(self, owner, messangers):
        ing_objs = []
        for messanger in messangers:
            new_messanger = Messanger.objects.create(**messanger)
            ing_objs.append(
                OwnerSiteRuMessangers(
                    ownersite_id=owner, messanger_id=new_messanger
                )
            )
        return OwnerSiteRuMessangers.objects.bulk_create(ing_objs)
    
    def update(self, instance, validated_data):
        user = validated_data.pop('user')
        user_for_update = get_object_or_404(User, id = user.get('id'))
        super().update(user_for_update, user)
        messangers = validated_data.pop('messangers')
        ru_messangers = validated_data.pop('ru_messangers')
        instance.messangers.clear()
        instance.ru_messangers.clear()
        Messanger.objects.all().delete()
        if(messangers):
            self.messangers_bulk_create(instance, messangers)
        if(ru_messangers):
            self.ru_messangers_bulk_create(instance, ru_messangers)
        instance = super().update(instance, validated_data)
        return instance


class ImageCreateSerializer(serializers.ModelSerializer):
    small_thumbnail = ThumbnailSerializer(alias_name='small', source='image', read_only=True)

    class Meta:
        model = Image
        fields = ('id', 'image', 'small_thumbnail')


class ProjectCreateSerializer(serializers.ModelSerializer):
    images = serializers.ListField(
        child=serializers.ImageField(
            max_length=100000, allow_empty_file=False, use_url=False),
        write_only=True
    )

    existing_images = ImageCreateSerializer(
        source='images', many=True, read_only=True)
    
    images_for_delete = serializers.ListField(
        child=serializers.IntegerField(),
        write_only=True,
        required=False
    )

    class Meta:
        model = Project
        fields = ('id', 'title', 'description', 'images', 'existing_images', 'images_for_delete')

    def create(self, validated_data):

        images_data = validated_data.pop('images')

        project = Project.objects.create(**validated_data)

        for image_file in images_data:
            Image.objects.create(project=project, image=image_file)

        return project
    
    def update(self, instance, validated_data):
        if 'images' in validated_data:
            images_data = validated_data.pop('images')
        else:
            images_data = []

        if 'images_for_delete' in validated_data:
            images_for_delete = validated_data.pop('images_for_delete')
        else: 
            images_for_delete = []

        for image_file in images_data:
            Image.objects.create(project=instance, image=image_file)

        for image_id in images_for_delete:
            Image.objects.filter(id=image_id).delete()

        return super().update(instance, validated_data)

class ImageShowSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()
    small_thumbnail = ThumbnailSerializer(alias_name='small', source='image', read_only=True)
    medium_thumbnail = ThumbnailSerializer(alias_name='medium', source='image', read_only=True)
    large_thumbnail = ThumbnailSerializer(alias_name='large', source='image', read_only=True)
    fullscreen_thumbnail = ThumbnailSerializer(alias_name='fullscreen', source='image', read_only=True)

    class Meta:
        model = Image
        fields = ('id', 'image_url', 'small_thumbnail', 'medium_thumbnail','large_thumbnail', 'fullscreen_thumbnail')

    def get_image_url(self, obj):
        return obj.image.url


class ProjectShowSerializer(serializers.ModelSerializer):

    images = ImageShowSerializer(many=True, read_only=True)

    class Meta:
        model = Project
        fields = ('id', 'title', 'description', 'images')


class ImageOwnerSiteCreateSerializer(serializers.ModelSerializer):
    images = serializers.ListField(
        child=serializers.ImageField(
            max_length=100000, allow_empty_file=False, use_url=False),
        write_only=True,
        required=False
    )

    existing_images = ImageCreateSerializer(
        source='images', many=True, read_only=True)
    
    images_for_delete = serializers.ListField(
        child=serializers.IntegerField(),
        write_only=True,
        required=False
    )

    owner_id = serializers.CharField(
        write_only=True,
        validators=[]
    )

    class Meta:
        model = OwnerSiteImage
        fields = ('owner_id', 'images', 'existing_images', 'images_for_delete')

    def create(self, validated_data):

        owner_id = validated_data.pop('owner_id')
        owner = get_object_or_404(OwnerSite, id=owner_id)

        if 'images' in validated_data:
            images_data = validated_data.pop('images')
        else:
            images_data = []

        if 'images_for_delete' in validated_data:
            images_for_delete = validated_data.pop('images_for_delete')
        else: 
            images_for_delete = []

        for image_file in images_data:
            OwnerSiteImage.objects.create(owner=owner, image=image_file)
        
        for image_id in images_for_delete:
            OwnerSiteImage.objects.filter(id=image_id).delete()

        return Response(status=status.HTTP_201_CREATED)

class CustomSetPasswordSerializer(SetPasswordSerializer):

    def validate(self, value):
        validate_password(value['new_password'])
        return value

class CustomPasswordResetConfirmRetypeSerializer(PasswordResetConfirmRetypeSerializer):
    
    def validate_new_password(self, value):
        validate_password(value)
        return value