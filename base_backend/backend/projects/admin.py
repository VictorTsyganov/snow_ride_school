from django.contrib import admin

from .models import Project, Image, Review, Comment

admin.site.register(Project)
admin.site.register(Image)
admin.site.register(Review)
admin.site.register(Comment)
