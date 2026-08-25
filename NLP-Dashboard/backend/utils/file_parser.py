import io
from typing import Tuple
import pypdf
import docx

def extract_text_from_file(filename: str, content_bytes: bytes) -> Tuple[str, str]:
    """
    Extracts text from txt, pdf, or docx files.
    Returns (extracted_text, detected_file_type).
    Raises ValueError on unsupported or unparseable files.
    """
    filename_lower = filename.lower()
    
    if filename_lower.endswith('.txt'):
        try:
            text = content_bytes.decode('utf-8')
        except UnicodeDecodeError:
            try:
                text = content_bytes.decode('latin-1')
            except Exception as e:
                raise ValueError(f"Could not decode text file: {str(e)}")
        return text.strip(), 'txt'

    elif filename_lower.endswith('.pdf'):
        try:
            reader = pypdf.PdfReader(io.BytesIO(content_bytes))
            pages_text = []
            for page_idx, page in enumerate(reader.pages):
                page_content = page.extract_text()
                if page_content:
                    pages_text.append(page_content)
            extracted = "\n\n".join(pages_text).strip()
            if not extracted:
                raise ValueError("PDF contains no extractable text.")
            return extracted, 'pdf'
        except Exception as e:
            raise ValueError(f"Failed to extract text from PDF: {str(e)}")

    elif filename_lower.endswith('.docx') or filename_lower.endswith('.doc'):
        try:
            doc = docx.Document(io.BytesIO(content_bytes))
            paragraphs = [p.text for p in doc.paragraphs if p.text.strip()]
            extracted = "\n".join(paragraphs).strip()
            if not extracted:
                raise ValueError("Word document contains no extractable text.")
            return extracted, 'docx'
        except Exception as e:
            raise ValueError(f"Failed to extract text from DOCX: {str(e)}")

    else:
        raise ValueError(f"Unsupported file format '{filename}'. Supported formats: .txt, .pdf, .docx")
