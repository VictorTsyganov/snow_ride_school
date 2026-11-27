import os
from django.db import models
from users.models import User
from easy_thumbnails.fields import ThumbnailerImageField
from django.core.validators import MaxValueValidator, MinValueValidator


class Project(models.Model):
    """Model project."""

    SNOWBOARDER = 'snowboarder'
    SKIER = 'skier'
    BOTH = 'both'

    RIDING_TYPES = (
        (SNOWBOARDER, 'Сноубордист'),
        (SKIER, 'Лыжник'),
        (BOTH, 'Оба варианта'),
    )

    author = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        verbose_name='автор',
        related_name='projects',
        unique=True,
    )

    title = models.CharField(
        max_length=200,
        verbose_name='project_title'
    )

    description = models.TextField(
        verbose_name='project_description',
        blank=True,
        null=True,
    )

    bio = models.TextField(
        verbose_name='bio'
    )

    instructor_category = models.CharField(
        max_length=200,
        verbose_name='instructor_category',
        blank=True,
        null=True,
    )

    experience = models.IntegerField(
        verbose_name='experience',
        blank=True,
        null=True,
    )

    riding_type = models.CharField(
        verbose_name='riding_type',
        max_length=20,
        choices=RIDING_TYPES,
        default=SNOWBOARDER,
        blank=True
    )

    region = models.CharField(
        verbose_name='region',
        max_length=200,
        blank=True,
        null=True,
    )
    
    show_contacts = models.BooleanField(
        verbose_name='show_contacts',
        default=False
    )

    rating = models.IntegerField(
        verbose_name='Рейтинг',
        null=True,
        blank=True,
        default=None
    )

    class Meta:
        ordering = ('rating',)
        verbose_name = 'project'
        verbose_name_plural = 'project'

    def __str__(self):
        return self.title


class Image(models.Model):
    image = ThumbnailerImageField(
        verbose_name='pjoject_image',
        upload_to='projects_images/',
        blank=True,
        null=True,
    )
    
    pub_date = models.DateTimeField(
        verbose_name='date',
        auto_now_add=True
    )
    project = models.ForeignKey(
        Project,
        on_delete=models.CASCADE,
        related_name='images',
        verbose_name='project_image',
        blank=True,
        null=True,
    )
    
    def delete(self, *args, **kwargs):
        if self.image:
            if os.path.isfile(self.image.path):
                os.remove(self.image.path)
        super(Image, self).delete(*args, **kwargs)

    def __str__(self):
        return f'project_image {self.project} {self.image}.'

    class Meta:
        ordering = ('-pub_date',)


class Review(models.Model):
    project = models.ForeignKey(
        Project,
        on_delete=models.CASCADE,
        verbose_name='project',
        related_name='reviews'
    )
    text = models.TextField(
        verbose_name='text',
    )
    author = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        verbose_name='author',
        related_name='reviews'
    )
    score = models.IntegerField(
        verbose_name='score',
        validators=(
            MinValueValidator(1),
            MaxValueValidator(10)
        )
    )
    pub_date = models.DateTimeField(
        verbose_name='date_publication',
        auto_now_add=True,
    )

    class Meta:
        verbose_name = 'review'
        ordering = ('-pub_date', )
        constraints = [
            models.UniqueConstraint(
                fields=('project', 'author', ),
                name='unique review'
            )
        ]


class Comment(models.Model):
    review = models.ForeignKey(
        Review,
        on_delete=models.CASCADE,
        verbose_name='review',
        related_name='comments'
    )
    text = models.TextField(
        verbose_name='text',
    )
    author = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        verbose_name='author',
        related_name='comments'
    )
    pub_date = models.DateTimeField(
        verbose_name='date_publication',
        auto_now_add=True,
    )

    class Meta:
        verbose_name = 'comment'
        ordering = ('-pub_date', )