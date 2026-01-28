import os
from django.db import models
from easy_thumbnails.fields import ThumbnailerImageField


class Project(models.Model):
    title = models.CharField(
        max_length=200,
        verbose_name='project_title'
    )

    description = models.TextField(
        verbose_name='project_description'
    )

    class Meta:
        ordering = ('-id',)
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
