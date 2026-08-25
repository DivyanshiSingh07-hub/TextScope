import React, { useState } from 'react';
import { ShieldAlert, Search } from 'lucide-react';

export default function StopwordsView({ stopwordsData = [], stopwordsDistribution = { stopwords: 0, non_stopwords: 0 } }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStopwords = stopwordsData.filter(item => {
    return item.Stopword.toLowerCase().includes(searchTerm.toLowerCase()) ||
           item.Lemma.toLowerCase().includes(searchTerm.toLowerCase()) ||
           item.POS.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const totalWords = (stopwordsDistribution.stopwords || 0) + (stopwordsDistribution.non_stopwords || 0);
  const stopwordPct = totalWords > 0 ? (((stopwordsDistribution.stopwords || 0) / totalWords) * 100).toFixed(1) : 0;
  const contentPct = totalWords > 0 ? (((stopwordsDistribution.non_stopwords || 0) / totalWords) * 100).toFixed(1) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Stopword Ratio Chart */}
      <div className="glass-card">
        <div className="card-header">
          <div className="card-title-wrap">
            <div className="card-title-icon" style={{ background: 'rgba(251, 191, 36, 0.15)', color: '#fbbf24' }}>
              <ShieldAlert size={18} />
            </div>
            <div>
              <h3 className="card-title">Stopword Ratio (Stopwords vs Content Words)</h3>
              <p className="card-subtitle">Syntactic function words versus semantic content-bearing vocabulary</p>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem' }}>
            <span style={{ color: '#f59e0b', fontWeight: 600 }}>
              Stopwords: {stopwordsDistribution.stopwords} ({stopwordPct}%)
            </span>
            <span style={{ color: '#34d399', fontWeight: 600 }}>
              Content / Non-Stopwords: {stopwordsDistribution.non_stopwords} ({contentPct}%)
            </span>
          </div>

          <div style={{ height: '14px', borderRadius: '999px', display: 'flex', overflow: 'hidden', background: 'rgba(255, 255, 255, 0.05)' }}>
            <div 
              style={{ 
                width: `${stopwordPct}%`, 
                background: 'linear-gradient(90deg, #f59e0b, #fb7185)', 
                transition: 'width 0.5s ease' 
              }} 
            />
            <div 
              style={{ 
                width: `${contentPct}%`, 
                background: 'linear-gradient(90deg, #34d399, #38bdf8)', 
                transition: 'width 0.5s ease' 
              }} 
            />
          </div>
        </div>
      </div>

      {/* Stopwords Table */}
      <div className="glass-card">
        <div className="card-header">
          <h3 className="card-title" style={{ fontSize: '1rem' }}>Detected Stopwords in Context ({stopwordsData.length})</h3>
        </div>

        <div className="table-filter-bar">
          <input
            type="text"
            className="search-input"
            placeholder="Search stopword, lemma, or POS..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="table-container">
          <table className="nlp-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Stopword Token</th>
                <th>Lemma</th>
                <th>POS Category</th>
              </tr>
            </thead>
            <tbody>
              {filteredStopwords.map((item, idx) => (
                <tr key={idx}>
                  <td style={{ color: '#64748b', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>{idx + 1}</td>
                  <td className="token-cell" style={{ color: '#f59e0b' }}>{item.Stopword}</td>
                  <td style={{ color: '#93c5fd', fontFamily: 'var(--font-mono)' }}>{item.Lemma}</td>
                  <td><span className="badge badge-pos">{item.POS}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
