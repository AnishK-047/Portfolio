from django.contrib import admin
from .models import JobInvite
from .models import Project

admin.site.register(Project)
admin.site.register(JobInvite)