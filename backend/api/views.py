from rest_framework.decorators import api_view
from rest_framework.response import Response
from .ai_engine import (
    generate_lesson,
    generate_quiz,
    generate_lesson_from_text,
    generate_quiz_from_text,
    clean_document_text,
)
from .models import User
from .custom_store import new_document_id, save_custom_document, load_custom_document


@api_view(['POST'])
def register_user(request):
    """Register a new user"""
    username = request.data.get("username")
    password = request.data.get("password")

    if not username or not password:
        return Response({"error": "Username and password are required"}, status=400)

    if User.objects.filter(username=username).exists():
        return Response({"error": "Username already exists"}, status=400)

    user = User(username=username)
    user.set_password(password)
    user.save()

    return Response({"message": "User registered successfully"}, status=201)


@api_view(['POST'])
def login_user(request):
    """Login user"""
    username = request.data.get("username")
    password = request.data.get("password")

    if not username or not password:
        return Response({"error": "Username and password are required"}, status=400)

    try:
        user = User.objects.get(username=username)
        if user.check_password(password):
            return Response({"message": "Login successful", "user_id": user.id}, status=200)
        else:
            return Response({"error": "Invalid credentials"}, status=401)
    except User.DoesNotExist:
        return Response({"error": "User not found"}, status=401)


@api_view(['POST'])
def get_lesson(request):
    topic = request.data.get("topic")
    level = request.data.get("level", 1)

    content = generate_lesson(topic, level)

    return Response({
        "content": content
    })


@api_view(['POST'])
def get_quiz(request):
    topic = request.data.get("topic")
    score = request.data.get("previous_score", 0)

    quiz = generate_quiz(topic, score)

    return Response(quiz)


@api_view(['POST'])
def custom_prepare(request):
    """Accept an uploaded file, clean it, generate lesson content + quiz questions."""
    upload = request.FILES.get('file')
    if not upload:
        return Response({"error": "Missing file"}, status=400)

    try:
        raw_bytes = upload.read()
        text = raw_bytes.decode('utf-8', errors='ignore')
        cleaned = clean_document_text(text)

        if not cleaned.strip():
            return Response({"error": "Uploaded document is empty after cleaning"}, status=400)

        content = generate_lesson_from_text(cleaned)
        questions_payload = generate_quiz_from_text(cleaned)

        document_id = new_document_id()
        save_custom_document(document_id, {
            "content": content,
            "questions": questions_payload.get("questions", []),
        })

        return Response({
            "document_id": document_id,
            "content": content,
            "questions": questions_payload.get("questions", []),
        })
    except Exception as e:
        return Response({"error": str(e)}, status=500)


@api_view(['POST'])
def custom_quiz(request):
    document_id = request.data.get('document_id')
    if not document_id:
        return Response({"error": "Missing document_id"}, status=400)

    try:
        payload = load_custom_document(document_id)
        return Response({
            "questions": payload.get("questions", [])
        })
    except FileNotFoundError as e:
        return Response({"error": str(e)}, status=404)
    except Exception as e:
        return Response({"error": str(e)}, status=500)

