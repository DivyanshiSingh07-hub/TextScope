import os
from typing import Optional
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from nlp_analyzer import analyze_text
from utils.file_parser import extract_text_from_file

app = FastAPI(
    title="Text Detective NLP API",
    description="Backend API for NLP Analysis Dashboard powered by spaCy",
    version="1.0.0"
)

# Enable CORS for frontend Vite dev server & production
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TextAnalysisRequest(BaseModel):
    text: str

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "Text Detective NLP Backend",
        "spacy_model": "en_core_web_sm"
    }

@app.post("/api/analyze")
def analyze_endpoint(payload: TextAnalysisRequest):
    """
    Main unified endpoint that computes and returns all NLP results at once.
    """
    if not payload.text or not payload.text.strip():
        return analyze_text("")
    return analyze_text(payload.text)

@app.post("/api/upload")
async def upload_endpoint(file: UploadFile = File(...)):
    """
    Accepts .txt, .pdf, or .docx file, extracts text, and passes through the exact same NLP pipeline.
    """
    if not file.filename:
        raise HTTPException(status_code=400, detail="Filename is missing.")
    
    contents = await file.read()
    if not contents:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")
        
    try:
        extracted_text, file_type = extract_text_from_file(file.filename, contents)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"File processing failed: {str(e)}")
        
    result = analyze_text(extracted_text)
    result["filename"] = file.filename
    result["file_type"] = file_type
    return result

@app.post("/api/entities")
def entities_endpoint(payload: TextAnalysisRequest):
    data = analyze_text(payload.text)
    return {
        "entities": data["entities"],
        "entity_counts": data["entity_counts"],
        "entities_text": data["entities_text"],
        "entity_visualization": data["entity_visualization"]
    }

@app.post("/api/pos")
def pos_endpoint(payload: TextAnalysisRequest):
    data = analyze_text(payload.text)
    return {
        "pos": data["pos"],
        "pos_distribution": data["pos_distribution"]
    }

@app.post("/api/pos-distribution")
def pos_distribution_endpoint(payload: TextAnalysisRequest):
    data = analyze_text(payload.text)
    return {
        "pos_distribution": data["pos_distribution"]
    }

@app.post("/api/lemmatization")
def lemmatization_endpoint(payload: TextAnalysisRequest):
    data = analyze_text(payload.text)
    return {
        "tokens": data["tokens"],
        "lemma_frequencies": data["lemma_frequencies"]
    }

@app.post("/api/stemming")
def stemming_endpoint(payload: TextAnalysisRequest):
    data = analyze_text(payload.text)
    return {
        "stemming": data["stemming"]
    }

@app.post("/api/morphology")
def morphology_endpoint(payload: TextAnalysisRequest):
    data = analyze_text(payload.text)
    return {
        "morphology": data["morphology"]
    }

@app.post("/api/dependencies")
def dependencies_endpoint(payload: TextAnalysisRequest):
    data = analyze_text(payload.text)
    return {
        "dependencies": data["dependencies"]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
