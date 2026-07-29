from pathlib import Path
from typing import Any
from uuid import uuid4

from app.rag.document_loader import DocumentLoader
from app.rag.retrieval_service import RetrievalService
from app.rag.text_splitter import TextSplitter
from app.rag.vector_store import VectorStore
from app.services.ai_service import AIService


class RAGService:

    def __init__(self):

        self.vector_store = VectorStore()
        self.retrieval_service = RetrievalService()
        self.ai_service = AIService()

    def ingest_document(
        self,
        file_path: str,
        document_id: str | None = None,
        metadata: dict[str, Any] | None = None
    ) -> dict[str, Any]:

        path = Path(file_path)

        if not path.exists():
            raise FileNotFoundError(
                f"Document not found: {file_path}"
            )

        if not document_id:
            document_id = str(uuid4())

        text = DocumentLoader.load_document(
            file_path
        )

        if not text:
            raise ValueError(
                "No readable text was found in the document."
            )

        chunks = TextSplitter.split_text(
            text
        )

        if not chunks:
            raise ValueError(
                "The document could not be split into chunks."
            )

        document_metadata = {
            "filename": path.name,
            "file_type": path.suffix.lower()
        }

        if metadata:
            document_metadata.update(
                metadata
            )

        added_chunks = self.vector_store.add_chunks(
            document_id=document_id,
            chunks=chunks,
            metadata=document_metadata
        )

        return {
            "document_id": document_id,
            "filename": path.name,
            "file_type": path.suffix.lower(),
            "character_count": len(text),
            "chunk_count": added_chunks
        }

    def retrieve_context(
        self,
        question: str,
        document_id: str | None = None,
        top_k: int = 5
    ) -> str:

        return self.retrieval_service.build_context(
            query=question,
            top_k=top_k,
            document_id=document_id
        )

    def answer_question(
        self,
        question: str,
        document_id: str | None = None,
        top_k: int = 5
    ) -> dict[str, Any]:

        if not question or not question.strip():
            raise ValueError(
                "Question cannot be empty."
            )

        context = self.retrieve_context(
            question=question,
            document_id=document_id,
            top_k=top_k
        )

        if not context:
            return {
                "answer": (
                    "I could not find relevant information "
                    "in the uploaded documents."
                ),
                "context": "",
                "document_id": document_id
            }

        messages = [
            {
                "role": "user",
                "content": (
                    "Answer the question using only the document "
                    "context provided below.\n\n"
                    "If the answer is not present in the context, "
                    "say that the document does not contain enough "
                    "information.\n\n"
                    f"Document context:\n{context}\n\n"
                    f"Question:\n{question}"
                )
            }
        ]

        answer = self.ai_service.generate_response(
            messages
        )

        return {
            "answer": answer,
            "context": context,
            "document_id": document_id
        }

    def delete_document(
        self,
        document_id: str
    ) -> None:

        self.vector_store.delete_document(
            document_id
        )

    def list_documents(
        self
    ) -> list[dict[str, Any]]:

        return self.vector_store.list_documents()    