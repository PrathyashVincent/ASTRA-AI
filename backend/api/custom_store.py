import os
import json
import uuid
from typing import Dict, Any


BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CUSTOM_STORE_DIR = os.path.join(BASE_DIR, "custom_store")


def ensure_store_dir() -> None:
    os.makedirs(CUSTOM_STORE_DIR, exist_ok=True)


def new_document_id() -> str:
    return str(uuid.uuid4())


def _path_for(document_id: str) -> str:
    return os.path.join(CUSTOM_STORE_DIR, f"{document_id}.json")


def save_custom_document(document_id: str, payload: Dict[str, Any]) -> None:
    ensure_store_dir()
    path = _path_for(document_id)
    tmp_path = path + ".tmp"
    with open(tmp_path, "w", encoding="utf-8") as f:
        json.dump(payload, f)
    os.replace(tmp_path, path)


def load_custom_document(document_id: str) -> Dict[str, Any]:
    path = _path_for(document_id)
    if not os.path.exists(path):
        raise FileNotFoundError(f"Custom document not found: {document_id}")

    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)

