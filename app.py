import os
import csv
import gradio as gr
from nlp_analyzer import analyze_text

SUPPORTED_EXTENSIONS = {".txt", ".csv"}


def _extract_from_txt(path: str) -> str:
    with open(path, "r", encoding="utf-8", errors="replace") as f:
        return f.read()


def _extract_from_csv(path: str) -> str:
    texts = []
    with open(path, "r", encoding="utf-8", errors="replace", newline="") as f:
        reader = csv.reader(f)
        for row in reader:
            for cell in row:
                cell = cell.strip()
                if cell:
                    texts.append(cell)
    return " ".join(texts)


def extract_text_from_file(file_obj) -> tuple[str, str]:
    if file_obj is None:
        return "", ""

    path: str = file_obj.name
    ext = os.path.splitext(path)[1].lower()

    if ext not in SUPPORTED_EXTENSIONS:
        return "", (
            f"Unsupported file type '{ext}'. "
            f"Please upload a .txt or .csv file."
        )

    try:
        if ext == ".txt":
            text = _extract_from_txt(path)
        elif ext == ".csv":
            text = _extract_from_csv(path)
        else:
            text = ""

        text = text.strip()
        if not text:
            return "", "The uploaded file appears to be empty or contains no readable text."

        return text, ""

    except Exception as exc:
        return "", f"Could not read the file: {exc}"


EMPTY_RESULTS = (
    "", None, None, None, None, "", "", None, None, None, None,
)


def run_analysis(text_input: str, file_obj) -> tuple:
    if file_obj is not None:
        extracted, error = extract_text_from_file(file_obj)
        if error:
            err_result = list(EMPTY_RESULTS)
            err_result[0] = f"**File Error:** {error}"
            return tuple(err_result)
        active_text = extracted
    else:
        active_text = text_input or ""

    if not active_text.strip():
        err_result = list(EMPTY_RESULTS)
        err_result[0] = "**Please enter some text or upload a file before analyzing.**"
        return tuple(err_result)

    return analyze_text(active_text)


def clear_all():
    return ("", None, "", None, None, None, None, None, None, None, None, "", "")


CUSTOM_CSS = """
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap');

/* ─── Reset & Base ─────────────────────────────────────────── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
    --bg-base:        #070b14;
    --bg-card:        rgba(255,255,255,0.04);
    --bg-card-hover:  rgba(255,255,255,0.07);
    --border:         rgba(255,255,255,0.08);
    --border-glow:    rgba(99,179,237,0.35);
    --accent-blue:    #63b3ed;
    --accent-purple:  #b794f4;
    --accent-pink:    #f687b3;
    --accent-cyan:    #76e4f7;
    --text-primary:   #f0f4ff;
    --text-secondary: #8896b0;
    --text-muted:     #4a5568;
    --radius-lg:      16px;
    --radius-md:      10px;
    --radius-sm:      6px;
    --transition:     0.25s cubic-bezier(0.4,0,0.2,1);
    --glow-blue:      0 0 30px rgba(99,179,237,0.25);
    --glow-purple:    0 0 30px rgba(183,148,244,0.25);
}

html, body, .gradio-container {
    font-family: 'Inter', system-ui, sans-serif !important;
    background: var(--bg-base) !important;
    color: var(--text-primary) !important;
    min-height: 100vh;
}

/* ─── Animated Mesh Background ─────────────────────────────── */
.gradio-container::before {
    content: '';
    position: fixed;
    inset: 0;
    z-index: 0;
    background:
        radial-gradient(ellipse 80% 60% at 20% 10%, rgba(99,102,241,0.12) 0%, transparent 60%),
        radial-gradient(ellipse 60% 50% at 80% 80%, rgba(183,148,244,0.10) 0%, transparent 55%),
        radial-gradient(ellipse 50% 40% at 50% 50%, rgba(99,179,237,0.06) 0%, transparent 60%);
    animation: meshDrift 18s ease-in-out infinite alternate;
    pointer-events: none;
}

@keyframes meshDrift {
    0%   { opacity: 1;   transform: scale(1)    rotate(0deg); }
    50%  { opacity: 0.8; transform: scale(1.05) rotate(1deg); }
    100% { opacity: 1;   transform: scale(1)    rotate(-1deg); }
}

/* Decorative floating orbs */
.gradio-container::after {
    content: '';
    position: fixed;
    width: 600px; height: 600px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%);
    top: -200px; right: -150px;
    animation: orbFloat 12s ease-in-out infinite alternate;
    pointer-events: none;
    z-index: 0;
}

@keyframes orbFloat {
    0%   { transform: translate(0, 0) scale(1); }
    100% { transform: translate(-40px, 60px) scale(1.1); }
}

/* Ensure content sits above bg */
.gradio-container > * { position: relative; z-index: 1; }

/* ─── Hero Header ───────────────────────────────────────────── */
.td-hero {
    text-align: center;
    padding: 3.5rem 2rem 2.5rem;
    position: relative;
    overflow: hidden;
}

.td-hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(99,102,241,0.08) 0%, transparent 100%);
    border-bottom: 1px solid var(--border);
}

.td-hero-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: rgba(99,179,237,0.1);
    border: 1px solid rgba(99,179,237,0.25);
    color: var(--accent-cyan);
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    padding: 0.35rem 1rem;
    border-radius: 999px;
    margin-bottom: 1.2rem;
    animation: fadeSlideDown 0.6s ease both;
}

.td-hero-eyebrow::before { content: '◆'; font-size: 0.5rem; }

.td-hero h1 {
    font-size: clamp(2.4rem, 6vw, 4rem);
    font-weight: 900;
    letter-spacing: -2px;
    line-height: 1.05;
    background: linear-gradient(135deg, #fff 0%, var(--accent-blue) 40%, var(--accent-purple) 70%, var(--accent-pink) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 0.75rem;
    animation: fadeSlideDown 0.6s 0.1s ease both;
}

.td-hero .subtitle {
    font-size: 1.05rem;
    color: var(--text-secondary);
    font-weight: 400;
    max-width: 520px;
    margin: 0 auto 1.5rem;
    line-height: 1.6;
    animation: fadeSlideDown 0.6s 0.2s ease both;
}

.td-hero .badge-row {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
    animation: fadeSlideDown 0.6s 0.3s ease both;
}

.td-badge {
    background: rgba(255,255,255,0.05);
    border: 1px solid var(--border);
    color: var(--text-secondary);
    padding: 0.3rem 0.85rem;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.3px;
    transition: all var(--transition);
    cursor: default;
}

.td-badge:hover {
    background: rgba(99,179,237,0.12);
    border-color: rgba(99,179,237,0.4);
    color: var(--accent-cyan);
    transform: translateY(-1px);
}

@keyframes fadeSlideDown {
    from { opacity: 0; transform: translateY(-16px); }
    to   { opacity: 1; transform: translateY(0); }
}

/* ─── Glass Card ────────────────────────────────────────────── */
.glass-card {
    background: var(--bg-card) !important;
    border: 1px solid var(--border) !important;
    border-radius: var(--radius-lg) !important;
    backdrop-filter: blur(20px) !important;
    -webkit-backdrop-filter: blur(20px) !important;
    padding: 1.75rem !important;
    margin-bottom: 1.25rem !important;
    transition: border-color var(--transition), box-shadow var(--transition) !important;
}

.glass-card:hover {
    border-color: var(--border-glow) !important;
    box-shadow: var(--glow-blue) !important;
}

/* ─── Input Section Labels ──────────────────────────────────── */
.inp-label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--accent-blue);
    margin-bottom: 0.6rem;
}

.inp-label::before {
    content: '';
    display: inline-block;
    width: 3px; height: 12px;
    background: linear-gradient(180deg, var(--accent-blue), var(--accent-purple));
    border-radius: 2px;
}

/* ─── OR Divider ────────────────────────────────────────────── */
.or-sep {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin: 1.25rem 0;
    color: var(--text-muted);
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
}

.or-sep::before, .or-sep::after {
    content: '';
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--border), transparent);
}

/* ─── Textbox ───────────────────────────────────────────────── */
#text_input_box textarea {
    background: rgba(255,255,255,0.03) !important;
    border: 1px solid var(--border) !important;
    border-radius: var(--radius-md) !important;
    color: var(--text-primary) !important;
    font-family: 'Inter', sans-serif !important;
    font-size: 0.95rem !important;
    line-height: 1.65 !important;
    padding: 0.85rem 1rem !important;
    transition: border-color var(--transition), box-shadow var(--transition) !important;
    resize: vertical !important;
}

#text_input_box textarea:focus {
    border-color: var(--accent-blue) !important;
    box-shadow: 0 0 0 3px rgba(99,179,237,0.12) !important;
    outline: none !important;
}

#text_input_box textarea::placeholder { color: var(--text-muted) !important; }

/* ─── File Upload ───────────────────────────────────────────── */
#file_upload_box {
    border: 2px dashed var(--border) !important;
    border-radius: var(--radius-md) !important;
    background: rgba(255,255,255,0.02) !important;
    transition: border-color var(--transition), background var(--transition) !important;
    min-height: 90px !important;
}

#file_upload_box:hover {
    border-color: rgba(99,179,237,0.4) !important;
    background: rgba(99,179,237,0.04) !important;
}

#file_upload_box .wrap { padding: 1.2rem !important; }

/* ─── Buttons ───────────────────────────────────────────────── */
.btn-primary {
    background: linear-gradient(135deg, #4f6ef7, #8b5cf6, #c026d3) !important;
    background-size: 200% 200% !important;
    animation: gradShift 4s ease infinite !important;
    border: none !important;
    color: #fff !important;
    font-family: 'Inter', sans-serif !important;
    font-weight: 700 !important;
    font-size: 0.95rem !important;
    border-radius: var(--radius-md) !important;
    padding: 0.75rem 2rem !important;
    letter-spacing: 0.4px !important;
    box-shadow: 0 4px 24px rgba(99,102,241,0.45), 0 1px 3px rgba(0,0,0,0.3) !important;
    transition: transform var(--transition), box-shadow var(--transition) !important;
    cursor: pointer !important;
    position: relative !important;
    overflow: hidden !important;
}

.btn-primary::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
    opacity: 0;
    transition: opacity var(--transition);
}

.btn-primary:hover {
    transform: translateY(-2px) !important;
    box-shadow: 0 8px 32px rgba(99,102,241,0.55), 0 2px 6px rgba(0,0,0,0.3) !important;
}

.btn-primary:hover::after { opacity: 1; }
.btn-primary:active { transform: translateY(0) !important; }

@keyframes gradShift {
    0%   { background-position: 0% 50%; }
    50%  { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
}

.btn-ghost {
    background: transparent !important;
    border: 1px solid var(--border) !important;
    color: var(--text-secondary) !important;
    font-family: 'Inter', sans-serif !important;
    font-weight: 600 !important;
    font-size: 0.9rem !important;
    border-radius: var(--radius-md) !important;
    transition: all var(--transition) !important;
    cursor: pointer !important;
}

.btn-ghost:hover {
    border-color: rgba(248,113,113,0.5) !important;
    color: #fca5a5 !important;
    background: rgba(248,113,113,0.06) !important;
}

/* ─── Section Header ────────────────────────────────────────── */
.sec-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin: 2rem 0 1rem;
}

.sec-header-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px; height: 36px;
    border-radius: 10px;
    font-size: 1.1rem;
    flex-shrink: 0;
}

.sec-header-icon.blue  { background: rgba(99,179,237,0.15); }
.sec-header-icon.purple { background: rgba(183,148,244,0.15); }
.sec-header-icon.green { background: rgba(110,231,183,0.15); }
.sec-header-icon.pink  { background: rgba(246,135,179,0.15); }

.sec-header-text h2 {
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--text-primary);
    letter-spacing: -0.3px;
}

.sec-header-text p {
    font-size: 0.78rem;
    color: var(--text-muted);
    margin-top: 0.1rem;
}

.sec-divider {
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, var(--border), transparent);
    margin-left: 0.5rem;
}

/* ─── Stats Card ────────────────────────────────────────────── */
.stats-wrap {
    background: rgba(255,255,255,0.03);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 1.25rem 1.5rem;
    backdrop-filter: blur(12px);
}

.stats-wrap table {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.9rem;
}

.stats-wrap th {
    text-align: left;
    padding: 0.5rem 0.75rem;
    color: var(--text-muted);
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    border-bottom: 1px solid var(--border);
}

.stats-wrap td {
    padding: 0.55rem 0.75rem;
    border-bottom: 1px solid rgba(255,255,255,0.04);
    color: var(--text-secondary);
    transition: background var(--transition);
}

.stats-wrap tr:hover td { background: rgba(255,255,255,0.03); }
.stats-wrap tr:last-child td { border-bottom: none; }
.stats-wrap strong { color: var(--accent-blue) !important; }

/* ─── Charts ────────────────────────────────────────────────── */
.chart-grid .gr-plot {
    background: rgba(255,255,255,0.03) !important;
    border: 1px solid var(--border) !important;
    border-radius: var(--radius-lg) !important;
    padding: 0.5rem !important;
    transition: border-color var(--transition), transform var(--transition) !important;
}

.chart-grid .gr-plot:hover {
    border-color: var(--border-glow) !important;
    transform: translateY(-2px) !important;
}

/* ─── Tabs ──────────────────────────────────────────────────── */
.td-tabs .tab-nav {
    background: rgba(255,255,255,0.03) !important;
    border: 1px solid var(--border) !important;
    border-radius: var(--radius-lg) var(--radius-lg) 0 0 !important;
    padding: 0.4rem 0.4rem 0 !important;
    display: flex !important;
    gap: 0.2rem !important;
    overflow: hidden !important;
}

.td-tabs .tab-nav button {
    font-family: 'Inter', sans-serif !important;
    font-size: 0.82rem !important;
    font-weight: 600 !important;
    color: var(--text-secondary) !important;
    background: transparent !important;
    border: none !important;
    border-radius: 8px 8px 0 0 !important;
    padding: 0.55rem 1.1rem !important;
    letter-spacing: 0.2px !important;
    transition: all var(--transition) !important;
    position: relative !important;
    white-space: nowrap !important;
    cursor: pointer !important;
}

.td-tabs .tab-nav button:hover {
    color: var(--text-primary) !important;
    background: rgba(255,255,255,0.05) !important;
}

.td-tabs .tab-nav button.selected {
    color: var(--accent-blue) !important;
    background: rgba(99,179,237,0.1) !important;
}

.td-tabs .tab-nav button.selected::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--accent-blue), var(--accent-purple));
    border-radius: 2px 2px 0 0;
}

.td-tabs > .tabitem {
    border: 1px solid var(--border) !important;
    border-top: none !important;
    border-radius: 0 0 var(--radius-lg) var(--radius-lg) !important;
    background: rgba(255,255,255,0.02) !important;
    padding: 1rem !important;
}

/* ─── Dataframes ────────────────────────────────────────────── */
.gr-dataframe table {
    font-size: 0.85rem !important;
    font-family: 'Inter', sans-serif !important;
}

.gr-dataframe th {
    background: rgba(99,179,237,0.08) !important;
    color: var(--accent-blue) !important;
    font-size: 0.72rem !important;
    font-weight: 700 !important;
    letter-spacing: 1.2px !important;
    text-transform: uppercase !important;
    padding: 0.6rem 1rem !important;
    border-bottom: 1px solid rgba(99,179,237,0.2) !important;
}

.gr-dataframe td {
    color: var(--text-secondary) !important;
    padding: 0.5rem 1rem !important;
    border-bottom: 1px solid rgba(255,255,255,0.04) !important;
    font-family: 'JetBrains Mono', monospace !important;
    font-size: 0.82rem !important;
    transition: background var(--transition) !important;
}

.gr-dataframe tr:hover td {
    background: rgba(255,255,255,0.04) !important;
}

/* ─── Entity Visualization ──────────────────────────────────── */
.entity-viz-wrap {
    background: #f8faff;
    border-radius: var(--radius-lg);
    padding: 1.25rem 1.5rem;
    color: #1a202c;
    font-family: 'Inter', sans-serif;
    font-size: 0.95rem;
    line-height: 2;
    min-height: 70px;
    border: 1px solid #e2e8f0;
    box-shadow: inset 0 1px 3px rgba(0,0,0,0.06);
}

/* displaCy entity marks */
.entity-viz-wrap mark {
    border-radius: 4px !important;
    padding: 0.15em 0.4em !important;
    font-weight: 600 !important;
}

/* ─── Scrollbar ─────────────────────────────────────────────── */
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }

/* ─── Gradio Overrides ──────────────────────────────────────── */
.gradio-container .prose h1,
.gradio-container .prose h2,
.gradio-container .prose h3 {
    color: var(--text-primary) !important;
}

.gradio-container label { color: var(--text-secondary) !important; font-size: 0.82rem !important; }

/* Hide default Gradio branding footer */
footer { display: none !important; }

/* Plots transparent background */
.js-plotly-plot .plotly, .js-plotly-plot .plotly .main-svg {
    background: transparent !important;
}

/* ─── Responsive ────────────────────────────────────────────── */
@media (max-width: 640px) {
    .td-hero h1  { letter-spacing: -1px; }
    .td-hero     { padding: 2.5rem 1rem 2rem; }
    .glass-card  { padding: 1.25rem !important; }
}
"""

HEADER_HTML = """
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">

<div class="td-hero">
    <div class="td-hero-eyebrow">NLP Analysis Tool</div>
    <h1>Text Detective</h1>
    <p class="subtitle">Uncover the linguistic structure of any text — powered by spaCy and Plotly</p>
    <div class="badge-row">
        <span class="td-badge">⚡ Tokenization</span>
        <span class="td-badge">🌿 Lemmatization</span>
        <span class="td-badge">🏷️ POS Tagging</span>
        <span class="td-badge">🔍 Named Entities</span>
        <span class="td-badge">🚫 Stopwords</span>
        <span class="td-badge">📊 Statistics</span>
        <span class="td-badge">📈 Visualizations</span>
    </div>
</div>
"""

INPUT_LABEL_TEXT = '<div class="inp-label">Write or paste text</div>'
INPUT_LABEL_FILE = '<div class="inp-label">Upload a file (.txt or .csv)</div>'
OR_DIVIDER       = '<div class="or-sep">or</div>'

SEC_STATS = """
<div class="sec-header">
    <div class="sec-header-icon blue">📊</div>
    <div class="sec-header-text">
        <h2>Text Statistics</h2>
        <p>Counts, ratios and corpus metrics</p>
    </div>
    <div class="sec-divider"></div>
</div>
"""

SEC_CHARTS = """
<div class="sec-header">
    <div class="sec-header-icon purple">📈</div>
    <div class="sec-header-text">
        <h2>Visual Analysis</h2>
        <p>Interactive charts for each NLP dimension</p>
    </div>
    <div class="sec-divider"></div>
</div>
"""

SEC_TABLES = """
<div class="sec-header">
    <div class="sec-header-icon green">🧩</div>
    <div class="sec-header-text">
        <h2>Detailed NLP Breakdown</h2>
        <p>Token-level data across all linguistic categories</p>
    </div>
    <div class="sec-divider"></div>
</div>
"""

SEC_VIZ = """
<div class="sec-header">
    <div class="sec-header-icon pink">🏷️</div>
    <div class="sec-header-text">
        <h2>Entity Visualization</h2>
        <p>spaCy displaCy inline entity highlighting</p>
    </div>
    <div class="sec-divider"></div>
</div>
"""

with gr.Blocks(
    title="Text Detective — spaCy NLP Analyzer",
) as app:

    gr.HTML(HEADER_HTML)

    with gr.Group(elem_classes="glass-card"):
        gr.HTML(INPUT_LABEL_TEXT)
        text_input = gr.Textbox(
            label="",
            placeholder="Paste your text here — or upload a file below…",
            lines=7,
            elem_id="text_input_box",
        )

        gr.HTML(OR_DIVIDER)

        gr.HTML(INPUT_LABEL_FILE)
        file_upload = gr.File(
            label="Drag & drop here or click to browse",
            file_types=[".txt", ".csv"],
            file_count="single",
            elem_id="file_upload_box",
        )

        with gr.Row():
            analyze_btn = gr.Button(
                "🔍  Analyze Text",
                variant="primary",
                elem_classes="btn-primary",
            )
            clear_btn = gr.Button(
                "✕  Clear",
                elem_classes="btn-ghost",
            )

    gr.HTML(SEC_STATS)
    statistics_md = gr.Markdown(elem_classes="stats-wrap")

    gr.HTML(SEC_CHARTS)
    with gr.Row(elem_classes="chart-grid"):
        pos_graph_out      = gr.Plot(label="Part-of-Speech Distribution")
        stopword_graph_out = gr.Plot(label="Stopwords vs Non-Stopwords")
    with gr.Row(elem_classes="chart-grid"):
        entity_graph_out = gr.Plot(label="Named Entity Distribution")
        lemma_graph_out  = gr.Plot(label="Most Frequent Lemmas")

    gr.HTML(SEC_TABLES)
    with gr.Tabs(elem_classes="td-tabs"):

        with gr.Tab("Tokens & Lemmas"):
            token_table = gr.Dataframe(label="Token Analysis", interactive=False)

        with gr.Tab("POS Tagging"):
            pos_table = gr.Dataframe(label="Part-of-Speech Analysis", interactive=False)

        with gr.Tab("NER & Entities"):
            entity_table = gr.Dataframe(label="Named Entity Recognition", interactive=False)

        with gr.Tab("Stopwords"):
            stopword_table = gr.Dataframe(label="Stopword Analysis", interactive=False)

        with gr.Tab("Entity Summary"):
            entity_summary_md = gr.Markdown()

    gr.HTML(SEC_VIZ)
    entity_viz_html = gr.HTML(elem_classes="entity-viz-wrap")

    outputs = [
        statistics_md,
        token_table,
        pos_table,
        entity_table,
        stopword_table,
        entity_summary_md,
        entity_viz_html,
        pos_graph_out,
        stopword_graph_out,
        entity_graph_out,
        lemma_graph_out,
    ]

    analyze_btn.click(fn=run_analysis, inputs=[text_input, file_upload], outputs=outputs)

    clear_btn.click(
        fn=clear_all,
        inputs=[],
        outputs=[
            text_input, file_upload, statistics_md,
            pos_graph_out, stopword_graph_out, entity_graph_out, lemma_graph_out,
            token_table, pos_table, entity_table, stopword_table,
            entity_summary_md, entity_viz_html,
        ],
    )


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 7860))
    app.launch(
        server_name="0.0.0.0",
        server_port=port,
        css=CUSTOM_CSS,
        theme=gr.themes.Base(
            primary_hue="blue",
            neutral_hue="slate",
            font=gr.themes.GoogleFont("Inter"),
        ),
    )
