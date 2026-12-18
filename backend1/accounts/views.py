from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .serializers import RegisterSerializer

@api_view(['post'])
def register_user(request):

    serializer = RegisterSerializer(data = request.data)

    if serializer.is_valid():
        serializer.save()
        
        return Response(
            {
                "message": "User registerd successfully..!"
            },
            status = status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status = status.HTTP_400_BAD_REQUEST
    )
