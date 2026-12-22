import fitz
from docx import Document
from io import BytesIO


def extract_resume_text(file_bytes: bytes, filename: str) -> str:
    """
    Extract text from PDF or DOCX resume files.
    """

    extension = filename.lower().split(".")[-1]

    if extension == "pdf":
        text = ""

        with fitz.open(stream=file_bytes, filetype="pdf") as pdf:
            for page in pdf:
                text += page.get_text() + "\n"

    elif extension == "docx":
        document = Document(BytesIO(file_bytes))

        paragraphs = [
            paragraph.text
            for paragraph in document.paragraphs
            if paragraph.text.strip()
        ]

        text = "\n".join(paragraphs)

    else:
        raise ValueError("Only PDF and DOCX files are supported.")

    text = text.strip()

    if not text:
        raise ValueError(
            "No readable text found. The resume may be empty or scanned."
        )

    return text