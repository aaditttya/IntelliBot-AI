from pydantic import BaseModel, Field


class RAGQuestionRequest(BaseModel):

    question: str = Field(
        ...,
        min_length=1,
        max_length=5000
    )

    document_id: str | None = None

    top_k: int = Field(
        default=5,
        ge=1,
        le=10
    )


class RAGAnswerResponse(BaseModel):

    answer: str

    context: str

    document_id: str | None = None