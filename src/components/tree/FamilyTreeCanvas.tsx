'use client';

import React, { useMemo, useCallback, useState, useRef } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  useReactFlow,
  ReactFlowProvider,
  Panel,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { useFamily } from '@/context/FamilyContext';
import { CustomMemberNode } from './CustomMemberNode';
import { MarriageNode } from './MarriageNode';
import { buildFamilyTreeGraph } from '@/lib/treeLayout';
import {
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Layers,
  Sparkles,
  Info,
  UserPlus,
  Compass,
} from 'lucide-react';

const nodeTypes = {
  memberNode: CustomMemberNode,
  marriageNode: MarriageNode,
};

function TreeCanvasInner() {
  const {
    members,
    relationships,
    marriages,
    filter,
    isAdmin,
    openAddMember,
  } = useFamily();

  const [showMiniMap, setShowMiniMap] = useState(false);
  const reactFlowInstance = useReactFlow();

  // Compute graph nodes and edges
  const { initialNodes, initialEdges } = useMemo(() => {
    const { nodes, edges } = buildFamilyTreeGraph(
      members,
      relationships,
      marriages,
      filter.searchQuery,
      filter.selectedBranch
    );
    return { initialNodes: nodes, initialEdges: edges };
  }, [members, relationships, marriages, filter.searchQuery, filter.selectedBranch]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Sync state when data changes
  React.useEffect(() => {
    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [initialNodes, initialEdges, setNodes, setEdges]);

  const handleFitView = useCallback(() => {
    reactFlowInstance.fitView({ padding: 0.2, duration: 400 });
  }, [reactFlowInstance]);

  const handleZoomIn = useCallback(() => {
    reactFlowInstance.zoomIn({ duration: 250 });
  }, [reactFlowInstance]);

  const handleZoomOut = useCallback(() => {
    reactFlowInstance.zoomOut({ duration: 250 });
  }, [reactFlowInstance]);

  return (
    <div className="relative w-full h-[calc(100vh-140px)] min-h-[580px] bg-[#FAF7F2] rounded-2xl border border-heritage-border shadow-warm overflow-hidden">
      {/* Top Background Pattern & Watermark */}
      <div className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(#D3C5AB_1px,transparent_1px)] [background-size:20px_20px]" />

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.15, maxZoom: 1.2, minZoom: 0.4 }}
        minZoom={0.2}
        maxZoom={1.8}
        proOptions={{ hideAttribution: true }}
        className="touch-none"
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={24}
          size={1.2}
          color="#D0C5AA"
        />

        {/* Floating Custom Controls Top-Right */}
        <Panel position="top-right" className="flex flex-col gap-2 m-4">
          <div className="flex flex-col bg-white/90 backdrop-blur-md p-1.5 rounded-xl border border-heritage-border shadow-warm">
            <button
              onClick={handleZoomIn}
              title="Perbesar (Zoom In)"
              className="p-2 hover:bg-heritage-paper rounded-lg text-heritage-charcoal transition-colors"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={handleZoomOut}
              title="Perkecil (Zoom Out)"
              className="p-2 hover:bg-heritage-paper rounded-lg text-heritage-charcoal transition-colors"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={handleFitView}
              title="Pusatkan Tampilan (Fit View)"
              className="p-2 hover:bg-heritage-paper rounded-lg text-heritage-charcoal transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <div className="h-px bg-heritage-border my-1" />
            <button
              onClick={() => setShowMiniMap(!showMiniMap)}
              title="Peta Mini (MiniMap)"
              className={`p-2 rounded-lg transition-colors ${
                showMiniMap
                  ? 'bg-heritage-olive text-white'
                  : 'hover:bg-heritage-paper text-heritage-charcoal'
              }`}
            >
              <Layers className="w-4 h-4" />
            </button>
          </div>

          {isAdmin && (
            <button
              onClick={() => openAddMember()}
              className="flex items-center gap-1.5 px-3 py-2 bg-heritage-olive hover:bg-heritage-oliveDark text-white text-xs font-semibold rounded-xl shadow-warm transition-all transform hover:scale-105"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Tambah Anggota</span>
            </button>
          )}
        </Panel>

        {/* Legend Overlay Bottom-Left */}
        <Panel position="bottom-left" className="m-4">
          <div className="bg-white/95 backdrop-blur-md p-3 rounded-xl border border-heritage-border shadow-warm text-xs space-y-1.5 max-w-xs">
            <div className="flex items-center gap-1.5 text-heritage-charcoal font-serif font-bold border-b border-heritage-border pb-1">
              <Compass className="w-3.5 h-3.5 text-heritage-terracotta" />
              <span>Petunjuk Bagan Pohon</span>
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-stone-600">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span>Masih Hidup</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-stone-400" />
                <span>Alm / Wafat</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-1 bg-amber-600 rounded" />
                <span>Pernikahan</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-1 bg-heritage-terracotta rounded" />
                <span>Garis Keturunan</span>
              </div>
            </div>
            <p className="text-[10px] text-stone-400 pt-1 italic">
              Klik pada kartu anggota untuk membuka buku profil & silsilah lengkap.
            </p>
          </div>
        </Panel>

        {/* MiniMap if enabled */}
        {showMiniMap && (
          <MiniMap
            nodeStrokeColor="#B8A78A"
            nodeColor="#FAF7F2"
            maskColor="rgba(44, 36, 32, 0.1)"
            className="!bottom-4 !right-4 !bg-white/90 !rounded-xl !border !border-heritage-border !shadow-warm"
          />
        )}
      </ReactFlow>
    </div>
  );
}

export function FamilyTreeCanvas() {
  return (
    <ReactFlowProvider>
      <TreeCanvasInner />
    </ReactFlowProvider>
  );
}
