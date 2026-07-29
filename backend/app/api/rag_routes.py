from pathlib import Path
from uuid import uuid4

from fastapi import (
    APIRouter,
    File,
    HTTPException,
    UploadFile
)

from app.rag.rag_service import RAGService
from app.schemas.rag_schema import (
    RAGAnswerResponse,
    RAGQuestionRequest
)


router = APIRouter(
    prefix="/rag",
    tags=["RAG"]
)

UPLOAD_DIRECTORY = Path("uploads")

UPLOAD_DIRECTORY.mkdir(
    exist_ok=True
)

rag_service = RAGService()


@router.post("/upload")
async def upload_document(
    file: UploadFile = File(...)
):

    allowed_extensions = {
        ".pdf",
        ".docx"
    }

    if not file.filename:

        raise HTTPException(
            status_code=400,
            detail="File name is missing."
        )

    extension = Path(
        file.filename
    ).suffix.lower()

    if extension not in allowed_extensions:

        raise HTTPException(
            status_code=400,
            detail="Only PDF and DOCX files are allowed."
        )

    document_id = str(
        uuid4()
    )

    saved_path = (
        UPLOAD_DIRECTORY /
        f"{document_id}{extension}"
    )

    try:

        file_content = await file.read()

        if not file_content:

            raise HTTPException(
                status_code=400,
                detail="Uploaded file is empty."
            )

        with open(
            saved_path,
            "wb"
        ) as output_file:

            output_file.write(
                file_content
            )

        result = rag_service.ingest_document(
            file_path=str(saved_path),
            document_id=document_id
        )

        return result

    except HTTPException:

        if saved_path.exists():
            saved_path.unlink()

        raise

    except Exception as error:

        if saved_path.exists():
            saved_path.unlink()

        raise HTTPException(
            status_code=500,
            detail=(
                "Document upload failed: "
                f"{str(error)}"
            )
        ) from error

    finally:

        await file.close()


@router.post(
    "/ask",
    response_model=RAGAnswerResponse
)
def ask_document_question(
    request: RAGQuestionRequest
):

    try:

        result = rag_service.answer_question(
            question=request.question,
            document_id=request.document_id,
            top_k=request.top_k
        )

        return result

    except ValueError as error:

        raise HTTPException(
            status_code=400,
            detail=str(error)
        ) from error

    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=(
                "Question answering failed: "
                f"{str(error)}"
            )
        ) from error


@router.get("/documents")
def list_documents():

    try:

        return rag_service.list_documents()

    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=(
                "Failed to retrieve documents: "
                f"{str(error)}"
            )
        ) from error


@router.delete("/documents/{document_id}")
def delete_document(
    document_id: str
):

    if not document_id.strip():

        raise HTTPException(
            status_code=400,
            detail="Document ID cannot be empty."
        )

    try:

        documents = rag_service.list_documents()

        document = next(
            (
                item
                for item in documents
                if item.get("document_id") == document_id
            ),
            None
        )

        if document is None:

            raise HTTPException(
                status_code=404,
                detail="Document not found."
            )

        rag_service.delete_document(
            document_id
        )

        deleted_file = False

        for extension in (
            ".pdf",
            ".docx"
        ):

            file_path = (
                UPLOAD_DIRECTORY /
                f"{document_id}{extension}"
            )

            if file_path.exists():

                file_path.unlink()
                deleted_file = True

        return {
            "status": "success",
            "message": "Document deleted successfully.",
            "document_id": document_id,
            "file_deleted": deleted_file
        }

    except HTTPException:

        raise

    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=(
                "Failed to delete document: "
                f"{str(error)}"
            )
        ) from error