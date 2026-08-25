import React, { useState } from 'react';
import { Layers, Search } from 'lucide-react';

export default function POSTaggingView({ tokens = [] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPOS, setSelectedPOS] = useState("ALL");

  const posList = Array.from(new Set(tokens.map(t => t.POS).filter(Boolean)));

  const filteredTokens = tokens.filter(tok => {
    const matchesSearch = tok.Token.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (tok.Lemma && tok.Lemma.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesPOS = selectedPOS === "ALL" || tok.POS === selectedPOS;
    return matchesSearch && matchesPOS;
  });

  const getPOSBadgeClass = (pos) => {
    switch (pos) {
      case 'NOUN': return 'badge-noun';
      case 'PROPN': return 'badge-propn';
      case 'VERB':
      case 'AUX': return 'badge-verb';
      case 'ADJ': return 'badge-adj';
      case 'ADV': return 'badge-adv';
      default: return 'badge-pos';
    }
  };

  return (
    <div className="glass-card">
      <div className="card-header">
        <div className="card-title-wrap">
          <div className="card-title-icon" style={{ background: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8' }}>
            <Layers size={18} />
          </div>
          <div>
            <h3 className="card-title">Part-of-Speech (POS) Tagging Analysis</h3>
            <p className="card-subtitle">Universal POS tags and fine-grained Penn Treebank tags from spaCy</p>
          </div>
        </div>
      </div>

      <div className="table-filter-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          <button
            className={`sample-pill-btn ${selectedPOS === "ALL" ? "active" : ""}`}
            style={selectedPOS === "ALL" ? { background: '#38bdf8', color: '#090d16', fontWeight: 700 } : {}}
            onClick={() => setSelectedPOS("ALL")}
          >
            All POS ({tokens.length})
          </button>
          {posList.map(pos => (
            <button
              key={pos}
              className="sample-pill-btn"
              style={selectedPOS === pos ? { background: '#818cf8', color: '#090d16', fontWeight: 700 } : {}}
              onClick={() => setSelectedPOS(pos)}
            >
              {pos} ({tokens.filter(t => t.POS === pos).length})
            </button>
          ))}
        </div>

        <input
          type="text"
          className="search-input"
          placeholder="Filter tokens or lemma..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="table-container">
        <table className="nlp-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Token</th>
              <th>Lemma</th>
              <th>Universal POS</th>
              <th>Detailed Tag (Fine-grained)</th>
              <th>Stopword</th>
              <th>Punctuation</th>
            </tr>
          </thead>
          <tbody>
            {filteredTokens.map((tok, idx) => (
              <tr key={idx}>
                <td style={{ color: '#64748b', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>{idx + 1}</td>
                <td className="token-cell" style={{ color: '#f8fafc' }}>{tok.Token}</td>
                <td style={{ color: '#93c5fd', fontFamily: 'var(--font-mono)' }}>{tok.Lemma}</td>
                <td>
                  <span className={`badge ${getPOSBadgeClass(tok.POS)}`}>{tok.POS}</span>
                </td>
                <td>
                  <span className="badge badge-pos" style={{ background: 'rgba(255, 255, 255, 0.05)', color: '#cbd5e1' }}>
                    {tok['Detailed POS'] || tok.Tag}
                  </span>
                </td>
                <td>
                  <span className={`badge ${tok.Stopword === 'Yes' ? 'badge-yes' : 'badge-no'}`}>
                    {tok.Stopword}
                  </span>
                </td>
                <td>
                  <span className={`badge ${tok.Punctuation === 'Yes' ? 'badge-yes' : 'badge-no'}`}>
                    {tok.Punctuation}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
