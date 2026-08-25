# Text Detective — NLP Analysis Dashboard

A modern, high-performance Natural Language Processing dashboard powered by **FastAPI**, **spaCy (`en_core_web_sm`)**, and **React (Vite)**.

Preserves the exact calculations, metrics, tokenization, POS distribution, and NER structures from the Jupyter notebook while presenting a professional dark-mode dashboard interface.

---

## 🌟 Key Features

1. **Dashboard Overview**: Summary metric cards for Total Tokens, Words, Unique Lemmas, Stopwords, Punctuation, Named Entities, Nouns, Verbs, Adjectives, and Adverbs.
2. **Named Entity Recognition (NER)**: Full entity extraction table with spans, labels, and explanations alongside spaCy `displaCy` (`style="ent"`) visual highlights.
3. **Contextual Entity Relationships**: Inferred relationship triples and interactive relationship cards based on sentence context and dependency paths.
4. **POS Tagging & Distribution**: Universal POS and fine-grained Penn Treebank tags with interactive distribution frequency charts (excluding punctuation and whitespace).
5. **Lemmatization & Canonical Forms**: Surface token to lemma mapping with most frequent non-stopword content lemma charts.
6. **Porter Stemming**: Suffix-stripped stems compared side-by-side with spaCy lemmatization.
7. **Morphological Features**: Full grammatical inflections (Tense, Number, Person, Mood, Aspect, Case) with key-value tag breakdowns.
8. **Dependency Parsing (`style="dep"`)**: Horizontal-scrollable spaCy dependency tree with directional arcs and syntactic head tables.
9. **Multi-Format Document Upload**: Seamless text extraction and analysis for `.txt`, `.pdf`, and `.docx` files.

---

## 🚀 Quick Start Guide

### 1. Prerequisites

Ensure you have **Python 3.9+** and **Node.js 18+** installed.

```bash
# Verify Python and Node installations
python3 --version
node -v
npm -v
```

---

### 2. Backend Setup & Launch

Navigate to the `backend` folder, install dependencies, and download the spaCy English model:

```bash
cd NLP-Dashboard/backend

# (Optional) Create and activate a virtual environment
python3 -m venv venv
source venv/bin/activate   # On Windows: venv\Scripts\activate

# Install Python requirements
pip install -r requirements.txt

# Download spaCy small English model if not already installed
python3 -m spacy download en_core_web_sm

# Launch the FastAPI backend server (Runs on http://localhost:8000)
python3 main.py
```

The backend interactive OpenAPI documentation is accessible at:
- **Swagger UI**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **Health Check**: [http://localhost:8000/api/health](http://localhost:8000/api/health)

---

### 3. Frontend Setup & Launch

In a new terminal window, navigate to the `frontend` folder and launch the Vite dev server:

```bash
cd NLP-Dashboard/frontend

# Install dependencies
npm install

# Start development server (Runs on http://localhost:5173)
npm run dev
```

Open your browser and navigate to:
**[http://localhost:5173](http://localhost:5173)**

---

## 📁 Project Architecture

```text
NLP-Dashboard/
│
├── backend/
│   ├── main.py                  # FastAPI REST API endpoints
│   ├── nlp_analyzer.py          # Faithful spaCy core logic preserved from notebook
│   ├── requirements.txt         # Backend Python packages
│   └── utils/
│       ├── __init__.py
│       └── file_parser.py       # TXT, PDF, DOCX document parsing
│
├── frontend/
│   ├── package.json             # React, Vite, Lucide icons dependencies
│   ├── vite.config.js           # Dev server configuration and API proxying
│   ├── index.html               # Entry HTML with modern Google Fonts
│   └── src/
│       ├── App.jsx              # Main dashboard view controller & state
│       ├── main.jsx             # React DOM root
│       ├── components/
│       │   ├── Header.jsx           # Top bar and spaCy status badge
│       │   ├── Sidebar.jsx          # Feature navigation sidebar
│       │   ├── InputSection.jsx     # Text input & Drag-and-drop document uploader
│       │   ├── OverviewStats.jsx    # Metric summary cards
│       │   ├── EntitiesView.jsx     # NER table + displaCy style="ent" visualizer
│       │   ├── RelationshipsView.jsx# Contextual entity relationships
│       │   ├── POSTaggingView.jsx   # Universal & detailed POS tagging table
│       │   ├── POSDistributionView.jsx # Interactive POS distribution chart
│       │   ├── LemmatizationView.jsx # Token -> Lemma mapping & top lemmas
│       │   ├── StemmingView.jsx     # Porter Stemmer vs Lemma comparison
│       │   ├── MorphologyView.jsx   # Grammatical inflections & features
│       │   ├── DependenciesView.jsx # Horizontal-scrollable style="dep" tree
│       │   ├── StopwordsView.jsx    # Stopword context & ratio bar
│       │   └── ChartsSection.jsx    # Multi-chart analytics grid
│       ├── services/
│       │   └── api.js               # REST API client
│       └── styles/
│           └── index.css            # Dark glassmorphic design system
│
└── README.md
```

---

## 📡 API Endpoints Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Service health status & active spaCy model |
| `POST` | `/api/analyze` | Unified full NLP analysis (statistics, tokens, entities, deps, etc.) |
| `POST` | `/api/upload` | Multipart file upload (`.txt`, `.pdf`, `.docx`) |
| `POST` | `/api/entities` | Named entities and displaCy HTML |
| `POST` | `/api/pos` | Token POS tagging & POS distribution |
| `POST` | `/api/lemmatization` | Canonical lemmas and frequencies |
| `POST` | `/api/stemming` | Porter stemming analysis |
| `POST` | `/api/morphology` | Morphological inflection features |
| `POST` | `/api/dependencies` | DisplaCy SVG dependency tree & token relations |
