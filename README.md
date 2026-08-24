# Text Detective

**Interactive NLP Text Analysis powered by spaCy**

Text Detective is a polished web application that lets you explore any piece of
text through the lens of Natural Language Processing — entirely in your browser,
with no external AI APIs.

---

## Features

| Feature | Description |
|---|---|
| **Tokenization** | Every word, punctuation mark, and whitespace element broken down |
| **Lemmatization** | Root form of every word identified |
| **POS Tagging** | Coarse and fine-grained part-of-speech labels |
| **Named Entity Recognition** | Persons, organizations, locations, dates, and more |
| **Stopword Analysis** | Identify and filter common stopwords |
| **Text Statistics** | Counts for tokens, words, lemmas, entities, and grammar categories |
| **Interactive Visualizations** | Four Plotly charts: POS distribution, stopword ratio, entity types, lemma frequency |
| **Entity Visualization** | Colour-highlighted entity spans via spaCy displaCy |
| **TXT / CSV File Upload** | Drag-and-drop or browse to upload a file for instant analysis |

---

## Technologies

```
Python 3.10+
spaCy 3.x  (en_core_web_sm)
Gradio 4.x
Pandas 2.x
Plotly 5.x
```

---

## Installation

### 1 — Clone the repository

```bash
git clone https://github.com/<your-username>/text-detective.git
cd text-detective
```

### 2 — Create and activate a virtual environment (recommended)

```bash
python -m venv .venv
source .venv/bin/activate      # macOS / Linux
.venv\Scripts\activate         # Windows
```

### 3 — Install dependencies

```bash
pip install -r requirements.txt
```

### 4 — Install the spaCy English model

```bash
python -m spacy download en_core_web_sm
```

> The model must be installed before running the application.
> It is **not** included in `requirements.txt` because it is a binary data
> package, not a Python library.

---

## Run Locally

```bash
python app.py
```

Then open your browser at:

```
http://127.0.0.1:7860
```

---

## Project Structure

```
text-detective/
│
├── app.py              # Gradio UI — entry point
├── nlp_analyzer.py     # NLP logic (analyze_text function)
├── requirements.txt    # Python dependencies
├── Procfile            # Render / Heroku start command
├── .gitignore
├── README.md
│
└── nlp 5(1).ipynb      # Original development notebook (reference only)
```

---

## Deployment on Render

### Build Command

```bash
pip install -r requirements.txt && python -m spacy download en_core_web_sm
```

### Start Command

```bash
python app.py
```

### Environment

| Setting | Value |
|---|---|
| Runtime | Python 3 |
| Build Command | `pip install -r requirements.txt && python -m spacy download en_core_web_sm` |
| Start Command | `python app.py` |
| Port | Render injects `PORT`; the app reads `os.environ.get("PORT", 7860)` automatically |

> **Note**: The application binds to `0.0.0.0` and uses the `PORT` environment
> variable automatically, so no additional Render configuration is needed.

---

## Usage

### Option 1 — Paste text

Type or paste any text into the input box and click **Analyze Text**.

### Option 2 — Upload a file

Drag and drop a `.txt` or `.csv` file onto the upload area, then click
**Analyze Text**.  Text is extracted automatically and passed through the
same analysis pipeline.

### Clear

Click **Clear** to reset all inputs and results.

---

## License

MIT
