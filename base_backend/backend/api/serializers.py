import json
from io import BytesIO

from PIL import Image as PILImage, ImageOps
from django.core.files.base import ContentFile
from rest_framework.response import Response
from rest_framework import serializers, status
from users.models import OwnerSite, User, Messanger, OwnerSiteMessangers, OwnerSiteRuMessangers, OwnerSiteImage, UserMessanger
from projects.models import Project, Image, Review, Comment
from users.validators import validate_password, validate_user_role, validate_icon
from djoser.serializers import UserCreateSerializer as BaseUserCreateSerializer
from djoser.serializers import SetPasswordSerializer, PasswordResetConfirmRetypeSerializer
from djoser.serializers import UserSerializer as BaseUserSerializer
from easy_thumbnails.templatetags.thumbnail import thumbnail_url
from django.shortcuts import get_object_or_404
from django.core.exceptions import ValidationError


project_limit_fotos = 6


class ThumbnailSerializer(serializers.ImageField):
    def __init__(self, alias_name, **kwargs):
        self.alias_name = alias_name
        super().__init__(**kwargs)

    def to_representation(self, instance):
        if instance:
            return thumbnail_url(instance, self.alias_name)
        return None


class CompressedImageField(serializers.ImageField):
    max_dimensions = (1920, 1920)
    supported_formats = {'JPEG', 'PNG', 'WEBP'}

    def to_internal_value(self, data):
        image_file = super().to_internal_value(data)

        with PILImage.open(image_file) as source:
            image_format = source.format
            if image_format not in self.supported_formats:
                image_file.seek(0)
                return image_file

            image = ImageOps.exif_transpose(source)
            image.thumbnail(self.max_dimensions, PILImage.Resampling.LANCZOS)

            if image_format == 'JPEG' and image.mode not in ('RGB', 'L'):
                image = image.convert('RGB')

            output = BytesIO()
            save_options = {'optimize': True}
            if image_format in ('JPEG', 'WEBP'):
                save_options['quality'] = 85
            if image_format == 'JPEG':
                save_options['progressive'] = True

            image.save(output, format=image_format, **save_options)
            return ContentFile(output.getvalue(), name=image_file.name)


class UserMessangerSerializer(serializers.ModelSerializer):

    class Meta:
        model = UserMessanger
        fields = '__all__'


class UserShowSerializer(serializers.ModelSerializer):
    messangers = UserMessangerSerializer(many=True, read_only=True)
    existing_image = ThumbnailSerializer(
        alias_name='medium', source='user_image', read_only=True)
    small_thumbnail = ThumbnailSerializer(
        alias_name='small', source='user_image', read_only=True)
    vertical_thumbnail = ThumbnailSerializer(
        alias_name='vertical', source='user_image', read_only=True)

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
            'role',
            'existing_image',
            'small_thumbnail',
            'vertical_thumbnail',
            'messangers'
        )


class UserShortListShowSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = (
            'id',
            'username',
            'first_name',
            'last_name',
            'role',
        )


class CurrentUserSerializer(BaseUserSerializer):
    update_messangers = serializers.ListField(
        child=serializers.JSONField(),
        write_only=True,
        required=False
    )
    user_image = serializers.ImageField(
        max_length=100000, allow_empty_file=True, use_url=False, write_only=True, required=False)
    messangers = UserMessangerSerializer(many=True, read_only=True)
    existing_image = ThumbnailSerializer(
        alias_name='medium', source='user_image', read_only=True)
    small_thumbnail = ThumbnailSerializer(
        alias_name='small', source='user_image', read_only=True)
    vertical_thumbnail = ThumbnailSerializer(
        alias_name='vertical', source='user_image', read_only=True)
    del_image = serializers.JSONField(write_only=True, required=True)

    class Meta(BaseUserSerializer.Meta):
        model = User
        fields = (
            'id',
            'email',
            'username',
            'is_superuser',
            'is_staff',
            'role', 'first_name',
            'last_name',
            'phone',
            'existing_image',
            'small_thumbnail',
            'vertical_thumbnail',
            'messangers',
            'update_messangers',
            'user_image',
            'del_image'
        )

    def validate(self, attrs):
        messangers_data = attrs.get('update_messangers', [])
        if (messangers_data):
            messanger_links = []
            for messanger in messangers_data:
                messanger_json = json.loads(messanger)
                validate_icon(messanger_json['icon'])
                if messanger_json['link'] in messanger_links:
                    raise serializers.ValidationError(
                        'Duplicate messanger link found.')
                messanger_links.append(messanger_json['link'])
                if UserMessanger.objects.filter(link=messanger_json['link'], user=self.context['request'].user).exists():
                    pass
                elif UserMessanger.objects.filter(link=messanger_json['link']):
                    raise serializers.ValidationError(
                        'Messanger with these link already exists.')
        return attrs

    def update(self, instance, validated_data):
        instance.messangers.all().delete()
        user_image = validated_data.get('user_image')
        messangers_data = validated_data.pop('update_messangers', [])
        del_image = validated_data.pop('del_image')
        if del_image and not user_image:
            instance.user_image.delete()
        if (messangers_data):
            for messanger in messangers_data:
                messanger_json = json.loads(messanger)
                UserMessanger.objects.create(user=instance, **messanger_json)
        instance = super().update(instance, validated_data)
        return instance


class UserCreateSerializer(BaseUserCreateSerializer):
    messangers = serializers.ListField(
        child=serializers.JSONField(),
        write_only=True,
        required=False
    )
    user_image = serializers.ImageField(
        max_length=100000, allow_empty_file=True, use_url=False, write_only=True, required=False)
    existing_image = ThumbnailSerializer(
        alias_name='medium', source='user_image', read_only=True)
    vertical_thumbnail = ThumbnailSerializer(
        alias_name='vertical', source='user_image', read_only=True)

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
            'role',
            'user_image',
            'existing_image',
            'vertical_thumbnail',
            'messangers',
        )

    def validate_role(self, value):
        validate_user_role(value)
        return value

    def validate_password(self, value):
        validate_password(value)
        return value

    def validate(self, attrs):
        messangers_data = attrs.get('messangers', [])
        if (messangers_data):
            messanger_links = []
            for messanger in messangers_data:
                messanger_json = json.loads(messanger)
                validate_icon(messanger_json['icon'])
                if messanger_json['link'] in messanger_links:
                    raise serializers.ValidationError(
                        'Duplicate messanger link found.')
                messanger_links.append(messanger_json['link'])
                if UserMessanger.objects.filter(link=messanger_json['link']).exists():
                    raise serializers.ValidationError(
                        'Messanger with these link already exists.')
        return attrs

    def create(self, validated_data):
        if (validated_data['role'] == 'admin'):
            validated_data['is_superuser'] = True
            validated_data['is_staff'] = True
        messangers_data = validated_data.pop('messangers', [])
        user = super().create(validated_data)
        if (messangers_data):
            for messanger in messangers_data:
                messanger_json = json.loads(messanger)
                UserMessanger.objects.create(user=user, **messanger_json)
        return user


class MessangerSerializer(serializers.ModelSerializer):
    id = serializers.CharField(validators=[])

    class Meta:
        model = Messanger
        fields = '__all__'


class ImageShowSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()
    small_thumbnail = ThumbnailSerializer(
        alias_name='small', source='image', read_only=True)
    vertical_thumbnail = ThumbnailSerializer(
        alias_name='vertical', source='image', read_only=True)
    medium_thumbnail = ThumbnailSerializer(
        alias_name='medium', source='image', read_only=True)
    large_thumbnail = ThumbnailSerializer(
        alias_name='large', source='image', read_only=True)
    fullscreen_thumbnail = ThumbnailSerializer(
        alias_name='fullscreen', source='image', read_only=True)

    class Meta:
        model = Image
        fields = ('id', 'image_url', 'small_thumbnail', 'vertical_thumbnail',
                  'medium_thumbnail', 'large_thumbnail', 'fullscreen_thumbnail')

    def get_image_url(self, obj):
        return obj.image.url


class OwnerSiteImageShowSerializer(ImageShowSerializer):
    class Meta:
        model = OwnerSiteImage
        fields = ('id', 'image_url', 'small_thumbnail', 'vertical_thumbnail',
                  'medium_thumbnail', 'large_thumbnail', 'fullscreen_thumbnail', 'orientation')


class OwnerSiteSerializer(serializers.ModelSerializer):
    user = UserShowSerializer()
    messangers = MessangerSerializer(many=True,)
    ru_messangers = MessangerSerializer(many=True,)
    images = OwnerSiteImageShowSerializer(many=True, read_only=True)

    class Meta:
        model = OwnerSite
        fields = '__all__'


class UpdateUserForUpdateOwnerSiteSerializer(serializers.ModelSerializer):
    username = serializers.CharField(validators=[])
    email = serializers.CharField(validators=[])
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


class UpdateOwnerSiteSerializer(serializers.ModelSerializer):
    user = UpdateUserForUpdateOwnerSiteSerializer()
    messangers = MessangerSerializer(many=True,)
    ru_messangers = MessangerSerializer(many=True,)
    images = OwnerSiteImageShowSerializer(many=True, read_only=True)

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
        user_for_update = get_object_or_404(User, id=user.get('id'))
        super().update(user_for_update, user)
        messangers = validated_data.pop('messangers')
        ru_messangers = validated_data.pop('ru_messangers')
        instance.messangers.clear()
        instance.ru_messangers.clear()
        Messanger.objects.all().delete()
        if (messangers):
            self.messangers_bulk_create(instance, messangers)
        if (ru_messangers):
            self.ru_messangers_bulk_create(instance, ru_messangers)
        instance = super().update(instance, validated_data)
        return instance


class ProjectCreateSerializer(serializers.ModelSerializer):
    author = UserShowSerializer(
        read_only=True
    )

    images = serializers.ListField(
        child=CompressedImageField(
            max_length=100000, allow_empty_file=False, use_url=False),
        write_only=True,
        required=False
    )

    images_for_delete = serializers.ListField(
        child=serializers.IntegerField(),
        write_only=True,
        required=False
    )

    class Meta:
        model = Project
        fields = (
            'id',
            'title',
            'description',
            'images',
            'images_for_delete',
            'author',
            'show_contacts',
            'bio',
            'instructor_category',
            'experience',
            'riding_type',
            'region')

    def validate(self, data):
        request = self.context['request']
        author = request.user
        author_projects = Project.objects.filter(author=author)
        if (
            request.method == 'POST'
            and len(data.get('images', [])) > project_limit_fotos
        ):
            raise serializers.ValidationError(
                f"Max fotos - ({project_limit_fotos}) for post.")
        if (
            request.method == 'PATCH'
            and (len(data.get('images', []))
                 + Image.objects.filter(project=author_projects[0]).count()
                 - len(data.get('images_for_delete', []))) > project_limit_fotos
        ):
            raise serializers.ValidationError(
                f"Max fotos - ({project_limit_fotos}) for post.")
        if (
            request.method == 'POST'
            and author_projects.exists()
        ):
            raise ValidationError('User can only have one post.')
        return data

    def create(self, validated_data):
        if 'images' in validated_data:
            images_data = validated_data.pop('images')
        else:
            images_data = []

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


class ProjectShowSerializer(serializers.ModelSerializer):
    images = ImageShowSerializer(many=True, read_only=True)
    author = UserShowSerializer(read_only=True)
    rating = serializers.IntegerField(
        source='reviews__score__avg', read_only=True, default=0
    )

    class Meta:
        model = Project
        fields = (
            'id',
            'title',
            'description',
            'images',
            'author',
            'show_contacts',
            'bio',
            'instructor_category',
            'experience',
            'rating',
            'riding_type',
            'region'
        )


class OwnerSiteImageCreateSerializer(serializers.ModelSerializer):
    images = serializers.ListField(
        child=serializers.ImageField(
            max_length=100000, allow_empty_file=False, use_url=False),
        write_only=True,
        required=False
    )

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
        fields = ('owner_id', 'images', 'images_for_delete', 'orientation')

    def create(self, validated_data):

        owner_id = validated_data.pop('owner_id')
        owner = get_object_or_404(OwnerSite, id=owner_id)
        orientation = validated_data.get('orientation')

        if 'images' in validated_data:
            images_data = validated_data.pop('images')
        else:
            images_data = []

        if 'images_for_delete' in validated_data:
            images_for_delete = validated_data.pop('images_for_delete')
        else:
            images_for_delete = []

        for image_file in images_data:
            OwnerSiteImage.objects.create(
                owner=owner, image=image_file, orientation=orientation)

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


class ReviewSerializer(serializers.ModelSerializer):
    project = serializers.SlugRelatedField(
        slug_field='id',
        read_only=True
    )
    author = UserShortListShowSerializer(
        read_only=True
    )

    def validate_score(self, value):
        if 0 > value >= 10:
            raise serializers.ValidationError(
                'Оценка может быть только от 1 до 10'
            )
        return value

    def validate(self, data):
        request = self.context['request']
        author = request.user
        project_id = self.context.get('view').kwargs.get('project_id')
        project = get_object_or_404(Project, pk=project_id)
        if (
            request.method == 'POST'
            and Review.objects.filter(project=project, author=author).exists()
        ):
            raise ValidationError('Можно оставить только один отзыв')
        return data

    class Meta:
        fields = '__all__'
        model = Review


class CommentSerializer(serializers.ModelSerializer):
    review = serializers.SlugRelatedField(
        slug_field='text',
        read_only=True
    )
    author = UserShortListShowSerializer(
        read_only=True
    )

    class Meta:
        fields = '__all__'
        model = Comment
