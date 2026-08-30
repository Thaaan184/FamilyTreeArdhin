import { Member, Relationship, Marriage } from '@/types/family';

export interface RelativeSummary {
  parents: Member[];
  spouses: { member: Member; marriage: Marriage }[];
  children: Member[];
  siblings: Member[];
}

export function getMemberRelatives(
  memberId: string,
  members: Member[],
  relationships: Relationship[],
  marriages: Marriage[]
): RelativeSummary {
  const memberMap = new Map<string, Member>(members.map(m => [m.id, m]));

  // Find Parents: relationships where child_id == memberId
  const parentIds = relationships
    .filter(r => r.child_id === memberId)
    .map(r => r.parent_id);
  const parents = parentIds
    .map(id => memberMap.get(id))
    .filter((m): m is Member => !!m);

  // Find Spouses: marriages where spouse1_id == memberId or spouse2_id == memberId
  const memberMarriages = marriages.filter(
    m => m.spouse1_id === memberId || m.spouse2_id === memberId
  );
  const spouses = memberMarriages
    .map(m => {
      const spouseId = m.spouse1_id === memberId ? m.spouse2_id : m.spouse1_id;
      const spouseMember = memberMap.get(spouseId);
      return spouseMember ? { member: spouseMember, marriage: m } : null;
    })
    .filter((item): item is { member: Member; marriage: Marriage } => !!item);

  // Find Children: relationships where parent_id == memberId
  const childIds = relationships
    .filter(r => r.parent_id === memberId)
    .map(r => r.child_id);
  // deduplicate child ids
  const uniqueChildIds = Array.from(new Set(childIds));
  const children = uniqueChildIds
    .map(id => memberMap.get(id))
    .filter((m): m is Member => !!m)
    .sort((a, b) => (a.birth_date || '').localeCompare(b.birth_date || ''));

  // Find Siblings: other children of the same parents
  const siblingIds = new Set<string>();
  parentIds.forEach(pId => {
    relationships
      .filter(r => r.parent_id === pId && r.child_id !== memberId)
      .forEach(r => siblingIds.add(r.child_id));
  });
  const siblings = Array.from(siblingIds)
    .map(id => memberMap.get(id))
    .filter((m): m is Member => !!m)
    .sort((a, b) => (a.birth_date || '').localeCompare(b.birth_date || ''));

  return {
    parents,
    spouses,
    children,
    siblings
  };
}

export function calculateAge(birthDateStr?: string, deathDateStr?: string): { age: number | null; isPassed: boolean } {
  if (!birthDateStr) return { age: null, isPassed: false };
  
  const birthYear = parseInt(birthDateStr.substring(0, 4), 10);
  if (isNaN(birthYear)) return { age: null, isPassed: false };

  if (deathDateStr) {
    const deathYear = parseInt(deathDateStr.substring(0, 4), 10);
    if (!isNaN(deathYear)) {
      return { age: Math.max(0, deathYear - birthYear), isPassed: true };
    }
  }

  const currentYear = new Date().getFullYear();
  return { age: Math.max(0, currentYear - birthYear), isPassed: false };
}

export function formatDateIndo(dateStr?: string): string {
  if (!dateStr) return "-";
  if (dateStr.length === 4) return dateStr; // Just year

  try {
    const [y, m, d] = dateStr.split('-');
    if (!m || !d) return dateStr;
    const months = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];
    const monthName = months[parseInt(m, 10) - 1] || m;
    return `${parseInt(d, 10)} ${monthName} ${y}`;
  } catch {
    return dateStr;
  }
}
