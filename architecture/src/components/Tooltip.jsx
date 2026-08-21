import React from 'react';

export const Tooltip = ({ hoveredNode, mousePos }) => {
  if (!hoveredNode) return null;

  const { title, technology, responsibility, source, sourceLink, color } = hoveredNode.data;

  // Position tooltip relative to the cursor
  const tooltipStyle = {
    top: `${mousePos.y + 15}px`,
    left: `${mousePos.x + 15}px`,
    '--node-color': color || '#3b82f6',
  };

  return (
    <div className="glass-tooltip" style={tooltipStyle}>
      <div className="tooltip-title">
        <span>{title}</span>
      </div>

      <div className="tooltip-section">
        <div className="tooltip-label">Technology</div>
        <div className="tooltip-value">{technology}</div>
      </div>

      <div className="tooltip-section">
        <div className="tooltip-label">Responsibility</div>
        <div className="tooltip-value">{responsibility}</div>
      </div>

      {source && (
        <div className="tooltip-section">
          <div className="tooltip-label">Source File</div>
          <div className="tooltip-value">
            {sourceLink ? (
              <a 
                href={sourceLink} 
                className="tooltip-link"
                target="_blank" 
                rel="noreferrer"
              >
                {source}
              </a>
            ) : (
              source
            )}
          </div>
        </div>
      )}
    </div>
  );
};
