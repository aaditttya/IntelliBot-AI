from typing import Any

import httpx

from config import settings


class EmbeddingService:

    EMBEDDING_MODEL = "embeddinggemma"
    EMBEDDING_URL = "http://localhost:11434/api/embed"

    @classmethod
    def generate_embedding(
        cls,
        text: str
    ) -> list[float]:

        if not text or not text.strip():
            raise ValueError(
                "Text cannot be empty."
            )

        payload: dict[str, Any] = {
            "model": cls.EMBEDDING_MODEL,
            "input": text
        }

        try:
            response = httpx.post(
                cls.EMBEDDING_URL,
                json=payload,
                timeout=settings.OLLAMA_TIMEOUT
            )

            response.raise_for_status()

        except httpx.ConnectError as error:
            raise RuntimeError(
                "Could not connect to Ollama. "
                "Make sure Ollama is running."
            ) from error

        except httpx.HTTPStatusError as error:
            raise RuntimeError(
                f"Ollama embedding request failed: "
                f"{error.response.text}"
            ) from error

        data = response.json()

        embeddings = data.get("embeddings")

        if not embeddings:
            raise RuntimeError(
                "Ollama returned no embeddings."
            )

        return embeddings[0]

    @classmethod
    def generate_embeddings(
        cls,
        texts: list[str]
    ) -> list[list[float]]:

        if not texts:
            return []

        cleaned_texts = [
            text.strip()
            for text in texts
            if text and text.strip()
        ]

        if not cleaned_texts:
            return []

        payload: dict[str, Any] = {
            "model": cls.EMBEDDING_MODEL,
            "input": cleaned_texts
        }

        try:
            response = httpx.post(
                cls.EMBEDDING_URL,
                json=payload,
                timeout=settings.OLLAMA_TIMEOUT
            )

            response.raise_for_status()

        except httpx.ConnectError as error:
            raise RuntimeError(
                "Could not connect to Ollama. "
                "Make sure Ollama is running."
            ) from error

        except httpx.HTTPStatusError as error:
            raise RuntimeError(
                f"Ollama embedding request failed: "
                f"{error.response.text}"
            ) from error

        data = response.json()

        embeddings = data.get("embeddings")

        if not embeddings:
            raise RuntimeError(
                "Ollama returned no embeddings."
            )

        return embeddings