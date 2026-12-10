
from django.contrib.auth import get_user_model
from rest_framework import serializers

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ["id", "name", "email", "role"]

    def get_name(self, obj):
        return obj.get_full_name() or obj.username


class RegisterSerializer(serializers.ModelSerializer):
    name = serializers.CharField(write_only=True)
    password = serializers.CharField(
        write_only=True,
        min_length=8
    )

    class Meta:
        model = User
        fields = ["name", "email", "password", "role"]

    def validate_email(self, value):
        email = value.strip().lower()

        if User.objects.filter(email__iexact=email).exists():
            raise serializers.ValidationError(
                "An account with this email already exists."
            )

        return email

    def validate_role(self, value):
        if value == "admin":
            raise serializers.ValidationError(
                "Administrator accounts must be created by an existing administrator."
            )
        return value

    def create(self, validated_data):
        name = validated_data.pop("name")
        email = validated_data.pop("email")

        user = User.objects.create_user(
            username=email,
            email=email,
            password=validated_data.pop("password"),
            first_name=name,
            role=validated_data.get("role", "staff"),
        )

        return user

 

class ProfileUpdateSerializer(serializers.ModelSerializer):
    name = serializers.CharField(
        source="first_name",
        required=False,
        allow_blank=False,
        max_length=150,
    )

    class Meta:
        model = User
        fields = ["name", "email"]

    def validate_email(self, value):
        email = value.strip().lower()

        if User.objects.filter(email__iexact=email).exclude(
            pk=self.instance.pk
        ).exists():
            raise serializers.ValidationError(
                "This email address is already registered."
            )

        return email

    def update(self, instance, validated_data):
        if "email" in validated_data:
            instance.email = validated_data["email"]
            instance.username = validated_data["email"]

        if "first_name" in validated_data:
            instance.first_name = validated_data["first_name"].strip()

        instance.save()
        return instance

