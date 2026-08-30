import { Node, Edge, MarkerType } from '@xyflow/react';
import { Member, Relationship, Marriage } from '@/types/family';

export interface TreeGraphData {
  nodes: Node[];
  edges: Edge[];
}

export function buildFamilyTreeGraph(
  members: Member[],
  relationships: Relationship[],
  marriages: Marriage[],
  searchQuery: string = '',
  selectedBranch: string = 'all'
): TreeGraphData {
  const nodes: Node[] = [];
  const edges: Edge[] = [];

  const memberMap = new Map<string, Member>(members.map(m => [m.id, m]));
  const marriageMap = new Map<string, Marriage>(marriages.map(m => [m.id, m]));

  // Generation levels available
  const gen1Members = members.filter(m => m.generation_level === 1);
  const gen2Members = members.filter(m => m.generation_level === 2);
  const gen3Members = members.filter(m => m.generation_level === 3);
  const gen4Members = members.filter(m => m.generation_level === 4);

  // Group Gen 2 into branches
  // Branch 1: gen2-anak1 + spouse
  // Branch 2: gen2-anak2 + spouse
  // Branch 3: gen2-anak3 + spouse
  const gen2BiologicalChildren = gen2Members.filter(m => 
    relationships.some(r => r.child_id === m.id && gen1Members.some(g1 => g1.id === r.parent_id))
  ).sort((a, b) => (a.order_in_generation || 0) - (b.order_in_generation || 0));

  // Fallback if no explicit relationships defined yet: sort by birth_date
  const primaryGen2 = gen2BiologicalChildren.length > 0 ? gen2BiologicalChildren : gen2Members.filter(m => !m.nickname?.toLowerCase().includes('menantu'));

  // Calculate layout parameters
  const NODE_WIDTH = 220;
  const NODE_HEIGHT = 160;
  const SPOUSE_GAP = 50;
  const MARRIAGE_NODE_SIZE = 28;
  const BRANCH_SPACING = 90;

  // Let's compute branch subtrees widths first for balanced centering
  interface BranchLayoutInfo {
    childMember: Member;
    spouseMember?: Member;
    marriage?: Marriage;
    grandchildren: Member[];
    width: number;
    startX: number;
    marriageX: number;
  }

  const branchInfos: BranchLayoutInfo[] = [];

  primaryGen2.forEach(child => {
    // Find spouse
    const marriage = marriages.find(m => m.spouse1_id === child.id || m.spouse2_id === child.id);
    const spouseId = marriage ? (marriage.spouse1_id === child.id ? marriage.spouse2_id : marriage.spouse1_id) : undefined;
    const spouse = spouseId ? memberMap.get(spouseId) : undefined;

    // Find children (Gen 3)
    const childIds = relationships
      .filter(r => r.parent_id === child.id || (spouseId && r.parent_id === spouseId))
      .map(r => r.child_id);
    const uniqueChildIds = Array.from(new Set(childIds));
    const grandchildren = uniqueChildIds
      .map(id => memberMap.get(id))
      .filter((m): m is Member => !!m && m.generation_level === 3)
      .sort((a, b) => (a.birth_date || '').localeCompare(b.birth_date || ''));

    // Width needed by this branch:
    // Parents width: child + spouse + gap
    const parentsWidth = spouse ? (NODE_WIDTH * 2 + SPOUSE_GAP) : NODE_WIDTH;
    // Children width: grandchildren.length * (NODE_WIDTH + 30)
    const childrenWidth = Math.max(1, grandchildren.length) * (NODE_WIDTH + 30) - 30;
    const branchWidth = Math.max(parentsWidth, childrenWidth, 380);

    branchInfos.push({
      childMember: child,
      spouseMember: spouse,
      marriage,
      grandchildren,
      width: branchWidth,
      startX: 0,
      marriageX: 0
    });
  });

  // Calculate X offsets for each Gen 2 branch
  let currentX = 100;
  branchInfos.forEach(b => {
    b.startX = currentX;
    // marriage position is center of parents
    if (b.spouseMember) {
      const parentBlockWidth = NODE_WIDTH * 2 + SPOUSE_GAP;
      const blockStart = b.startX + (b.width - parentBlockWidth) / 2;
      b.marriageX = blockStart + NODE_WIDTH + SPOUSE_GAP / 2;
    } else {
      b.marriageX = b.startX + b.width / 2;
    }
    currentX += b.width + BRANCH_SPACING;
  });

  const totalBranchesWidth = currentX - 100 - BRANCH_SPACING;
  const centerX = 100 + (totalBranchesWidth > 0 ? totalBranchesWidth / 2 : 500);

  // ==========================================
  // 1. PLACE GENERATION 1 (SESEPUH) at Y = 60
  // ==========================================
  const GEN1_Y = 60;
  const gen1Marriage = marriages.find(m => 
    gen1Members.some(g => g.id === m.spouse1_id) && gen1Members.some(g => g.id === m.spouse2_id)
  );

  let gen1MarriageNodeId: string | null = null;

  if (gen1Members.length >= 2) {
    const kakek = gen1Members.find(m => m.gender === 'M') || gen1Members[0];
    const nenek = gen1Members.find(m => m.gender === 'F') || gen1Members[1];

    const kakekX = centerX - NODE_WIDTH - SPOUSE_GAP / 2;
    const nenekX = centerX + SPOUSE_GAP / 2;

    nodes.push({
      id: kakek.id,
      type: 'memberNode',
      position: { x: kakekX, y: GEN1_Y },
      data: { member: kakek, isHighlighted: matchesSearch(kakek, searchQuery) }
    });

    nodes.push({
      id: nenek.id,
      type: 'memberNode',
      position: { x: nenekX, y: GEN1_Y },
      data: { member: nenek, isHighlighted: matchesSearch(nenek, searchQuery) }
    });

    // Gen 1 Marriage Node
    gen1MarriageNodeId = `marriage-gen1`;
    nodes.push({
      id: gen1MarriageNodeId,
      type: 'marriageNode',
      position: { x: centerX - MARRIAGE_NODE_SIZE / 2, y: GEN1_Y + NODE_HEIGHT / 2 - MARRIAGE_NODE_SIZE / 2 },
      data: { marriageDate: gen1Marriage?.marriage_date }
    });

    // Edges Kakek -> Marriage & Nenek -> Marriage
    edges.push({
      id: `e-${kakek.id}-${gen1MarriageNodeId}`,
      source: kakek.id,
      target: gen1MarriageNodeId,
      type: 'straight',
      style: { stroke: '#B8A78A', strokeWidth: 2 }
    });

    edges.push({
      id: `e-${nenek.id}-${gen1MarriageNodeId}`,
      source: nenek.id,
      target: gen1MarriageNodeId,
      type: 'straight',
      style: { stroke: '#B8A78A', strokeWidth: 2 }
    });
  } else if (gen1Members.length === 1) {
    const singleFounder = gen1Members[0];
    nodes.push({
      id: singleFounder.id,
      type: 'memberNode',
      position: { x: centerX - NODE_WIDTH / 2, y: GEN1_Y },
      data: { member: singleFounder, isHighlighted: matchesSearch(singleFounder, searchQuery) }
    });
  }

  // ==========================================
  // 2. PLACE GENERATION 2 (ANAK & MENANTU) at Y = 360
  // ==========================================
  const GEN2_Y = 360;

  branchInfos.forEach((b, idx) => {
    const parentBlockWidth = b.spouseMember ? (NODE_WIDTH * 2 + SPOUSE_GAP) : NODE_WIDTH;
    const parentBlockStart = b.startX + (b.width - parentBlockWidth) / 2;

    const childX = parentBlockStart;
    const childNodeId = b.childMember.id;

    nodes.push({
      id: childNodeId,
      type: 'memberNode',
      position: { x: childX, y: GEN2_Y },
      data: {
        member: b.childMember,
        isHighlighted: matchesSearch(b.childMember, searchQuery),
        branchIndex: idx + 1
      }
    });

    let branchMarriageNodeId: string | null = null;

    if (b.spouseMember) {
      const spouseX = childX + NODE_WIDTH + SPOUSE_GAP;
      const spouseNodeId = b.spouseMember.id;

      nodes.push({
        id: spouseNodeId,
        type: 'memberNode',
        position: { x: spouseX, y: GEN2_Y },
        data: {
          member: b.spouseMember,
          isHighlighted: matchesSearch(b.spouseMember, searchQuery),
          isSpouse: true,
          branchIndex: idx + 1
        }
      });

      // Marriage Node for Branch
      branchMarriageNodeId = `marriage-gen2-${idx}`;
      nodes.push({
        id: branchMarriageNodeId,
        type: 'marriageNode',
        position: { x: childX + NODE_WIDTH + SPOUSE_GAP / 2 - MARRIAGE_NODE_SIZE / 2, y: GEN2_Y + NODE_HEIGHT / 2 - MARRIAGE_NODE_SIZE / 2 },
        data: { marriageDate: b.marriage?.marriage_date }
      });

      // Edges child -> marriage & spouse -> marriage
      edges.push({
        id: `e-${childNodeId}-${branchMarriageNodeId}`,
        source: childNodeId,
        target: branchMarriageNodeId,
        type: 'straight',
        style: { stroke: '#B8A78A', strokeWidth: 2 }
      });

      edges.push({
        id: `e-${spouseNodeId}-${branchMarriageNodeId}`,
        source: spouseNodeId,
        target: branchMarriageNodeId,
        type: 'straight',
        style: { stroke: '#B8A78A', strokeWidth: 2 }
      });
    }

    // Connect Gen 1 to this Gen 2 child
    if (gen1MarriageNodeId) {
      edges.push({
        id: `e-${gen1MarriageNodeId}-${childNodeId}`,
        source: gen1MarriageNodeId,
        target: childNodeId,
        type: 'smoothstep',
        style: { stroke: '#A0522D', strokeWidth: 2.5 },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: '#A0522D',
          width: 14,
          height: 14
        }
      });
    }

    // ==========================================
    // 3. PLACE GENERATION 3 (CUCU) at Y = 660
    // ==========================================
    const GEN3_Y = 660;
    const gcCount = b.grandchildren.length;

    if (gcCount > 0) {
      const gcTotalWidth = gcCount * NODE_WIDTH + (gcCount - 1) * 30;
      const gcStartX = b.marriageX - gcTotalWidth / 2;

      b.grandchildren.forEach((gc, gcIdx) => {
        const gcX = gcStartX + gcIdx * (NODE_WIDTH + 30);
        nodes.push({
          id: gc.id,
          type: 'memberNode',
          position: { x: gcX, y: GEN3_Y },
          data: {
            member: gc,
            isHighlighted: matchesSearch(gc, searchQuery),
            branchIndex: idx + 1
          }
        });

        // Edge from Branch Marriage Node (or Single Parent) to Grandchild
        const parentConnectorSource = branchMarriageNodeId || childNodeId;
        edges.push({
          id: `e-${parentConnectorSource}-${gc.id}`,
          source: parentConnectorSource,
          target: gc.id,
          type: 'smoothstep',
          style: { stroke: '#4A5844', strokeWidth: 2 },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: '#4A5844',
            width: 12,
            height: 12
          }
        });
      });
    }
  });

  return { nodes, edges };
}

function matchesSearch(member: Member, query: string): boolean {
  if (!query || query.trim() === '') return false;
  const q = query.toLowerCase().trim();
  return (
    member.full_name.toLowerCase().includes(q) ||
    Boolean(member.nickname && member.nickname.toLowerCase().includes(q)) ||
    Boolean(member.city && member.city.toLowerCase().includes(q)) ||
    Boolean(member.occupation && member.occupation.toLowerCase().includes(q)) ||
    Boolean(member.birth_place && member.birth_place.toLowerCase().includes(q))
  );
}
