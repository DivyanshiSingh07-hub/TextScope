import spacy
import pandas as pd
from collections import Counter
from typing import Dict, Any, List, Optional
from spacy import displacy
from nltk.stem import PorterStemmer

# Load spaCy model
nlp = spacy.load("en_core_web_sm")
stemmer = PorterStemmer()

def extract_entity_relationships(doc) -> List[Dict[str, Any]]:
    """
    Lightweight contextual relationship representation inferred from entities
    and their sentence/dependency context, clearly labeled as inferred.
    """
    relationships = []
    
    # Process per sentence
    for sent in doc.sents:
        sent_ents = [ent for ent in doc.ents if ent.start >= sent.start and ent.end <= sent.end]
        if len(sent_ents) < 2:
            continue
            
        # Analyze entity pairs in sentence
        for i in range(len(sent_ents)):
            for j in range(i + 1, len(sent_ents)):
                ent1 = sent_ents[i]
                ent2 = sent_ents[j]
                
                # Check for verbal / relational connection between entities in dependency tree
                # Find root verb or connecting tokens between entities
                ent1_root = ent1.root
                ent2_root = ent2.root
                
                # Find common ancestor / connecting verb
                common_ancestor = None
                curr = ent1_root
                ent1_ancestors = set(ent1_root.ancestors)
                ent1_ancestors.add(ent1_root)
                
                curr2 = ent2_root
                ent2_ancestors = set(ent2_root.ancestors)
                ent2_ancestors.add(ent2_root)
                
                connecting_tokens = []
                # Find tokens between the two entities in sentence
                start_tok = min(ent1.end, ent2.end)
                end_tok = max(ent1.start, ent2.start)
                
                relation_label = "associated with"
                
                # Look for verbs or prepositions between them
                between_tokens = [tok for tok in sent if start_tok <= tok.i < end_tok]
                verbs_between = [tok.lemma_ for tok in between_tokens if tok.pos_ in ("VERB", "AUX")]
                
                if verbs_between:
                    relation_label = " ".join(verbs_between)
                elif ent1_root.head == ent2_root:
                    relation_label = ent1_root.dep_
                elif ent2_root.head == ent1_root:
                    relation_label = ent2_root.dep_
                elif ent1_root.head == ent2_root.head and ent1_root.head.pos_ in ("VERB", "AUX"):
                    relation_label = ent1_root.head.lemma_
                
                relationships.append({
                    "source": ent1.text,
                    "source_label": ent1.label_,
                    "target": ent2.text,
                    "target_label": ent2.label_,
                    "relation": relation_label,
                    "sentence": sent.text.strip(),
                    "confidence": "Contextual Inference"
                })
                
    return relationships

def analyze_text(text: str) -> Dict[str, Any]:
    """
    Core NLP processing function.
    Preserves all logic from the uploaded Jupyter notebook exactly,
    extended with stemming, morphology, dependency visualization, and relationships.
    """
    if not text or not text.strip():
        return {
            "error": "Please enter some text!",
            "is_empty": True,
            "statistics": {
                "total_tokens": 0,
                "words": 0,
                "unique_lemmas": 0,
                "stopwords": 0,
                "non_stopwords": 0,
                "punctuation": 0,
                "nouns": 0,
                "verbs": 0,
                "adjectives": 0,
                "adverbs": 0,
                "entities": 0
            },
            "tokens": [],
            "pos": [],
            "pos_distribution": [],
            "entities": [],
            "entity_counts": [],
            "stopwords_data": [],
            "stopwords_distribution": {"stopwords": 0, "non_stopwords": 0},
            "lemma_frequencies": [],
            "stemming": [],
            "morphology": [],
            "dependencies": {
                "tokens": [],
                "svg": ""
            },
            "relationships": [],
            "entities_text": "No named entities detected.",
            "entity_visualization": "<p style=\"font-family: Arial;\">No named entities detected.</p>",
            "statistics_markdown": ""
        }

    doc = nlp(text)

    # ==================================================
    # TOKENIZATION + LEMMATIZATION + POS (from notebook)
    # ==================================================
    token_data = []
    stemming_data = []
    morphology_data = []
    dep_token_data = []

    for token in doc:
        # Notebook token structure
        token_data.append({
            "Token": token.text,
            "Lemma": token.lemma_,
            "POS": token.pos_,
            "Detailed POS": token.tag_,
            "Stopword": "Yes" if token.is_stop else "No",
            "Punctuation": "Yes" if token.is_punct else "No"
        })

        # Stemming extension
        stem = stemmer.stem(token.text)
        stemming_data.append({
            "Token": token.text,
            "Lemma": token.lemma_,
            "Stem": stem,
            "POS": token.pos_
        })

        # Morphology extension
        morph_dict = token.morph.to_dict()
        morph_str = str(token.morph) if str(token.morph) else "None"
        morphology_data.append({
            "Token": token.text,
            "POS": token.pos_,
            "Tag": token.tag_,
            "Morphology": morph_str,
            "Features": morph_dict
        })

        # Dependency token structure
        dep_token_data.append({
            "id": token.i,
            "text": token.text,
            "lemma": token.lemma_,
            "pos": token.pos_,
            "tag": token.tag_,
            "dep": token.dep_,
            "meaning": spacy.explain(token.dep_) or "Unknown",
            "head_id": token.head.i,
            "head_text": token.head.text,
            "children": [child.i for child in token.children]
        })

    # ==================================================
    # POS (from notebook: excludes punctuation and spaces)
    # ==================================================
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

    # ==================================================
    # NER / ENTITIES (from notebook)
    # ==================================================
    entity_data = []
    for ent in doc.ents:
        entity_data.append({
            "Entity": ent.text,
            "Label": ent.label_,
            "Meaning": spacy.explain(ent.label_) or "Unknown",
            "Start": ent.start_char,
            "End": ent.end_char
        })

    # Entity label distribution for charts
    entity_counts_dict = Counter(ent.label_ for ent in doc.ents)
    entity_counts = [
        {
            "Label": label,
            "Meaning": spacy.explain(label) or "Unknown",
            "Count": count
        }
        for label, count in entity_counts_dict.most_common()
    ]

    # ==================================================
    # STOPWORDS (from notebook)
    # ==================================================
    stopword_data = []
    for token in doc:
        if token.is_stop:
            stopword_data.append({
                "Stopword": token.text,
                "Lemma": token.lemma_,
                "POS": token.pos_
            })

    # ==================================================
    # ENTITY DISPLAY & DISPLACY HTML (from notebook)
    # ==================================================
    if doc.ents:
        entities_text = "\n".join(
            f"**{ent.text}** → `{ent.label_}` ({spacy.explain(ent.label_)})"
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
        <p style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #94a3b8; padding: 12px; text-align: center;">
            No named entities detected in this text.
        </p>
        """

    # ==================================================
    # DEPENDENCY VISUALIZATION (displacy style="dep")
    # ==================================================
    try:
        # Generate clean displacy dependency SVG
        dep_svg = displacy.render(
            doc,
            style="dep",
            page=False,
            options={"compact": False, "distance": 110, "color": "#e2e8f0", "bg": "#0f172a"}
        )
    except Exception as e:
        dep_svg = f"<p>Error rendering dependency tree: {str(e)}</p>"

    # ==================================================
    # STATISTICS (from notebook)
    # ==================================================
    total_tokens = len(doc)
    words = [
        token for token in doc
        if token.is_alpha
    ]
    unique_lemmas = set(
        token.lemma_.lower()
        for token in words
    )
    stopwords = sum(
        token.is_stop
        for token in doc
    )
    non_stopwords = len(words) - stopwords
    if non_stopwords < 0:
        non_stopwords = 0

    punctuation = sum(
        token.is_punct
        for token in doc
    )
    nouns = sum(
        token.pos_ in ["NOUN", "PROPN"]
        for token in doc
    )
    verbs = sum(
        token.pos_ in ["VERB", "AUX"]
        for token in doc
    )
    adjectives = sum(
        token.pos_ == "ADJ"
        for token in doc
    )
    adverbs = sum(
        token.pos_ == "ADV"
        for token in doc
    )
    entities = len(doc.ents)

    statistics_markdown = f"""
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

    # ==================================================
    # LEMMA FREQUENCY (from notebook)
    # ==================================================
    lemma_counter = Counter(
        token.lemma_.lower()
        for token in doc
        if token.is_alpha and not token.is_stop
    )
    lemma_frequencies = [
        {"Lemma": lemma, "Frequency": count}
        for lemma, count in lemma_counter.most_common(10)
    ]

    # ==================================================
    # ENTITY RELATIONSHIPS
    # ==================================================
    relationships = extract_entity_relationships(doc)

    return {
        "error": None,
        "is_empty": False,
        "raw_text": text,
        "statistics": {
            "total_tokens": total_tokens,
            "words": len(words),
            "unique_lemmas": len(unique_lemmas),
            "stopwords": stopwords,
            "non_stopwords": non_stopwords,
            "punctuation": punctuation,
            "nouns": nouns,
            "verbs": verbs,
            "adjectives": adjectives,
            "adverbs": adverbs,
            "entities": entities
        },
        "tokens": token_data,
        "pos": token_data,  # Contains Token, POS, Detailed POS, Lemma, Stopword, Punctuation
        "pos_distribution": pos_data,
        "entities": entity_data,
        "entity_counts": entity_counts,
        "stopwords_data": stopword_data,
        "stopwords_distribution": {
            "stopwords": stopwords,
            "non_stopwords": non_stopwords
        },
        "lemma_frequencies": lemma_frequencies,
        "stemming": stemming_data,
        "morphology": morphology_data,
        "dependencies": {
            "tokens": dep_token_data,
            "svg": dep_svg
        },
        "relationships": relationships,
        "entities_text": entities_text,
        "entity_visualization": entity_visualization,
        "statistics_markdown": statistics_markdown
    }
