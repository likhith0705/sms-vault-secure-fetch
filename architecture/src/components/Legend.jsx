import React from 'react';

export const Legend = () => {
  const legendItems = [
    { label: 'User / Actor', color: '#3b82f6' },
    { label: 'Mobile App / Automation', color: '#10b981' },
    { label: 'Google Cloud Platform', color: '#f59e0b' },
    { label: 'Command Processing', color: '#8b5cf6' },
    { label: 'Cloud Firestore Database', color: '#ec4899' },
    { label: 'Response / External Gateway', color: '#ef4444' },
    { label: 'Message Formatting', color: '#14b8a6' },
  ];

  return (
    <div className="legend-card">
      <div className="legend-title">Architecture Legend</div>
      <div className="legend-items-grid">
        {legendItems.map((item) => (
          <div key={item.label} className="legend-item">
            <div className="legend-dot" style={{ '--dot-color': item.color }} />
            <span className="legend-label">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
