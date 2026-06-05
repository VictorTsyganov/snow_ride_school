from django.contrib import admin

# Register your models here.
from .models import OwnerSite, Messanger, OwnerSiteImage, User, OwnerSiteMessangers, OwnerSiteRuMessangers, UserMessanger

admin.site.register(User)
admin.site.register(OwnerSite)
admin.site.register(Messanger)
admin.site.register(OwnerSiteMessangers)
admin.site.register(OwnerSiteRuMessangers)
admin.site.register(UserMessanger)
admin.site.register(OwnerSiteImage)