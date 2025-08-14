from rest_framework import generics
from rest_framework.response import Response
from django.shortcuts import get_object_or_404, redirect
from app.models import URL
from app.serializers import URLSerializer

class CreateShortURL(generics.CreateAPIView):
    queryset = URL.objects.all()
    serializer_class = URLSerializer

class RedirectShortURL(generics.GenericAPIView):
    def get(self, request, short_code):
        url_obj = get_object_or_404(URL, short_code=short_code)
        return redirect(url_obj.long_url)
