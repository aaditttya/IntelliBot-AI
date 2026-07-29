from pathlib import Path

import fitz
from docx import Document


class DocumentLoader:

    @staticmethod
    def load_pdf(
        file_path: str
    ) -> str:

        pdf = fitz.open(file_path)

        text = ""

        for page in pdf:

            text += page.get_text()

        pdf.close()

        return text.strip()

    @staticmethod
    def load_docx(
        file_path: str
    ) -> str:

        document = Document(file_path)

        paragraphs = [
            paragraph.text
            for paragraph in document.paragraphs
        ]

        return "\n".join(paragraphs).strip()

    @staticmethod
    def load_document(
        file_path: str
    ) -> str:

        extension = Path(file_path).suffix.lower()

        if extension == ".pdf":

            return DocumentLoader.load_pdf(
                file_path
            )

        if extension == ".docx":

            return DocumentLoader.load_docx(
                file_path
            )

        raise ValueError(
            f"Unsupported file type: {extension}"
        )