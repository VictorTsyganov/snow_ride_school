from django.contrib import admin

# Register your models here.
from .models import OwnerSite, Messanger, User, OwnerSiteMessangers, OwnerSiteRuMessangers

admin.site.register(User)
admin.site.register(OwnerSite)
admin.site.register(Messanger)
admin.site.register(OwnerSiteMessangers)
admin.site.register(OwnerSiteRuMessangers)