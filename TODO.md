# TODO

## Custom Level + Upload -> Lesson + Quiz
- [x] Create plan + TODO checklist
- [x] backend/api/ai_engine.py: add text cleaning + generate_lesson_from_text + generate_quiz_from_text

- [x] backend/api/views.py: add endpoints POST /api/custom/prepare/ and POST /api/custom/quiz/

- [x] backend/api/urls.py: register the new custom routes


- [ ] frontend/src/pages/Dashboard.jsx: add Custom Level upload UI and loader; call /api/custom/prepare/

- [ ] frontend/src/pages/Lesson.jsx: support custom mode via location.state.customDocumentId and render customContent
- [ ] frontend/src/pages/Quiz.jsx: support custom mode via location.state.customDocumentId and call /api/custom/quiz/

- [ ] Test end-to-end: upload .txt, see lesson render, click Start Quiz, answer quiz, see result


