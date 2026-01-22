from django.db import models
from django.contrib.auth.models import AbstractUser


# custom user model that extends the built-in AbstractUser allowing for additional fields
class User(AbstractUser):
    email = models.EmailField(unique=True)
    bio = models.TextField()
    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["username"]

    def __str__(self):
        return self.username
