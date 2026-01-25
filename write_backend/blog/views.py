from rest_framework.views import APIView
from .models import BlogPost
from rest_framework.permissions import IsAuthenticated, AllowAny
from .serializers import BlogPostSerializer
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from django.db.models import Q


class BlogGetPostView(APIView):

    def get_permissions(self):
        if self.request.method == "POST":
            return [IsAuthenticated()]
        elif self.request.method == "GET":
            return [AllowAny()]
        return super().get_permissions()

    def get(self, request):
        search = (request.query_params.get("search") or "").split("/")[0]
        print(search)
        posts = BlogPost.objects.all()
        if search:
            posts = posts.filter(
                Q(title__icontains=search) | Q(content__icontains=search)
            )
            print(posts)
        serializer = BlogPostSerializer(posts, many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer = BlogPostSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save(author=request.user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class BlogGetByIdView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, pk):
        blog_by_id = get_object_or_404(BlogPost, id=pk)
        serializer = BlogPostSerializer(blog_by_id)
        return Response(serializer.data, status=status.HTTP_200_OK)


class BlogDeleteView(APIView):
    def delete(self, request, pk):
        blog_to_delete = get_object_or_404(BlogPost, id=pk)
        blog_to_delete.delete()
        return Response(
            {"message": "Blog deleted successfully"}, status=status.HTTP_204_NO_CONTENT
        )


class BlogUpdateView(APIView):
    permission_classes = [IsAuthenticated]

    def patch(self, request, pk):
        print("incomding data", request.data)
        blog = get_object_or_404(BlogPost, pk=pk)

        if blog.author != request.user:
            return Response(
                {"detail": "You do not have permission to edit this post."},
                status=status.HTTP_403_FORBIDDEN,
            )

        serializer = BlogPostSerializer(blog, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        blog = serializer.save()
        blog.refresh_from_db()
        print("AFTER SAVE:", blog.title)

        print(blog)
        return Response(serializer.data, status=status.HTTP_200_OK)
