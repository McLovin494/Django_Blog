from .views import (
    BlogGetPostView,
    BlogGetByIdView,
    BlogDeleteView,
    BlogUpdateView,
)
from django.urls import path

urlpatterns = [
    path("", BlogGetPostView.as_view(), name="blog_list_create"),
    path("<int:pk>/", BlogGetByIdView.as_view(), name="blog_detail"),
    path("<int:pk>/update/", BlogUpdateView.as_view(), name="blog_update"),
    path("<int:pk>/delete/", BlogDeleteView.as_view(), name="blog_delete"),
]
