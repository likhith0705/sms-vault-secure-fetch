import React from 'react';
import { Handle, Position } from '@xyflow/react';
import * as Icons from 'lucide-react';

export const CustomNode = ({ data, selected }) => {
  const { title, subtitle, description, icon, color, category } = data;

  // Dynamically resolve icon from lucide-react
  const IconComponent = Icons[icon] || Icons.HelpCircle;

  // Custom inline styles for color theme
  const customStyles = {
    '--node-color': color || '#3b82f6',
  };

  return (
    <div 
      className={`custom-node-card ${selected ? 'selected' : ''}`} 
      style={customStyles}
    >
      {/* Target handle on Left */}
      <Handle 
        type="target" 
        position={Position.Left} 
        style={{ top: '50%' }}
        id="left-target"
      />

      <div className="node-header-row">
        <div className="node-icon-wrapper">
          <IconComponent size={18} />
        </div>
        <div className="node-title-area">
          <span className="node-subtitle">{subtitle}</span>
          <span className="node-title">{title}</span>
        </div>
      </div>

      <div className="node-description">
        {description}
      </div>

      {/* Source handle on Right */}
      <Handle 
        type="source" 
        position={Position.Right} 
        style={{ top: '50%' }}
        id="right-source"
      />
    </div>
  );
};
