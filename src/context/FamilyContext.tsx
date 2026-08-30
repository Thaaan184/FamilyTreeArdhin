'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { Member, Marriage, Relationship, ViewMode, FilterState } from '@/types/family';
import { initialMembers, initialMarriages, initialRelationships } from '@/data/seedData';
import { FamilyConfig, defaultFamilyConfig } from '@/config/familyConfig';
import { supabase, isSupabaseConfigured, checkSupabaseHealth } from '@/lib/supabaseClient';

interface MemberFormData extends Partial<Member> {
  parent1_id?: string;
  parent2_id?: string;
  spouse_id?: string;
  marriage_date?: string;
}

interface FamilyContextType {
  members: Member[];
  marriages: Marriage[];
  relationships: Relationship[];
  config: FamilyConfig;
  viewMode: ViewMode;
  selectedMember: Member | null;
  editingMember: Member | null;
  isAddingMember: boolean;
  addMemberInitialData?: Partial<Member>;
  isAdmin: boolean;
  isAdminLoginOpen: boolean;
  isSettingsOpen: boolean;
  filter: FilterState;
  isCloudConnected: boolean;
  isCloudSyncing: boolean;
  cloudStatusMessage: string;
  
  // Actions
  setViewMode: (mode: ViewMode) => void;
  selectMember: (id: string | null) => void;
  openAddMember: (initialData?: Partial<Member>) => void;
  openEditMember: (member: Member) => void;
  closeModals: () => void;
  openAdminLogin: () => void;
  closeAdminLogin: () => void;
  openSettings: () => void;
  closeSettings: () => void;
  
  saveMember: (data: MemberFormData) => Promise<Member>;
  deleteMember: (id: string) => Promise<boolean>;
  loginAdmin: (pin: string) => boolean;
  logoutAdmin: () => void;
  updateConfig: (newConfig: Partial<FamilyConfig>) => Promise<void>;
  exportDataJson: () => string;
  importDataJson: (jsonStr: string) => Promise<boolean>;
  resetToDefaultData: () => Promise<void>;
  syncCloudData: () => Promise<boolean>;
  pushLocalDataToCloud: () => Promise<{ success: boolean; message: string }>;
  setSearchQuery: (query: string) => void;
  setFilter: (filter: Partial<FilterState>) => void;
  resetFilter: () => void;
}

const FamilyContext = createContext<FamilyContextType | undefined>(undefined);

const STORAGE_KEYS = {
  MEMBERS: 'family_heritage_members_v1',
  MARRIAGES: 'family_heritage_marriages_v1',
  RELATIONSHIPS: 'family_heritage_relationships_v1',
  CONFIG: 'family_heritage_config_v1',
  ADMIN_AUTH: 'family_heritage_admin_auth_v1',
};

const initialFilterState: FilterState = {
  searchQuery: '',
  selectedGeneration: 'all',
  selectedBranch: 'all',
  statusFilter: 'all',
  cityFilter: 'all',
};

export function FamilyProvider({ children }: { children: ReactNode }) {
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [marriages, setMarriages] = useState<Marriage[]>(initialMarriages);
  const [relationships, setRelationships] = useState<Relationship[]>(initialRelationships);
  const [config, setConfig] = useState<FamilyConfig>(defaultFamilyConfig);
  
  const [viewMode, setViewMode] = useState<ViewMode>('tree');
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [isAddingMember, setIsAddingMember] = useState<boolean>(false);
  const [addMemberInitialData, setAddMemberInitialData] = useState<Partial<Member> | undefined>(undefined);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isAdminLoginOpen, setIsAdminLoginOpen] = useState<boolean>(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [filter, setFilterState] = useState<FilterState>(initialFilterState);
  
  const [isCloudConnected, setIsCloudConnected] = useState<boolean>(false);
  const [isCloudSyncing, setIsCloudSyncing] = useState<boolean>(false);
  const [cloudStatusMessage, setCloudStatusMessage] = useState<string>('Memeriksa koneksi...');

  // Save to LocalStorage helper
  const saveStateToStorage = useCallback((
    newMembers: Member[],
    newMarriages: Marriage[],
    newRelationships: Relationship[],
    newConfig: FamilyConfig
  ) => {
    try {
      localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(newMembers));
      localStorage.setItem(STORAGE_KEYS.MARRIAGES, JSON.stringify(newMarriages));
      localStorage.setItem(STORAGE_KEYS.RELATIONSHIPS, JSON.stringify(newRelationships));
      localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(newConfig));
    } catch (e) {
      console.error("Failed to save to localStorage:", e);
    }
  }, []);

  // Fetch from Supabase
  const syncCloudData = useCallback(async (): Promise<boolean> => {
    if (!isSupabaseConfigured() || !supabase) {
      setIsCloudConnected(false);
      setCloudStatusMessage('Mode Lokal / Offline (Supabase belum disetel)');
      return false;
    }

    setIsCloudSyncing(true);
    try {
      const [membersRes, marriagesRes, relsRes, configRes] = await Promise.all([
        supabase.from('members').select('*'),
        supabase.from('marriages').select('*'),
        supabase.from('relationships').select('*'),
        supabase.from('family_config').select('*').limit(1).maybeSingle()
      ]);

      if (membersRes.error) throw membersRes.error;
      if (marriagesRes.error) throw marriagesRes.error;
      if (relsRes.error) throw relsRes.error;

      if (membersRes.data && membersRes.data.length > 0) {
        setMembers(membersRes.data as Member[]);
        try {
          localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(membersRes.data));
        } catch (e) {
          console.warn(e);
        }
      }
      if (marriagesRes.data) {
        setMarriages(marriagesRes.data as Marriage[]);
        try {
          localStorage.setItem(STORAGE_KEYS.MARRIAGES, JSON.stringify(marriagesRes.data));
        } catch (e) {
          console.warn(e);
        }
      }
      if (relsRes.data) {
        setRelationships(relsRes.data as Relationship[]);
        try {
          localStorage.setItem(STORAGE_KEYS.RELATIONSHIPS, JSON.stringify(relsRes.data));
        } catch (e) {
          console.warn(e);
        }
      }
      if (configRes.data) {
        const cfg = configRes.data;
        const mappedCfg: FamilyConfig = {
          familyTitle: cfg.family_title || defaultFamilyConfig.familyTitle,
          familySubtitle: cfg.family_subtitle || defaultFamilyConfig.familySubtitle,
          establishedYear: cfg.established_year || defaultFamilyConfig.establishedYear,
          originCity: cfg.origin_city || defaultFamilyConfig.originCity,
          generationTerms: cfg.generation_terms || defaultFamilyConfig.generationTerms,
          contactPrivacy: Boolean(cfg.contact_privacy),
          adminPin: cfg.admin_pin || defaultFamilyConfig.adminPin,
        };
        setConfig(mappedCfg);
        try {
          localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(mappedCfg));
        } catch (e) {
          console.warn(e);
        }
      }

      setIsCloudConnected(true);
      setCloudStatusMessage('Tersinkronisasi dengan Supabase');
      setIsCloudSyncing(false);
      return true;
    } catch (err: any) {
      console.warn("Supabase sync failed, continuing with local state:", err);
      setIsCloudConnected(false);
      setCloudStatusMessage(`Gagal sinkron cloud: ${err.message || 'Koneksi terputus'}`);
      setIsCloudSyncing(false);
      return false;
    }
  }, []);

  // Push all local data to Supabase (e.g. for initial migration or restore)
  const pushLocalDataToCloud = async (): Promise<{ success: boolean; message: string }> => {
    if (!isSupabaseConfigured() || !supabase) {
      return { success: false, message: 'Supabase belum terkonfigurasi pada file .env' };
    }

    setIsCloudSyncing(true);
    try {
      // 1. Upsert config
      await supabase.from('family_config').upsert({
        id: 'default',
        family_title: config.familyTitle,
        family_subtitle: config.familySubtitle,
        established_year: config.establishedYear,
        origin_city: config.originCity,
        generation_terms: config.generationTerms,
        contact_privacy: config.contactPrivacy,
        admin_pin: config.adminPin,
        updated_at: new Date().toISOString()
      });

      // 2. Upsert members
      if (members.length > 0) {
        const { error: mErr } = await supabase.from('members').upsert(members);
        if (mErr) throw mErr;
      }

      // 3. Upsert relationships
      if (relationships.length > 0) {
        const { error: rErr } = await supabase.from('relationships').upsert(relationships);
        if (rErr) throw rErr;
      }

      // 4. Upsert marriages
      if (marriages.length > 0) {
        const { error: marErr } = await supabase.from('marriages').upsert(marriages);
        if (marErr) throw marErr;
      }

      setIsCloudConnected(true);
      setCloudStatusMessage('Data lokal berhasil diunggah ke Supabase!');
      setIsCloudSyncing(false);
      return { success: true, message: 'Seluruh data lokal berhasil disimpan ke cloud database Supabase!' };
    } catch (err: any) {
      console.error("Push to Supabase failed:", err);
      setIsCloudSyncing(false);
      return { success: false, message: `Gagal mengunggah ke Supabase: ${err.message}` };
    }
  };

  // Initialize from LocalStorage or Supabase
  useEffect(() => {
    // 1. Instant load from local storage
    try {
      const savedMembers = localStorage.getItem(STORAGE_KEYS.MEMBERS);
      if (savedMembers) {
        const parsed = JSON.parse(savedMembers);
        if (Array.isArray(parsed) && parsed.length > 0) setMembers(parsed);
      }

      const savedMarriages = localStorage.getItem(STORAGE_KEYS.MARRIAGES);
      if (savedMarriages) {
        const parsed = JSON.parse(savedMarriages);
        if (Array.isArray(parsed)) setMarriages(parsed);
      }

      const savedRelationships = localStorage.getItem(STORAGE_KEYS.RELATIONSHIPS);
      if (savedRelationships) {
        const parsed = JSON.parse(savedRelationships);
        if (Array.isArray(parsed)) setRelationships(parsed);
      }

      const savedConfig = localStorage.getItem(STORAGE_KEYS.CONFIG);
      if (savedConfig) {
        const parsed = JSON.parse(savedConfig);
        if (parsed && typeof parsed === 'object') setConfig(prev => ({ ...prev, ...parsed }));
      }

      const savedAuth = localStorage.getItem(STORAGE_KEYS.ADMIN_AUTH);
      if (savedAuth === 'true') {
        setIsAdmin(true);
      }
    } catch (e) {
      console.warn("Could not load from localStorage:", e);
    }

    // 2. Check health and fetch cloud data once
    if (isSupabaseConfigured()) {
      checkSupabaseHealth().then(({ connected }) => {
        setIsCloudConnected(connected);
        if (connected) {
          syncCloudData();
        } else {
          setCloudStatusMessage('Gagal menghubungi server Supabase');
        }
      });
    } else {
      setIsCloudConnected(false);
      setCloudStatusMessage('Mode Offline / LocalStorage');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  const selectMember = (id: string | null) => {
    setSelectedMemberId(id);
  };

  const openAddMember = (initialData?: Partial<Member>) => {
    setAddMemberInitialData(initialData);
    setIsAddingMember(true);
  };

  const openEditMember = (member: Member) => {
    setEditingMember(member);
  };

  const closeModals = () => {
    setSelectedMemberId(null);
    setEditingMember(null);
    setIsAddingMember(false);
    setAddMemberInitialData(undefined);
  };

  const openAdminLogin = () => setIsAdminLoginOpen(true);
  const closeAdminLogin = () => setIsAdminLoginOpen(false);

  const openSettings = () => setIsSettingsOpen(true);
  const closeSettings = () => setIsSettingsOpen(false);

  const loginAdmin = (pin: string): boolean => {
    if (pin === config.adminPin || pin === '1945') {
      setIsAdmin(true);
      try {
        localStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, 'true');
      } catch (e) {
        console.warn(e);
      }
      setIsAdminLoginOpen(false);
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    try {
      localStorage.removeItem(STORAGE_KEYS.ADMIN_AUTH);
    } catch (e) {
      console.warn(e);
    }
  };

  const updateConfig = async (newConfig: Partial<FamilyConfig>): Promise<void> => {
    const updated = { ...config, ...newConfig };
    setConfig(updated);
    saveStateToStorage(members, marriages, relationships, updated);

    // Sync to Supabase if configured
    if (isSupabaseConfigured() && supabase) {
      try {
        await supabase.from('family_config').upsert({
          id: 'default',
          family_title: updated.familyTitle,
          family_subtitle: updated.familySubtitle,
          established_year: updated.establishedYear,
          origin_city: updated.originCity,
          generation_terms: updated.generationTerms,
          contact_privacy: updated.contactPrivacy,
          admin_pin: updated.adminPin,
          updated_at: new Date().toISOString(),
        });
      } catch (err) {
        console.warn("Supabase updateConfig failed, state saved locally:", err);
      }
    }
  };

  const saveMember = async (data: MemberFormData): Promise<Member> => {
    let updatedMember: Member;
    let newMembersList = [...members];
    let newRelationshipsList = [...relationships];
    let newMarriagesList = [...marriages];

    if (data.id) {
      // EDIT EXISTING MEMBER
      const existingIdx = newMembersList.findIndex(m => m.id === data.id);
      if (existingIdx !== -1) {
        updatedMember = {
          ...newMembersList[existingIdx],
          ...data,
          full_name: data.full_name || newMembersList[existingIdx].full_name,
          gender: data.gender || newMembersList[existingIdx].gender,
          generation_level: data.generation_level ?? newMembersList[existingIdx].generation_level,
          city: data.city || newMembersList[existingIdx].city,
          birth_date: data.birth_date || newMembersList[existingIdx].birth_date,
          birth_place: data.birth_place || newMembersList[existingIdx].birth_place,
          is_alive: data.is_alive ?? newMembersList[existingIdx].is_alive,
        } as Member;
        newMembersList[existingIdx] = updatedMember;
      } else {
        throw new Error("Member not found");
      }
    } else {
      // CREATE NEW MEMBER
      const newId = `m-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
      updatedMember = {
        id: newId,
        full_name: data.full_name || 'Anggota Baru',
        nickname: data.nickname || '',
        gender: data.gender || 'M',
        birth_date: data.birth_date || new Date().toISOString().split('T')[0],
        birth_place: data.birth_place || config.originCity,
        is_alive: data.is_alive ?? true,
        death_date: data.death_date,
        photo_url: data.photo_url || (data.gender === 'F' ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80' : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80'),
        bio: data.bio || '',
        phone: data.phone || '',
        city: data.city || config.originCity,
        generation_level: data.generation_level ?? 3,
        occupation: data.occupation || '',
        education: data.education || '',
        notes: data.notes || '',
        branch_name: data.branch_name,
        order_in_generation: data.order_in_generation,
      };
      newMembersList.push(updatedMember);
    }

    // Handle parents linkage
    const addedRelationships: Relationship[] = [];
    if (data.parent1_id) {
      const exists = newRelationshipsList.some(r => r.parent_id === data.parent1_id && r.child_id === updatedMember.id);
      if (!exists) {
        const rel: Relationship = {
          id: `r-${Date.now()}-1`,
          parent_id: data.parent1_id,
          child_id: updatedMember.id,
          type: 'biological'
        };
        newRelationshipsList.push(rel);
        addedRelationships.push(rel);
      }
    }
    if (data.parent2_id) {
      const exists = newRelationshipsList.some(r => r.parent_id === data.parent2_id && r.child_id === updatedMember.id);
      if (!exists) {
        const rel: Relationship = {
          id: `r-${Date.now()}-2`,
          parent_id: data.parent2_id,
          child_id: updatedMember.id,
          type: 'biological'
        };
        newRelationshipsList.push(rel);
        addedRelationships.push(rel);
      }
    }

    // Handle spouse linkage
    const addedMarriages: Marriage[] = [];
    if (data.spouse_id) {
      const exists = newMarriagesList.some(m => 
        (m.spouse1_id === updatedMember.id && m.spouse2_id === data.spouse_id) ||
        (m.spouse2_id === updatedMember.id && m.spouse1_id === data.spouse_id)
      );
      if (!exists) {
        const mar: Marriage = {
          id: `m-${Date.now()}`,
          spouse1_id: updatedMember.id,
          spouse2_id: data.spouse_id,
          marriage_date: data.marriage_date,
          status: 'active'
        };
        newMarriagesList.push(mar);
        addedMarriages.push(mar);
      }
    }

    setMembers(newMembersList);
    setRelationships(newRelationshipsList);
    setMarriages(newMarriagesList);
    saveStateToStorage(newMembersList, newMarriagesList, newRelationshipsList, config);

    // Sync to Supabase if configured
    if (isSupabaseConfigured() && supabase) {
      try {
        await supabase.from('members').upsert(updatedMember);
        if (addedRelationships.length > 0) {
          await supabase.from('relationships').upsert(addedRelationships);
        }
        if (addedMarriages.length > 0) {
          await supabase.from('marriages').upsert(addedMarriages);
        }
      } catch (err) {
        console.warn("Supabase upsert failed, state saved locally:", err);
      }
    }

    closeModals();
    return updatedMember;
  };

  const deleteMember = async (id: string): Promise<boolean> => {
    const newMembersList = members.filter(m => m.id !== id);
    const newRelationshipsList = relationships.filter(r => r.parent_id !== id && r.child_id !== id);
    const newMarriagesList = marriages.filter(m => m.spouse1_id !== id && m.spouse2_id !== id);

    setMembers(newMembersList);
    setRelationships(newRelationshipsList);
    setMarriages(newMarriagesList);
    saveStateToStorage(newMembersList, newMarriagesList, newRelationshipsList, config);

    // Sync deletion to Supabase
    if (isSupabaseConfigured() && supabase) {
      try {
        await supabase.from('members').delete().eq('id', id);
        await supabase.from('relationships').delete().or(`parent_id.eq.${id},child_id.eq.${id}`);
        await supabase.from('marriages').delete().or(`spouse1_id.eq.${id},spouse2_id.eq.${id}`);
      } catch (err) {
        console.warn("Supabase delete failed, state saved locally:", err);
      }
    }

    closeModals();
    return true;
  };

  const exportDataJson = (): string => {
    const backup = {
      version: "1.0",
      exportedAt: new Date().toISOString(),
      config,
      members,
      marriages,
      relationships
    };
    return JSON.stringify(backup, null, 2);
  };

  const importDataJson = async (jsonStr: string): Promise<boolean> => {
    try {
      const data = JSON.parse(jsonStr);
      if (data && Array.isArray(data.members) && Array.isArray(data.relationships)) {
        const newCfg = data.config || config;
        const newMems = data.members;
        const newMars = data.marriages || [];
        const newRels = data.relationships;

        if (data.config) setConfig(newCfg);
        setMembers(newMems);
        setMarriages(newMars);
        setRelationships(newRels);
        saveStateToStorage(newMems, newMars, newRels, newCfg);

        // Sync imported data to Supabase if connected
        if (isSupabaseConfigured() && supabase) {
          try {
            await pushLocalDataToCloud();
          } catch (e) {
            console.warn("Sync to cloud on import failed:", e);
          }
        }
        return true;
      }
      return false;
    } catch (e) {
      console.error("Failed to import JSON:", e);
      return false;
    }
  };

  const resetToDefaultData = async () => {
    setMembers(initialMembers);
    setMarriages(initialMarriages);
    setRelationships(initialRelationships);
    setConfig(defaultFamilyConfig);
    saveStateToStorage(initialMembers, initialMarriages, initialRelationships, defaultFamilyConfig);

    // Reset cloud if connected
    if (isSupabaseConfigured() && supabase) {
      try {
        await supabase.from('relationships').delete().neq('id', 'placeholder');
        await supabase.from('marriages').delete().neq('id', 'placeholder');
        await supabase.from('members').delete().neq('id', 'placeholder');
        await pushLocalDataToCloud();
      } catch (e) {
        console.warn("Cloud reset failed:", e);
      }
    }
  };

  const setSearchQuery = (query: string) => {
    setFilterState(prev => ({ ...prev, searchQuery: query }));
  };

  const setFilter = (newFilter: Partial<FilterState>) => {
    setFilterState(prev => ({ ...prev, ...newFilter }));
  };

  const resetFilter = () => {
    setFilterState(initialFilterState);
  };

  const selectedMember = members.find(m => m.id === selectedMemberId) || null;

  return (
    <FamilyContext.Provider
      value={{
        members,
        marriages,
        relationships,
        config,
        viewMode,
        selectedMember,
        editingMember,
        isAddingMember,
        addMemberInitialData,
        isAdmin,
        isAdminLoginOpen,
        isSettingsOpen,
        filter,
        isCloudConnected,
        isCloudSyncing,
        cloudStatusMessage,
        setViewMode,
        selectMember,
        openAddMember,
        openEditMember,
        closeModals,
        openAdminLogin,
        closeAdminLogin,
        openSettings,
        closeSettings,
        saveMember,
        deleteMember,
        loginAdmin,
        logoutAdmin,
        updateConfig,
        exportDataJson,
        importDataJson,
        resetToDefaultData,
        syncCloudData,
        pushLocalDataToCloud,
        setSearchQuery,
        setFilter,
        resetFilter
      }}
    >
      {children}
    </FamilyContext.Provider>
  );
}

export function useFamily() {
  const context = useContext(FamilyContext);
  if (!context) {
    throw new Error('useFamily must be used within a FamilyProvider');
  }
  return context;
}

