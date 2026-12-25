import os

from django.contrib.auth.models import AbstractUser
from django.db import models
from phonenumber_field.modelfields import PhoneNumberField
from easy_thumbnails.fields import ThumbnailerImageField

from .validators import validate_password

# Create your models here.
class User(AbstractUser):
    """Model user."""

    USER = 'user'
    ADMIN = 'admin'
    RIDER = 'rider'
    INSTRUCTOR = 'instructor'

    USER_ROLES = (
        (USER, 'Пользователь'),
        (ADMIN, 'Администратор'),
        (RIDER, 'Райдер'),
        (INSTRUCTOR, 'Инструктор'),
    )

    username = models.CharField(
        verbose_name='user_name',
        max_length=150,
        unique=True,
    )
    email = models.EmailField(
        verbose_name='email_address',
        max_length=254,
        unique=True
    )
    phone = PhoneNumberField(
        verbose_name='phone_number',
        region='RU',
        blank=True,
        null=True
    )
    first_name = models.CharField(
        verbose_name='first_name',
        max_length=150
    )
    last_name = models.CharField(
        verbose_name='last_name',
        max_length=150
    )
    ru_first_name = models.CharField(
        verbose_name='ru_first_name',
        max_length=150,
        blank=True,
        null=True
    )
    ru_last_name = models.CharField(
        verbose_name='ru_last_name',
        max_length=150,
        blank=True,
        null=True
    )
    password = models.CharField(
        verbose_name='password',
        max_length=128,
        validators=(validate_password,)
    )
    role = models.CharField(
        verbose_name='role',
        max_length=20,
        choices=USER_ROLES,
        default=USER,
        blank=True
    )
    user_image = ThumbnailerImageField(
        verbose_name='user_image',
        upload_to='users_images/',
        blank=True,
        null=True,
    )

    def delete(self, *args, **kwargs):
        if self.user_image:
            if os.path.isfile(self.user_image.path):
                os.remove(self.user_image.path)
        super(User, self).delete(*args, **kwargs)

    class Meta:
        ordering = ('id',)
        verbose_name = 'user'
        verbose_name_plural = 'user'

    def __str__(self):
        return self.username

    @property
    def is_admin(self):
        return (
            self.role == self.ADMIN
            or self.is_superuser
            or self.is_staff
        )

class UserMessanger(models.Model):
    """Model user messanger."""

    TELEGRAM = 'pi pi-telegram'
    WHATSAPP = 'pi pi-whatsapp'
    INSTAGRAM = 'pi pi-instagram'
    CUSTOM = 'pi pi-send'

    USER_MESSENGER_ICONS = (
        (TELEGRAM, 'Telegram'),
        (WHATSAPP, 'WhatsApp'),
        (INSTAGRAM, 'Instagram'),
        (CUSTOM, 'Custom'),
    )

    messanger_name = models.CharField(
        verbose_name='user_messanger_name',
        max_length=50,
    )

    icon = models.CharField(
        verbose_name='user_messanger_icon',
        max_length=50,
        choices=USER_MESSENGER_ICONS,
        default=CUSTOM,
    )
    link = models.URLField(
        verbose_name='user_messanger_link',
        max_length=200,
        unique=True
    )
    info = models.TextField(
        verbose_name='user_messanger_info',
        blank=True,
        null=True
    )
    ru_info = models.TextField(
        verbose_name='ru_user_messanger_info',
        blank=True,
        null=True
    )
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='messangers',
        verbose_name='user_messangers'
    )
    class Meta:
        ordering = ('-id',)
        verbose_name = 'user messanger'
        verbose_name_plural = 'user messanger'

    def __str__(self):
        return self.messanger_name

class Messanger(models.Model):
    """Model messanger."""

    messanger_name = models.CharField(
        verbose_name='messanger_name',
        max_length=50,
    )

    icon = models.CharField(
        verbose_name='icon_name',
        max_length=50,
    )
    link = models.URLField(
        verbose_name='messanger_link',
        max_length=200,
    )
    info = models.TextField(
        verbose_name='info',
        blank=True,
        null=True
    )
    class Meta:
        ordering = ('id',)
        verbose_name = 'messanger'
        verbose_name_plural = 'messanger'

    def __str__(self):
        return self.messanger_name

class OwnerSite(models.Model):
    """Model ownwer site."""

    user = models.ForeignKey(
        User,
        verbose_name='user',
        related_name='users',
        on_delete=models.SET_NULL,
        blank=True,
        null=True,
    )    

    label = models.CharField(
        verbose_name='en_site_label',
        max_length=50
    )
    ru_label = models.CharField(
        verbose_name='ru_site_label',
        max_length=50,
        blank=True,
        null=True
    )
    messangers = models.ManyToManyField(
        Messanger,
        verbose_name='messangers',
        blank=True,
        related_name='owner_site_messangers',
        through='OwnerSiteMessangers'
    )
    ru_messangers = models.ManyToManyField(
        Messanger,
        verbose_name='ru_messangers',
        blank=True,
        related_name='owner_site_ru_messangers',
        through='OwnerSiteRuMessangers'
    )

    class Meta:
        verbose_name = 'owner_site'
        verbose_name_plural = 'owner_sites'

    def __str__(self):
        return self.label


class OwnerSiteMessangers(models.Model):
    """Model ownwer site messangers."""

    ownersite_id = models.ForeignKey(
        OwnerSite,
        on_delete=models.PROTECT
    )

    messanger_id = models.ForeignKey(
        Messanger,
        on_delete=models.CASCADE
    )

    class Meta:
        verbose_name = 'owner_messangeer'
        verbose_name_plural = 'owner_messangeer'

    def __str__(self):
        return (f'owner {self.ownersite_id.label}'
                f' messanger {self.messanger_id.messanger_name}')


class OwnerSiteRuMessangers(models.Model):
    """Model ownwer site messangers."""

    ownersite_id = models.ForeignKey(
        OwnerSite,
        on_delete=models.PROTECT
    )

    messanger_id = models.ForeignKey(
        Messanger,
        on_delete=models.CASCADE
    )

    class Meta:
        verbose_name = 'owner_ru_messangeer'
        verbose_name_plural = 'owner_ru_messangeer'

    def __str__(self):
        return (f'owner {self.ownersite_id.label}'
                f' messanger {self.messanger_id.messanger_name}')


class OwnerSiteImage(models.Model):
    """Model ownwer site image."""

    HORIZONTAL = 'horizontal'
    VERTICAL = 'vertical'

    ORIENTATIONS = {
        (HORIZONTAL, 'Горизонтальная'),
        (VERTICAL, 'Вертикальная'),
    }
    
    image = ThumbnailerImageField(
        verbose_name='owner_image',
        upload_to='owner_images/',
        blank=True,
        null=True,
    )
    pub_date = models.DateTimeField(
        verbose_name='date',
        auto_now_add=True
    )
    orientation = models.CharField(
        verbose_name='image_orientation',
        max_length=50,
        choices=ORIENTATIONS,
        default=HORIZONTAL,
    )
    owner = models.ForeignKey(
        OwnerSite,
        on_delete=models.CASCADE,
        related_name='images',
        verbose_name='owner_image',
        blank=True,
        null=True,
    )
    
    def delete(self, *args, **kwargs):
        if self.image:
            if os.path.isfile(self.image.path):
                os.remove(self.image.path)
        super(OwnerSiteImage, self).delete(*args, **kwargs)

    def __str__(self):
        return f'owner_image {self.owner} {self.image}.'

    class Meta:
        ordering = ('-pub_date',)