import React, { useState } from 'react';
import { GitBranch, Info, CornerDownRight } from 'lucide-react';

export default function DependenciesView({ dependencies = { tokens: [], svg: "" } }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTokens = (dependencies.tokens || []).filter(item => {
    return item.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
           item.dep.toLowerCase().includes(searchTerm.toLowerCase()) ||
           item.head_text.toLowerCase().includes(searchTerm.toLowerCase()) ||
           (item.meaning && item.meaning.toLowerCase().includes(searchTerm.toLowerCase()));
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Visual Dependency Tree (style="dep") */}
      <div className="glass-card">
        <div className="card-header">
          <div className="card-title-wrap">
            <div className="card-title-icon" style={{ background: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8' }}>
              <GitBranch size={18} />
            </div>
            <div>
              <h3 className="card-title">Syntactic Dependency Tree Visualizer</h3>
              <p className="card-subtitle">Rendered via spaCy displaCy (style="dep") with directional relation arcs</p>
            </div>
          </div>
        </div>

        <div className="alert-box alert-info" style={{ marginBottom: '14px' }}>
          <Info size={18} />
          <span>
            <strong>Interactive Tree:</strong> Scroll horizontally to inspect full dependency pathways across multi-clause sentences.
          </span>
        </div>

        <div 
          className="dep-scroll-wrapper"
          dangerouslySetInnerHTML={{ __html: dependencies.svg || "<p>No dependency tree available.</p>" }}
        />
      </div>

      {/* Dependency Structure Table */}
      <div className="glass-card">
        <div className="card-header">
          <h3 className="card-title" style={{ fontSize: '1rem' }}>Token Syntactic Relations & Heads</h3>
        </div>

        <div className="table-filter-bar">
          <input
            type="text"
            className="search-input"
            placeholder="Search token, relation (e.g. nsubj, dobj), or head..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="table-container">
          <table className="nlp-table">
            <thead>
              <tr>
                <th>Index</th>
                <th>Dependent Token</th>
                <th>POS</th>
                <th>Syntactic Relation</th>
                <th>Grammatical Function</th>
                <th>Head Token</th>
                <th>Head Index</th>
              </tr>
            </thead>
            <tbody>
              {filteredTokens.map((item, idx) => {
                const isRoot = item.dep === 'ROOT';
                return (
                  <tr key={idx}>
                    <td style={{ color: '#64748b', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>{item.id}</td>
                    <td className="token-cell" style={{ color: isRoot ? '#38bdf8' : '#f8fafc', fontWeight: isRoot ? 700 : 500 }}>
                      {item.text}
                    </td>
                    <td><span className="badge badge-pos">{item.pos}</span></td>
                    <td>
                      <span 
                        className="badge badge-pos" 
                        style={{ 
                          background: isRoot ? 'rgba(56, 189, 248, 0.25)' : 'rgba(129, 140, 248, 0.15)',
                          color: isRoot ? '#38bdf8' : '#a5b4fc',
                          borderColor: isRoot ? '#38bdf8' : 'rgba(129, 140, 248, 0.3)',
                          fontWeight: 700
                        }}
                      >
                        {item.dep}
                      </span>
                    </td>
                    <td style={{ color: '#cbd5e1', fontSize: '0.82rem' }}>{item.meaning}</td>
                    <td style={{ color: '#93c5fd', fontFamily: 'var(--font-mono)' }}>
                      {isRoot ? <em style={{ color: '#38bdf8' }}>SELF (ROOT)</em> : item.head_text}
                    </td>
                    <td style={{ color: '#64748b', fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}>
                      {isRoot ? '—' : item.head_id}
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
