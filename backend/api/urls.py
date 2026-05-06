from django.urls import path
from .views import (
    get_lesson,
    get_quiz,
    register_user,
    login_user,
    custom_prepare,
    custom_quiz,
)

urlpatterns = [
    path('register/', register_user),
    path('login/', login_user),
    path('lesson/', get_lesson),
    path('quiz/', get_quiz),
    path('custom/prepare/', custom_prepare),
    path('custom/quiz/', custom_quiz),
]

