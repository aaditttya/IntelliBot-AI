from typing import Any

from app.rag.vector_store import VectorStore


class RetrievalService:

    def __init__(self):

        self.vector_store = VectorStore()

    def retrieve(
        self,
        query: str,
        top_k: int = 5,
        document_id: str | None = None
    ) -> list[dict[str, Any]]:

        result = self.vector_store.search(
            query=query,
            top_k=top_k,
            document_id=document_id
        )

        documents = result.get("documents", [[]])[0]
        metadatas = result.get("metadatas", [[]])[0]
        distances = result.get("distances", [[]])[0]

        retrieved_chunks = []

        for index, document in enumerate(documents):

            metadata = (
                metadatas[index]
                if index < len(metadatas)
                else {}
            )

            distance = (
                distances[index]
                if index < len(distances)
                else None
            )

            retrieved_chunks.append(
                {
                    "content": document,
                    "metadata": metadata,
                    "distance": distance
                }
            )

        return retrieved_chunks

    def build_context(
        self,
        query: str,
        top_k: int = 5,
        document_id: str | None = None
    ) -> str:

        chunks = self.retrieve(
            query=query,
            top_k=top_k,
            document_id=document_id
        )

        if not chunks:
            return ""

        context_parts = []

        for index, chunk in enumerate(
            chunks,
            start=1
        ):

            content = chunk["content"]

            context_parts.append(
                f"[Context {index}]\n{content}"
            )

        return "\n\n".join(
            context_parts
        )