import React from 'react';
import { Share2, ArrowRight, Info } from 'lucide-react';

export default function RelationshipsView({ relationships = [], entities = [] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="glass-card">
        <div className="card-header">
          <div className="card-title-wrap">
            <div className="card-title-icon" style={{ background: 'rgba(52, 211, 153, 0.15)', color: '#34d399' }}>
              <Share2 size={18} />
            </div>
            <div>
              <h3 className="card-title">Named-Entity Contextual Relationships</h3>
              <p className="card-subtitle">Syntactic & contextual relations inferred from entity co-occurrence and dependency verbs</p>
            </div>
          </div>
        </div>

        <div className="alert-box alert-info" style={{ marginBottom: '18px' }}>
          <Info size={18} />
          <span>
            <strong>Contextual Inference:</strong> Relationships are extracted directly from grammatical connections and shared sentence contexts in your source text.
          </span>
        </div>

        {relationships.length === 0 ? (
          <div className="empty-state">
            <Share2 className="empty-state-icon" />
            <p>
              {entities.length < 2 
                ? "At least two entities in the same sentence are required to infer contextual relationships."
                : "No direct contextual relationships detected between entities."}
            </p>
          </div>
        ) : (
          <div className="relationships-grid">
            {relationships.map((rel, idx) => (
              <div key={idx} className="rel-card">
                <div className="rel-header">
                  <div className="rel-entity-box">
                    <span className="rel-entity-name">{rel.source}</span>
                    <span className="badge badge-ner" style={{ width: 'fit-content', fontSize: '0.65rem' }}>{rel.source_label}</span>
                  </div>

                  <div className="rel-connector">
                    <span className="rel-verb-badge">{rel.relation}</span>
                    <span className="rel-arrow">&rarr;</span>
                  </div>

                  <div className="rel-entity-box" style={{ textAlign: 'right', alignItems: 'flex-end' }}>
                    <span className="rel-entity-name">{rel.target}</span>
                    <span className="badge badge-pos" style={{ width: 'fit-content', fontSize: '0.65rem' }}>{rel.target_label}</span>
                  </div>
                </div>

                <div className="rel-sentence">
                  "{rel.sentence}"
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Relationships Table View */}
      {relationships.length > 0 && (
        <div className="glass-card">
          <div className="card-header">
            <h3 className="card-title" style={{ fontSize: '1rem' }}>Relationship Triples</h3>
          </div>

          <div className="table-container">
            <table className="nlp-table">
              <thead>
                <tr>
                  <th>Source Entity</th>
                  <th>Source Type</th>
                  <th>Relationship / Predicate</th>
                  <th>Target Entity</th>
                  <th>Target Type</th>
                  <th>Context Type</th>
                </tr>
              </thead>
              <tbody>
                {relationships.map((rel, idx) => (
                  <tr key={idx}>
                    <td className="token-cell" style={{ color: '#38bdf8' }}>{rel.source}</td>
                    <td><span className="badge badge-ner">{rel.source_label}</span></td>
                    <td style={{ color: '#34d399', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>{rel.relation}</td>
                    <td className="token-cell" style={{ color: '#c084fc' }}>{rel.target}</td>
                    <td><span className="badge badge-pos">{rel.target_label}</span></td>
                    <td style={{ color: '#94a3b8', fontSize: '0.78rem' }}>{rel.confidence}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
