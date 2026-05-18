'use client';

import React, { useCallback, useEffect, useState } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  useNodesState, 
  useEdgesState,
  MarkerType
} from 'reactflow';
import 'reactflow/dist/style.css';
import api from '../lib/api';

interface OperationalTimelineProps {
  projectId: string;
}

export default function OperationalTimeline({ projectId }: OperationalTimelineProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [loading, setLoading] = useState(false);

  const fetchTimeline = useCallback(async () => {
    if (!projectId) return;
    setLoading(true);
    try {
      const response = await api.get(`/projects/${projectId}/timeline`);
      const milestones = response.data;

      const newNodes = milestones.map((m: any, index: number) => ({
        id: m.id,
        data: { 
          label: (
            <div className="p-2">
              <div className="text-[10px] font-bold text-slate-500 mb-1">{new Date(m.date).toLocaleDateString('pt-BR')}</div>
              <div className="text-xs font-semibold text-white">{m.label}</div>
            </div>
          ) 
        },
        position: { x: index * 200, y: 50 },
        draggable: false,
        style: {
          background: m.status === 'DONE' ? 'rgba(16, 185, 129, 0.2)' : m.status === 'IN_PROGRESS' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(30, 41, 59, 0.5)',
          color: '#fff',
          borderRadius: '12px',
          border: m.status === 'DONE' ? '1px solid #10b981' : m.status === 'IN_PROGRESS' ? '1px solid #3b82f6' : '1px solid #334155',
          width: 150,
          boxShadow: m.status === 'IN_PROGRESS' ? '0 0 15px rgba(59, 130, 246, 0.3)' : 'none',
        }
      }));

      const newEdges = [];
      for (let i = 0; i < newNodes.length - 1; i++) {
        newEdges.push({
          id: `e${i}`,
          source: newNodes[i].id,
          target: newNodes[i+1].id,
          animated: milestones[i].status === 'DONE' && milestones[i+1].status !== 'TODO',
          style: { stroke: milestones[i].status === 'DONE' ? '#10b981' : '#475569', strokeWidth: 2 },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: milestones[i].status === 'DONE' ? '#10b981' : '#475569',
          },
        });
      }

      setNodes(newNodes);
      setEdges(newEdges);
    } catch (error) {
      console.error('Erro ao buscar timeline:', error);
    } finally {
      setLoading(false);
    }
  }, [projectId, setNodes, setEdges]);

  useEffect(() => {
    fetchTimeline();
  }, [fetchTimeline]);

  return (
    <div className="h-[250px] w-full bg-slate-900/30 rounded-2xl border border-slate-800 overflow-hidden relative">
      <div className="absolute top-4 left-6 z-10">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
          Timeline de Marcos Operacionais
        </h3>
      </div>
      
      {loading ? (
        <div className="flex items-center justify-center h-full text-slate-500 text-sm">
          Carregando timeline...
        </div>
      ) : (
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          fitView
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          zoomOnScroll={false}
          panOnDrag={true}
        >
          <Background color="#334155" gap={20} />
          <Controls showInteractive={false} className="opacity-50 hover:opacity-100 transition-opacity" />
        </ReactFlow>
      )}
    </div>
  );
}
