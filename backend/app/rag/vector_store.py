from pathlib import Path
from typing import Any

import chromadb

from app.rag.embedding_service import EmbeddingService


class VectorStore:

    COLLECTION_NAME = "intellibot_documents"

    STORAGE_PATH = Path(
        "data/chroma"
    )

    def __init__(self):

        self.STORAGE_PATH.mkdir(
            parents=True,
            exist_ok=True
        )

        self.client = chromadb.PersistentClient(
            path=str(self.STORAGE_PATH)
        )

        self.collection = self.client.get_or_create_collection(
            name=self.COLLECTION_NAME,
            metadata={
                "description": "IntelliBot document chunks"
            }
        )

    def add_chunks(
        self,
        document_id: str,
        chunks: list[str],
        metadata: dict[str, Any] | None = None
    ) -> int:

        if not document_id.strip():
            raise ValueError(
                "document_id cannot be empty."
            )

        if not chunks:
            return 0

        embeddings = EmbeddingService.generate_embeddings(
            chunks
        )

        ids = [
            f"{document_id}_chunk_{index}"
            for index in range(len(chunks))
        ]

        metadatas = []

        for index, _ in enumerate(chunks):

            chunk_metadata = {
                "document_id": document_id,
                "chunk_index": index
            }

            if metadata:
                chunk_metadata.update(metadata)

            metadatas.append(
                chunk_metadata
            )

        self.collection.add(
            ids=ids,
            documents=chunks,
            embeddings=embeddings,
            metadatas=metadatas
        )

        return len(chunks)

    def search(
        self,
        query: str,
        top_k: int = 5,
        document_id: str | None = None
    ) -> dict[str, Any]:

        if not query.strip():
            raise ValueError(
                "Query cannot be empty."
            )

        if top_k <= 0:
            raise ValueError(
                "top_k must be greater than zero."
            )

        query_embedding = (
            EmbeddingService.generate_embedding(
                query
            )
        )

        where_filter = None

        if document_id:
            where_filter = {
                "document_id": document_id
            }

        return self.collection.query(
            query_embeddings=[
                query_embedding
            ],
            n_results=top_k,
            where=where_filter
        )

    def delete_document(
        self,
        document_id: str
    ) -> None:

        if not document_id.strip():
            raise ValueError(
                "document_id cannot be empty."
            )

        self.collection.delete(
            where={
                "document_id": document_id
            }
        )

    def count_chunks(
        self
    ) -> int:

        return self.collection.count()

    def list_documents(
        self
    ) -> list[dict[str, Any]]:

        results = self.collection.get(
            include=[
                "metadatas"
            ]
        )

        documents: dict[
            str,
            dict[str, Any]
        ] = {}

        for metadata in results.get(
            "metadatas",
            []
        ):

            if metadata is None:
                continue

            document_id = metadata.get(
                "document_id"
            )

            if not document_id:
                continue

            if document_id not in documents:

                documents[document_id] = {
                    "document_id": document_id,
                    "filename": metadata.get(
                        "filename",
                        ""
                    ),
                    "file_type": metadata.get(
                        "file_type",
                        ""
                    ),
                    "chunk_count": 0
                }

            documents[
                document_id
            ][
                "chunk_count"
            ] += 1

        return list(
            documents.values()
        )