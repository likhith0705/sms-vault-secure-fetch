import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  ReactFlow, 
  ReactFlowProvider, 
  Background, 
  Controls, 
  MiniMap, 
  useNodesState, 
  useEdgesState, 
  useReactFlow 
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { Header } from './components/Header';
import { Legend } from './components/Legend';
import { Tooltip } from './components/Tooltip';
import { CustomNode } from './components/CustomNode';
import { 
  requestLifecycleNodes, 
  requestLifecycleEdges, 
  deploymentNodes, 
  deploymentEdges 
} from './constants/flowData';
import './styles/custom.css';

// Define the custom node types mapping
const nodeTypes = {
  customNode: CustomNode,
};

const FlowWorkspace = ({ activeTab, setActiveTab }) => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const { fitView } = useReactFlow();

  // Load correct flow based on selected view tab
  useEffect(() => {
    if (activeTab === 'lifecycle') {
      setNodes(requestLifecycleNodes);
      setEdges(requestLifecycleEdges);
    } else {
      setNodes(deploymentNodes);
      setEdges(deploymentEdges);
    }
    // Set view to fit all nodes after a small timeout so DOM has finished rendering
    const timer = setTimeout(() => {
      fitView({ padding: 0.15, duration: 400 });
    }, 100);
    return () => clearTimeout(timer);
  }, [activeTab, setNodes, setEdges, fitView]);

  // Handle tracking mouse moves for hover tooltips
  const handleMouseMove = useCallback((event) => {
    setMousePos({ x: event.clientX, y: event.clientY });
  }, []);

  const onNodeMouseEnter = useCallback((event, node) => {
    setHoveredNode(node);
  }, []);

  const onNodeMouseLeave = useCallback(() => {
    setHoveredNode(null);
  }, []);

  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node);
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  // Determine which node details to display in the side details panel
  const activeDetailsNode = selectedNode || hoveredNode;

  return (
    <div 
      className="dashboard-container" 
      ref={containerRef} 
      onMouseMove={handleMouseMove}
    >
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <div style={{ width: '100%', height: '100%', position: 'relative' }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          onNodeMouseEnter={onNodeMouseEnter}
          onNodeMouseLeave={onNodeMouseLeave}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          fitView
          fitViewOptions={{ padding: 0.15 }}
          minZoom={0.1}
          maxZoom={1.5}
        >
          <Background color="#333" gap={20} size={1} variant="dots" />
          <Controls showInteractive={false} />
          <MiniMap 
            nodeColor={(n) => n.data.color || '#3b82f6'} 
            zoomable 
            pannable 
          />
        </ReactFlow>

        {/* Floating Tooltip details */}
        <Tooltip hoveredNode={hoveredNode} mousePos={mousePos} />

        {/* Static Legend Panel */}
        <Legend />

        {/* Quick Details Sidebar Panel (Right) */}
        <div className="quick-info-overlay">
          <div className="quick-info-title">
            {activeDetailsNode ? 'Selected Component' : 'Quick Instructions'}
          </div>
          <div className="quick-info-body">
            {activeDetailsNode ? (
              <div>
                <strong style={{ color: activeDetailsNode.data.color || '#60a5fa', fontSize: '13px' }}>
                  {activeDetailsNode.data.title}
                </strong>
                <p style={{ margin: '6px 0 2px 0', fontSize: '11px', color: '#e5e7eb' }}>
                  {activeDetailsNode.data.description}
                </p>
                <div style={{ marginTop: '8px', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '6px' }}>
                  <span style={{ fontSize: '10px', color: '#9ca3af', display: 'block' }}>TECHNOLOGY:</span>
                  <span style={{ fontSize: '11px', color: '#d1d5db' }}>{activeDetailsNode.data.technology}</span>
                </div>
                {activeDetailsNode.data.source && (
                  <div style={{ marginTop: '6px' }}>
                    <span style={{ fontSize: '10px', color: '#9ca3af', display: 'block' }}>SOURCE:</span>
                    {activeDetailsNode.data.sourceLink ? (
                      <a 
                        href={activeDetailsNode.data.sourceLink} 
                        className="tooltip-link" 
                        target="_blank" 
                        rel="noreferrer"
                        style={{ fontSize: '11px' }}
                      >
                        {activeDetailsNode.data.source}
                      </a>
                    ) : (
                      <span style={{ fontSize: '11px', color: '#d1d5db' }}>{activeDetailsNode.data.source}</span>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <span>
                Hover or click any workflow card to explore specific details, technical stacks, and direct source file mappings from the SMS Vault repository.
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('lifecycle');

  return (
    <ReactFlowProvider>
      <FlowWorkspace activeTab={activeTab} setActiveTab={setActiveTab} />
    </ReactFlowProvider>
  );
}
