'use client';

import React, { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { Heart } from 'lucide-react';

export interface MarriageNodeData {
  marriageDate?: string;
}

function MarriageNodeComponent({ data }: NodeProps) {
  const { marriageDate } = (data || {}) as unknown as MarriageNodeData;
  const year = marriageDate ? marriageDate.substring(0, 4) : '';

  return (
    <div className="relative flex items-center justify-center">
      {/* Incoming side handles from left & right spouses */}
      <Handle
        type="target"
        position={Position.Left}
        id="left"
        className="!w-2 !h-2 !bg-amber-600 !border !border-white"
      />
      <Handle
        type="target"
        position={Position.Right}
        id="right"
        className="!w-2 !h-2 !bg-amber-600 !border !border-white"
      />

      {/* Center Heart / Ring Badge */}
      <div
        className="w-7 h-7 rounded-full bg-[#FAF7F2] border-2 border-amber-600/70 shadow-sm flex items-center justify-center text-amber-700 hover:scale-110 transition-transform group cursor-default"
        title={marriageDate ? `Tahun Pernikahan: ${year}` : 'Pernikahan'}
      >
        <Heart className="w-3.5 h-3.5 fill-amber-500 text-amber-700" />
        {year && (
          <span className="absolute -bottom-4 text-[9px] font-bold text-amber-900 bg-amber-100/90 px-1 rounded border border-amber-300 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
            {year}
          </span>
        )}
      </div>

      {/* Outgoing bottom handle to children */}
      <Handle
        type="source"
        position={Position.Bottom}
        id="bottom"
        className="!w-2.5 !h-2.5 !bg-heritage-olive !border-2 !border-white"
      />
    </div>
  );
}

export const MarriageNode = memo(MarriageNodeComponent);
