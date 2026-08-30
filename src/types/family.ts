export type Gender = 'M' | 'F';

export interface Member {
  id: string;
  full_name: string;
  nickname: string;
  gender: Gender;
  birth_date: string; // YYYY-MM-DD or YYYY
  birth_place: string;
  death_date?: string; // YYYY-MM-DD or YYYY
  is_alive: boolean;
  photo_url?: string;
  bio?: string;
  phone?: string;
  city: string;
  generation_level: number; // 1 = Grandparents/Founders, 2 = Children, 3 = Grandchildren, 4 = Great-grandchildren
  occupation?: string;
  education?: string;
  notes?: string;
  branch_name?: string; // E.g. "Cabang Anak ke-1", "Cabang Anak ke-2"
  order_in_generation?: number;
}

export interface Relationship {
  id: string;
  parent_id: string;
  child_id: string;
  type: 'biological' | 'adopted';
}

export interface Marriage {
  id: string;
  spouse1_id: string;
  spouse2_id: string;
  marriage_date?: string;
  status: 'active' | 'widowed' | 'divorced';
}

export interface BranchGroup {
  branchId: string;
  branchName: string;
  head: Member;
  spouse?: Member;
  children: Member[];
}

export type ViewMode = 'tree' | 'branch';

export interface FilterState {
  searchQuery: string;
  selectedGeneration: number | 'all';
  selectedBranch: string | 'all';
  statusFilter: 'all' | 'alive' | 'deceased';
  cityFilter: string | 'all';
}
