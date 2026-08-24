import spacy
import pandas as pd
from collections import Counter
import plotly.express as px
from spacy import displacy

nlp = spacy.load("en_core_web_sm")


def analyze_text(text):
    if not text or not text.strip():
        return (
            "Please enter some text!",
            pd.DataFrame(),
            pd.DataFrame(),
            pd.DataFrame(),
            pd.DataFrame(),
            "No entities found.",
            "",
            None, None, None, None)

    doc = nlp(text)

    token_data = []
    for token in doc:
        token_data.append({
            "Token": token.text,
            "Lemma": token.lemma_,
            "POS": token.pos_,
            "Detailed POS": token.tag_,
            "Stopword": "Yes" if token.is_stop else "No",
            "Punctuation": "Yes" if token.is_punct else "No"
        })
    token_df = pd.DataFrame(token_data)

    pos_counter = Counter(
        token.pos_
        for token in doc
        if not token.is_punct and not token.is_space
    )
    pos_data = []
    for pos, count in pos_counter.most_common():
        pos_data.append({
            "POS": pos,
            "Meaning": spacy.explain(pos) or "Unknown",
            "Count": count
        })
    pos_df = pd.DataFrame(pos_data)

    entity_data = []
    for ent in doc.ents:
        entity_data.append({
            "Entity": ent.text,
            "Label": ent.label_,
            "Meaning": spacy.explain(ent.label_) or "Unknown",
            "Start": ent.start_char,
            "End": ent.end_char
        })
    entity_df = pd.DataFrame(entity_data)

    stopword_data = []
    for token in doc:
        if token.is_stop:
            stopword_data.append({
                "Stopword": token.text,
                "Lemma": token.lemma_,
                "POS": token.pos_
            })
    stopword_df = pd.DataFrame(stopword_data)

    if doc.ents:
        entities_text = "\n".join(
            f"**{ent.text}** -> `{ent.label_}` "
            f"({spacy.explain(ent.label_)})"
            for ent in doc.ents
        )
        entity_visualization = displacy.render(
            doc,
            style="ent",
            page=False
        )
    else:
        entities_text = "No named entities detected."
        entity_visualization = """
        <p style="font-family: Arial;">
            No named entities detected.
        </p>
        """

    total_tokens = len(doc)
    words = [token for token in doc if token.is_alpha]
    unique_lemmas = set(token.lemma_.lower() for token in words)
    stopwords = sum(token.is_stop for token in words)
    non_stopwords = len(words) - stopwords
    punctuation = sum(token.is_punct for token in doc)
    nouns = sum(token.pos_ in ["NOUN", "PROPN"] for token in doc)
    verbs = sum(token.pos_ in ["VERB", "AUX"] for token in doc)
    adjectives = sum(token.pos_ == "ADJ" for token in doc)
    adverbs = sum(token.pos_ == "ADV" for token in doc)
    entities = len(doc.ents)

    statistics = f"""
# Text Detective Report
| Metric | Count |
|---|---:|
| Total Tokens | **{total_tokens}** |
| Words | **{len(words)}** |
| Unique Lemmas | **{len(unique_lemmas)}** |
| Stopwords | **{stopwords}** |
| Punctuation | **{punctuation}** |
| Nouns / Proper Nouns | **{nouns}** |
| Verbs / Auxiliaries | **{verbs}** |
| Adjectives | **{adjectives}** |
| Adverbs | **{adverbs}** |
| Named Entities | **{entities}** |

## Entities

{entities_text}
"""

    pos_graph = px.bar(
        pos_df,
        x="POS",
        y="Count",
        text="Count",
        title="Part-of-Speech Distribution",
        labels={"POS": "Part of Speech", "Count": "Number of Words"}
    )
    pos_graph.update_traces(textposition="outside")

    stopword_graph_df = pd.DataFrame({
        "Type": ["Stopwords", "Non-Stopwords"],
        "Count": [stopwords, non_stopwords]
    })
    stopword_graph = px.pie(
        stopword_graph_df,
        names="Type",
        values="Count",
        title="Stopwords vs Non-Stopwords"
    )

    if entity_df.empty:
        entity_graph = px.bar(
            x=["No Entities"],
            y=[0],
            title="Named Entity Distribution"
        )
    else:
        entity_counts = (
            entity_df["Label"]
            .value_counts()
            .reset_index()
        )
        entity_counts.columns = ["Entity Type", "Count"]
        entity_graph = px.bar(
            entity_counts,
            x="Entity Type",
            y="Count",
            text="Count",
            title="Named Entity Distribution"
        )
        entity_graph.update_traces(textposition="outside")

    lemma_counter = Counter(
        token.lemma_.lower()
        for token in doc
        if token.is_alpha and not token.is_stop
    )
    lemma_df = pd.DataFrame(
        lemma_counter.most_common(10),
        columns=["Lemma", "Frequency"]
    )
    if lemma_df.empty:
        lemma_graph = px.bar(
            x=["No Words"],
            y=[0],
            title="Most Frequent Lemmas"
        )
    else:
        lemma_graph = px.bar(
            lemma_df,
            x="Lemma",
            y="Frequency",
            text="Frequency",
            title="Most Frequent Lemmas"
        )
        lemma_graph.update_traces(textposition="outside")

    return (
        statistics,
        token_df,
        pos_df,
        entity_df,
        stopword_df,
        entities_text,
        entity_visualization,
        pos_graph,
        stopword_graph,
        entity_graph,
        lemma_graph
    )
