import React, { useState } from 'react';
import { Cpu, Search, Tag } from 'lucide-react';

export default function MorphologyView({ morphology = [] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterEmpty, setFilterEmpty] = useState(false);

  const filteredMorph = morphology.filter(item => {
    const hasFeatures = item.Morphology && item.Morphology !== 'None';
    if (filterEmpty && !hasFeatures) return false;

    return item.Token.toLowerCase().includes(searchTerm.toLowerCase()) ||
           item.POS.toLowerCase().includes(searchTerm.toLowerCase()) ||
           item.Morphology.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="glass-card">
      <div className="card-header">
        <div className="card-title-wrap">
          <div className="card-title-icon" style={{ background: 'rgba(52, 211, 153, 0.15)', color: '#34d399' }}>
            <Cpu size={18} />
          </div>
          <div>
            <h3 className="card-title">Morphological Features & Inflections</h3>
            <p className="card-subtitle">Grammatical categories (Tense, Number, Person, Mood, Aspect, Case) from spaCy</p>
          </div>
        </div>
      </div>

      <div className="table-filter-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            className={`sample-pill-btn ${!filterEmpty ? 'active' : ''}`}
            style={!filterEmpty ? { background: '#38bdf8', color: '#090d16', fontWeight: 700 } : {}}
            onClick={() => setFilterEmpty(false)}
          >
            All Tokens ({morphology.length})
          </button>
          <button
            className={`sample-pill-btn ${filterEmpty ? 'active' : ''}`}
            style={filterEmpty ? { background: '#34d399', color: '#090d16', fontWeight: 700 } : {}}
            onClick={() => setFilterEmpty(true)}
          >
            With Morph Features ({morphology.filter(m => m.Morphology !== 'None').length})
          </button>
        </div>

        <input
          type="text"
          className="search-input"
          placeholder="Search token, feature, or POS..."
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
              <th>POS</th>
              <th>Penn Tag</th>
              <th>Morphological Features String</th>
              <th>Parsed Feature Tags</th>
            </tr>
          </thead>
          <tbody>
            {filteredMorph.map((item, idx) => {
              const featureEntries = Object.entries(item.Features || {});
              return (
                <tr key={idx}>
                  <td style={{ color: '#64748b', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>{idx + 1}</td>
                  <td className="token-cell" style={{ color: '#f8fafc' }}>{item.Token}</td>
                  <td><span className="badge badge-pos">{item.POS}</span></td>
                  <td>
                    <span className="badge badge-pos" style={{ background: 'rgba(255, 255, 255, 0.05)', color: '#94a3b8' }}>
                      {item.Tag}
                    </span>
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: item.Morphology === 'None' ? '#64748b' : '#38bdf8' }}>
                    {item.Morphology}
                  </td>
                  <td>
                    {featureEntries.length === 0 ? (
                      <span style={{ color: '#64748b', fontSize: '0.76rem' }}>—</span>
                    ) : (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                        {featureEntries.map(([k, v], fIdx) => (
                          <span 
                            key={fIdx} 
                            className="badge badge-pos" 
                            style={{ background: 'rgba(52, 211, 153, 0.12)', color: '#6ee7b7', border: '1px solid rgba(52, 211, 153, 0.25)', fontSize: '0.68rem' }}
                          >
                            {k}: {v}
                          </span>
                        ))}
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
