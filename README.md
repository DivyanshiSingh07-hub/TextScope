# Text Detective — NLP Analysis Dashboard

A modern Natural Language Processing dashboard powered by **FastAPI**, **spaCy (`en_core_web_sm`)**, and **React (Vite)**.

Preserves the exact calculations, metrics, tokenization, POS distribution, and NER structures from the Jupyter notebook (`nlp 5.ipynb`) while presenting a professional dark-mode dashboard interface.

---

## 🚀 Quick Launch

### 1. Backend (FastAPI + spaCy)
```bash
cd NLP-Dashboard/backend
pip install -r requirements.txt
python3 -m spacy download en_core_web_sm
python3 main.py
```
> Running on **http://localhost:8000** (Swagger API docs at `http://localhost:8000/docs`)

### 2. Frontend (React + Vite)
```bash
cd NLP-Dashboard/frontend
npm install
npm run dev
```
> Running on **http://localhost:5173**

---

## 📁 Directory Structure

```text
NLP-Dashboard/
│
├── backend/
│   ├── main.py                  # FastAPI REST API endpoints
│   ├── nlp_analyzer.py          # Preserved NLP processing core from notebook
│   ├── requirements.txt         # spaCy, fastapi, uvicorn, pypdf, docx, nltk
│   └── utils/
│       ├── __init__.py
│       └── file_parser.py       # TXT, PDF, DOCX extraction
│
├── frontend/
│   ├── package.json             # React, Vite, Lucide dependencies
│   ├── vite.config.js           # Server & proxy configuration
│   ├── index.html               # Typography & SEO headers
│   └── src/
│       ├── App.jsx              # Main dashboard view controller
│       ├── main.jsx             # React entry point
│       ├── components/
│       │   ├── Header.jsx           # Top navigation & model badge
│       │   ├── Sidebar.jsx          # Feature navigation sidebar
│       │   ├── InputSection.jsx     # Text input + Drag & drop uploader
│       │   ├── OverviewStats.jsx    # Metric summary cards
│       │   ├── EntitiesView.jsx     # NER table + displaCy style="ent" visualizer
│       │   ├── RelationshipsView.jsx# Contextual entity relationships
│       │   ├── POSTaggingView.jsx   # Universal & detailed POS tagging table
│       │   ├── POSDistributionView.jsx # Interactive POS distribution chart
│       │   ├── LemmatizationView.jsx # Token -> Lemma mapping & frequencies
│       │   ├── StemmingView.jsx     # Porter Stemmer vs Lemma comparison
│       │   ├── MorphologyView.jsx   # Grammatical inflections & features
│       │   ├── DependenciesView.jsx # Horizontal-scrollable style="dep" tree
│       │   ├── StopwordsView.jsx    # Stopword context & ratio bar
│       │   └── ChartsSection.jsx    # Visual analytics charts grid
│       ├── services/
│       │   └── api.js               # REST API client
│       └── styles/
│           └── index.css            # Dark glassmorphic design system
│
└── README.md
```
