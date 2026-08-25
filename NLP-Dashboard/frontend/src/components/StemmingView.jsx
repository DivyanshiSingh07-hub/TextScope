import React, { useState } from 'react';
import { Scissors, Search, ArrowRight, Info } from 'lucide-react';

export default function StemmingView({ stemming = [] }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStemming = stemming.filter(item => {
    return item.Token.toLowerCase().includes(searchTerm.toLowerCase()) ||
           item.Stem.toLowerCase().includes(searchTerm.toLowerCase()) ||
           (item.Lemma && item.Lemma.toLowerCase().includes(searchTerm.toLowerCase()));
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="glass-card">
        <div className="card-header">
          <div className="card-title-wrap">
            <div className="card-title-icon" style={{ background: 'rgba(251, 113, 133, 0.15)', color: '#fb7185' }}>
              <Scissors size={18} />
            </div>
            <div>
              <h3 className="card-title">Stemming vs Lemmatization Analysis</h3>
              <p className="card-subtitle">Heuristic rule-based suffix stripping (Porter Stemmer) alongside vocabulary lookup</p>
            </div>
          </div>
        </div>

        <div className="alert-box alert-info" style={{ marginBottom: '16px' }}>
          <Info size={18} />
          <span>
            <strong>Stemming</strong> cuts word prefixes/suffixes using algorithmic rules (e.g. "running" &rarr; "run"), whereas <strong>Lemmatization</strong> utilizes linguistic vocabulary & morphological context.
          </span>
        </div>

        <div className="table-filter-bar">
          <input
            type="text"
            className="search-input"
            placeholder="Search token, stem, or lemma..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="table-container">
          <table className="nlp-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Original Token (Surface Form)</th>
                <th></th>
                <th>Porter Stem</th>
                <th>spaCy Lemma</th>
                <th>POS</th>
                <th>Stem == Lemma?</th>
              </tr>
            </thead>
            <tbody>
              {filteredStemming.map((item, idx) => {
                const stemMatchesLemma = item.Stem.toLowerCase() === (item.Lemma || "").toLowerCase();
                return (
                  <tr key={idx}>
                    <td style={{ color: '#64748b', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>{idx + 1}</td>
                    <td className="token-cell">{item.Token}</td>
                    <td style={{ color: '#fb7185', textAlign: 'center' }}><ArrowRight size={14} /></td>
                    <td style={{ color: '#fb7185', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
                      {item.Stem}
                    </td>
                    <td style={{ color: '#38bdf8', fontFamily: 'var(--font-mono)' }}>
                      {item.Lemma}
                    </td>
                    <td><span className="badge badge-pos">{item.POS}</span></td>
                    <td>
                      <span className={`badge ${stemMatchesLemma ? 'badge-yes' : 'badge-no'}`}>
                        {stemMatchesLemma ? 'Identical' : 'Different'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
