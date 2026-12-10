
from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):

    ROLE_CHOICES = [
        ("admin", "Hospital Admin"),
        ("doctor", "Doctor"),
        ("receptionist", "Receptionist"),
        ("staff", "Hospital Staff"),
    ]

    email = models.EmailField(unique=True)

    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES,
        default="staff"
    )

    def __str__(self):
        return self.email
