'use client';

import React, { memo } from 'react';
import { Handle, Position, NodeProps } from '@xyflow/react';
import { Member } from '@/types/family';
import { calculateAge } from '@/lib/familyHelpers';
import { Heart, MapPin, Sparkles } from 'lucide-react';
import { useFamily } from '@/context/FamilyContext';

export interface MemberNodeData {
  member: Member;
  isHighlighted?: boolean;
  isSpouse?: boolean;
  branchIndex?: number;
}

function CustomMemberNodeComponent({ data, selected }: NodeProps) {
  const { member, isHighlighted, isSpouse, branchIndex } = data as unknown as MemberNodeData;
  const { selectMember } = useFamily();

  if (!member) return null;

  const { age, isPassed } = calculateAge(member.birth_date, member.death_date);
  const birthYear = member.birth_date ? member.birth_date.substring(0, 4) : '';
  const deathYear = member.death_date ? member.death_date.substring(0, 4) : '';

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectMember(member.id);
  };

  const getBranchColor = () => {
    if (member.generation_level === 1) return 'border-amber-600/40 bg-amber-50/70 text-amber-900';
    if (branchIndex === 1) return 'border-emerald-700/30 bg-emerald-50/60 text-emerald-900';
    if (branchIndex === 2) return 'border-blue-700/30 bg-blue-50/60 text-blue-900';
    if (branchIndex === 3) return 'border-amber-700/30 bg-amber-50/60 text-amber-900';
    return 'border-heritage-border bg-heritage-cardWarm text-heritage-charcoal';
  };

  return (
    <div
      onClick={handleClick}
      className={`relative w-[220px] rounded-xl border transition-all duration-200 cursor-pointer select-none
        ${isHighlighted
          ? 'ring-4 ring-heritage-terracotta ring-offset-2 scale-105 shadow-warmLg border-heritage-terracotta bg-heritage-card'
          : selected
          ? 'ring-2 ring-heritage-olive ring-offset-1 shadow-warmLg border-heritage-olive bg-heritage-card'
          : 'shadow-warm hover:shadow-warmLg hover:-translate-y-0.5 border-heritage-border bg-heritage-cardWarm hover:bg-heritage-card'
        }
      `}
      style={{
        backgroundImage: 'radial-gradient(#E6DEC8 0.75px, transparent 0.75px)',
        backgroundSize: '12px 12px',
        backgroundColor: '#FCFAF6'
      }}
    >
      {/* Top Handle for incoming parent connectors */}
      <Handle
        type="target"
        position={Position.Top}
        className="!w-2.5 !h-2.5 !bg-heritage-olive !border-2 !border-white"
      />

      {/* Header Accent Line */}
      <div
        className={`h-1.5 w-full rounded-t-xl ${
          !member.is_alive
            ? 'bg-stone-500'
            : member.gender === 'M'
            ? 'bg-[#3b5998]'
            : 'bg-[#b3597a]'
        }`}
      />

      <div className="p-3">
        {/* Top Badges: Generation / Status */}
        <div className="flex items-center justify-between gap-1 mb-2">
          <span
            className={`text-[10px] font-semibold tracking-wider px-2 py-0.5 rounded-full uppercase border ${getBranchColor()}`}
          >
            {member.generation_level === 1 ? 'Sesepuh' : `Gen ${member.generation_level}`}
            {isSpouse && ' • Mnt'}
          </span>

          {/* Living / Deceased Badge */}
          {member.is_alive ? (
            <span className="inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-100/80 text-emerald-800 border border-emerald-300/60">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
              Hidup
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-stone-100 text-stone-700 border border-stone-300">
              Alm/Almh
            </span>
          )}
        </div>

        {/* Avatar and Name */}
        <div className="flex items-center gap-2.5 mb-2">
          <div className="relative flex-shrink-0">
            <img
              src={member.photo_url || (member.gender === 'F' ? 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100' : 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100')}
              alt={member.full_name}
              className={`w-12 h-12 rounded-full object-cover border-2 shadow-sm ${
                !member.is_alive
                  ? 'border-stone-400 grayscale contrast-125'
                  : 'border-heritage-border'
              }`}
            />
            {member.gender === 'M' ? (
              <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-blue-100 border border-blue-400 text-[9px] font-bold text-blue-800 flex items-center justify-center">
                L
              </span>
            ) : (
              <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-rose-100 border border-rose-400 text-[9px] font-bold text-rose-800 flex items-center justify-center">
                P
              </span>
            )}
          </div>

          <div className="min-w-0 flex-1">
            {member.nickname && (
              <div className="text-[11px] font-medium text-heritage-terracotta truncate">
                &ldquo;{member.nickname}&rdquo;
              </div>
            )}
            <h4
              className="font-serif text-sm font-bold text-heritage-charcoal leading-tight truncate"
              title={member.full_name}
            >
              {member.full_name}
            </h4>
            <div className="text-[10px] text-stone-500 flex items-center gap-1 mt-0.5">
              {birthYear ? (
                <span>
                  {birthYear}
                  {deathYear ? ` – ${deathYear}` : ''}
                </span>
              ) : (
                <span>-</span>
              )}
              {age !== null && (
                <span className="text-[9px] text-stone-400 font-normal">
                  ({age} th{isPassed ? ' wafat' : ''})
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Footer City / Location */}
        <div className="pt-1.5 border-t border-heritage-border/70 flex items-center justify-between text-[10px] text-stone-600">
          <div className="flex items-center gap-1 truncate max-w-[130px]" title={member.city}>
            <MapPin className="w-3 h-3 text-heritage-olive flex-shrink-0" />
            <span className="truncate">{member.city || '-'}</span>
          </div>
          <span className="text-[10px] font-semibold text-heritage-olive hover:underline">
            Rincian →
          </span>
        </div>
      </div>

      {/* Bottom Handle for outgoing child connectors */}
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-2.5 !h-2.5 !bg-heritage-terracotta !border-2 !border-white"
      />
      {/* Side Handles for spouse connection */}
      <Handle
        type="source"
        id="right"
        position={Position.Right}
        className="!w-2 !h-2 !bg-amber-600 !border !border-white"
      />
      <Handle
        type="target"
        id="left"
        position={Position.Left}
        className="!w-2 !h-2 !bg-amber-600 !border !border-white"
      />
    </div>
  );
}

export const CustomMemberNode = memo(CustomMemberNodeComponent);
