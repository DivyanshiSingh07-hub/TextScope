import React, { useState } from 'react';
import { Tag, Search, Eye } from 'lucide-react';

export default function EntitiesView({ entities = [], entityVisualization = "", entityCounts = [] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLabel, setSelectedLabel] = useState("ALL");

  const filteredEntities = entities.filter(ent => {
    const matchesSearch = ent.Entity.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ent.Meaning.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLabel = selectedLabel === "ALL" || ent.Label === selectedLabel;
    return matchesSearch && matchesLabel;
  });

  const uniqueLabels = Array.from(new Set(entities.map(e => e.Label)));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Visualizer Card */}
      <div className="glass-card">
        <div className="card-header">
          <div className="card-title-wrap">
            <div className="card-title-icon" style={{ background: 'rgba(192, 132, 252, 0.15)', color: '#c084fc' }}>
              <Eye size={18} />
            </div>
            <div>
              <h3 className="card-title">Named Entity Visualizer</h3>
              <p className="card-subtitle">Rendered using spaCy displaCy (style="ent") with label highlights</p>
            </div>
          </div>
        </div>

        <div 
          className="displacy-container"
          dangerouslySetInnerHTML={{ __html: entityVisualization || "<p>No entities found.</p>" }}
        />
      </div>

      {/* Entity Table & Distribution */}
      <div className="glass-card">
        <div className="card-header">
          <div className="card-title-wrap">
            <div className="card-title-icon" style={{ background: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8' }}>
              <Tag size={18} />
            </div>
            <div>
              <h3 className="card-title">Detected Entities Table</h3>
              <p className="card-subtitle">{entities.length} entities identified across {uniqueLabels.length} distinct categories</p>
            </div>
          </div>
        </div>

        {/* Filter controls */}
        <div className="table-filter-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <button
              className={`sample-pill-btn ${selectedLabel === "ALL" ? "active" : ""}`}
              style={selectedLabel === "ALL" ? { background: '#38bdf8', color: '#090d16', fontWeight: 700 } : {}}
              onClick={() => setSelectedLabel("ALL")}
            >
              All ({entities.length})
            </button>
            {uniqueLabels.map(label => (
              <button
                key={label}
                className="sample-pill-btn"
                style={selectedLabel === label ? { background: '#c084fc', color: '#090d16', fontWeight: 700 } : {}}
                onClick={() => setSelectedLabel(label)}
              >
                {label} ({entities.filter(e => e.Label === label).length})
              </button>
            ))}
          </div>

          <input
            type="text"
            className="search-input"
            placeholder="Search entity name or meaning..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {filteredEntities.length === 0 ? (
          <div className="empty-state">
            <Tag className="empty-state-icon" />
            <p>No named entities match your filter or text.</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="nlp-table">
              <thead>
                <tr>
                  <th>Entity</th>
                  <th>Label</th>
                  <th>Meaning / Explanation</th>
                  <th>Span (Start - End)</th>
                </tr>
              </thead>
              <tbody>
                {filteredEntities.map((ent, idx) => (
                  <tr key={idx}>
                    <td className="token-cell" style={{ color: '#38bdf8' }}>{ent.Entity}</td>
                    <td>
                      <span className="badge badge-ner">{ent.Label}</span>
                    </td>
                    <td style={{ color: '#cbd5e1' }}>{ent.Meaning}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#94a3b8' }}>
                      {ent.Start} &rarr; {ent.End}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
