import os
import pickle
from sklearn.feature_extraction.text import TfidfVectorizer

# Get correct path to documents folder
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCUMENTS_PATH = os.path.join(BASE_DIR, "documents")

documents = []
filenames = []

# Load all .txt files
for file in os.listdir(DOCUMENTS_PATH):
    if file.endswith(".txt"):
        file_path = os.path.join(DOCUMENTS_PATH, file)

        with open(file_path, "r", encoding="utf-8") as f:
            text = f.read()

            if text.strip():  # avoid empty files
                documents.append(text)
                filenames.append(file)

# Check if documents exist
if not documents:
    print("❌ No documents found. Add .txt files in /documents")
    exit()

# Train TF-IDF model
vectorizer = TfidfVectorizer(stop_words="english")
X = vectorizer.fit_transform(documents)

# Save model + filenames + document content
MODEL_PATH = os.path.join(BASE_DIR, "ml", "model.pkl")

with open(MODEL_PATH, "wb") as f:
    pickle.dump({
        "vectorizer": vectorizer,
        "filenames": filenames,
        "documents": documents
    }, f)

print("✅ Model trained successfully!")
print("📄 Documents used:", filenames)
