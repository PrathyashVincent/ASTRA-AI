import os
import pickle
import random
try:
    from sklearn.metrics.pairwise import cosine_similarity
except ModuleNotFoundError:  # sklearn is optional at runtime
    cosine_similarity = None


BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCUMENTS_PATH = os.path.join(BASE_DIR, "documents")

# Load model (for quiz intelligence)
MODEL_PATH = os.path.join(BASE_DIR, "ml", "model.pkl")
vectorizer = None
filenames = []
documents = []

if os.path.exists(MODEL_PATH):
    try:
        with open(MODEL_PATH, "rb") as f:
            model = pickle.load(f)
        vectorizer = model.get("vectorizer", None)
        filenames = model.get("filenames", [])
        documents = model.get("documents", [])
    except Exception:
        vectorizer = None
        filenames = []
        documents = []


def choose_relevant_document(topic):
    if not vectorizer or not documents or not topic:
        return None

    try:
        query_vec = vectorizer.transform([topic])
        doc_vecs = vectorizer.transform(documents)
        similarities = cosine_similarity(query_vec, doc_vecs)[0]
        best_index = int(similarities.argmax())
        return filenames[best_index] if best_index < len(filenames) else None
    except Exception:
        return None


def clean_document_text(text: str) -> str:
    if text is None:
        return ""
    text = text.replace("\r\n", "\n").replace("\r", "\n")
    lines = [ln.strip() for ln in text.split("\n")]
    return "\n".join([ln for ln in lines if ln])


# 📘 LESSON GENERATION (level-based mapping + optional topic override)
def generate_lesson(topic, level=1):
    try:
        # 🔥 Explicit mapping (YOU control order)

        level_map = {
            1: "python.txt",
            2: "functions.txt",
            3: "datatypes.txt"
        }

        filename = level_map.get(level, "python.txt")

        if topic:
            topic_doc = choose_relevant_document(topic)
            if topic_doc:
                filename = topic_doc

        file_path = os.path.join(DOCUMENTS_PATH, filename)

        with open(file_path, "r", encoding="utf-8") as f:
            doc = f.read()

        paragraphs = doc.split("\n")
        clean = [p.strip() for p in paragraphs if p.strip()]

        return "\n\n".join(clean)

    except Exception as e:
        return f"Error loading lesson: {str(e)}"
# 📝 QUIZ GENERATION (level-based + passing threshold)
def generate_quiz(topic, score=0, level=None, passing_score=60):
    try:
        # If the app wants predefined level progression, we serve quiz from the target level.

        level_map = {
            1: "python.txt",
            2: "functions.txt",
            3: "datatypes.txt",
        }

        target_level = level
        if target_level is None:
            # fallback: infer a “level” from previous quiz score
            # (passing_score -> next level)
            if score >= passing_score:
                target_level = 2
            else:
                target_level = 1

        file_name = level_map.get(int(target_level), "python.txt")

        # If topic is explicitly provided and level is not, keep the old similarity-based behavior.
        # Keep topic-based similarity only when caller didn't provide a level.
        if topic and level is None:
            files = sorted([f for f in os.listdir(DOCUMENTS_PATH) if f.endswith(".txt")])
            if not files:
                return {"questions": []}

            file_name = files[0]
            topic_doc = choose_relevant_document(topic)
            if topic_doc:
                file_name = topic_doc

        files = sorted([f for f in os.listdir(DOCUMENTS_PATH) if f.endswith(".txt")])

        if not files:
            return {"questions": []}

        if not files:
            return {"questions": []}

        file_name = files[0]
        if topic:
            topic_doc = choose_relevant_document(topic)
            if topic_doc:
                file_name = topic_doc

        file_path = os.path.join(DOCUMENTS_PATH, file_name)

        with open(file_path, "r", encoding="utf-8") as f:
            doc = f.read()

        sentences = [s.strip() for s in doc.split(".") if len(s.strip()) > 60]

        # Build “sensible” blanks: prefer tokens that look like identifiers/keywords.
        def is_good_answer_token(tok: str) -> bool:
            tok = tok.strip("\"'`.,;:()[]{}")
            if not tok or len(tok) < 5:
                return False
            # avoid very common filler words
            bad = {"python", "functions", "data", "types", "include", "using", "because", "about", "which"}
            if tok.lower() in bad:
                return False
            # prefer identifier-like tokens or meaningful words with letters
            return any(c.isalpha() for c in tok)

        questions = []
        attempts = 0
        max_questions = min(10, len(sentences))

        for s in random.sample(sentences, min(len(sentences), 25)):
            attempts += 1
            if len(questions) >= max_questions:
                break

            tokens = s.split()
            keywords = [t for t in tokens if is_good_answer_token(t)]
            keywords = list(dict.fromkeys(keywords))  # de-dupe while preserving order

            if not keywords:
                continue

            answer = random.choice(keywords)

            # Replace only the exact token occurrence (safer than global replace)
            question = s
            question = question.replace(answer, "_____")


            options = list(set(keywords))
            random.shuffle(options)

            if answer not in options:
                options.append(answer)

            options = options[:4]

            if answer not in options:
                options[0] = answer

            random.shuffle(options)

            questions.append({
                "question": question,
                "options": options,
                "answer": answer
            })

        return {
            "questions": questions
        }

    except Exception as e:
        return {"questions": [], "error": str(e)}


def generate_lesson_from_text(cleaned_text: str) -> str:
    paragraphs = cleaned_text.split("\n")
    clean = [p.strip() for p in paragraphs if p.strip()]
    return "\n\n".join(clean)


def _generate_quiz_questions_from_doc(doc: str):
    sentences = [s.strip() for s in doc.split(".") if len(s.strip()) > 60]

    def is_good_answer_token(tok: str) -> bool:
        tok = tok.strip("\"'`.,;:()[]{}")
        if not tok or len(tok) < 5:
            return False
        bad = {"python", "functions", "data", "types", "include", "using", "because", "about", "which"}
        if tok.lower() in bad:
            return False
        return any(c.isalpha() for c in tok)

    questions = []
    max_questions = min(10, len(sentences))

    for s in random.sample(sentences, min(len(sentences), 25)):
        if len(questions) >= max_questions:
            break

        tokens = s.split()
        keywords = [t for t in tokens if is_good_answer_token(t)]
        keywords = list(dict.fromkeys(keywords))

        if not keywords:
            continue

        answer = random.choice(keywords)
        question = s.replace(answer, "_____")

        options = list(set(keywords))
        random.shuffle(options)

        if answer not in options:
            options.append(answer)

        options = options[:4]

        if answer not in options and options:
            options[0] = answer

        random.shuffle(options)

        questions.append({
            "question": question,
            "options": options,
            "answer": answer,
        })

    return {"questions": questions}


def generate_quiz_from_text(cleaned_text: str):
    return _generate_quiz_questions_from_doc(cleaned_text)

