import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { SHAMSUN_DATA, Project, ServiceItem, resolveImageUrl } from '../data/portfolioData';
import { db, auth } from '../firebase';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';

export interface StatItem {
  value: string;
  label: string;
}

export interface ToolItem {
  name: string;
  icon: string;
  category: string;
}

export interface ProcessItem {
  step: string;
  title: string;
  desc: string;
}

export interface PortfolioState {
  personal: typeof SHAMSUN_DATA.personal;
  coreExpertise: string[];
  stats: StatItem[];
  services: ServiceItem[];
  projects: Project[];
  toolkit: ToolItem[];
  workProcess: ProcessItem[];
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.warn('Firestore Operation Note:', JSON.stringify(errInfo));
  return errInfo;
}

export type AdminTabType = 'profile' | 'stats' | 'services' | 'projects' | 'toolkit' | 'contact' | 'backup';

interface PortfolioContextType {
  data: PortfolioState;
  isAdminOpen: boolean;
  adminInitialTab: AdminTabType;
  adminTargetProjectIdx: number | null;
  setAdminTargetProjectIdx: (idx: number | null) => void;
  adminFocusSection: string | null;
  setAdminFocusSection: (section: string | null) => void;
  isFirebaseConnected: boolean;
  isSyncing: boolean;
  setIsAdminOpen: (open: boolean) => void;
  openAdminWithTab: (tab: AdminTabType, projectIdx?: number, focusSection?: string) => void;
  updatePersonal: (fields: Partial<typeof SHAMSUN_DATA.personal>) => Promise<boolean>;
  updateCoreExpertise: (skills: string[]) => Promise<boolean>;
  updatePortraitImage: (imageUrl: string) => Promise<boolean>;
  updateCorporateImage: (imageUrl: string) => Promise<boolean>;
  updateProjectImage: (index: number, imageUrl: string) => Promise<boolean>;
  updateStats: (stats: StatItem[]) => Promise<boolean>;
  addService: (service: ServiceItem) => Promise<boolean>;
  updateService: (index: number, service: ServiceItem) => Promise<boolean>;
  deleteService: (index: number) => Promise<boolean>;
  addProject: (project: Project) => Promise<boolean>;
  updateProject: (index: number, project: Project) => Promise<boolean>;
  deleteProject: (index: number) => Promise<boolean>;
  addTool: (tool: ToolItem) => Promise<boolean>;
  deleteTool: (index: number) => Promise<boolean>;
  updateProcessSteps: (steps: ProcessItem[]) => Promise<boolean>;
  resetProjectsToDefault: () => Promise<boolean>;
  resetToDefault: () => void;
  importConfig: (jsonData: string) => boolean;
}

const STORAGE_KEY = 'shamsun_portfolio_custom_data_v3';
const LEGACY_STORAGE_KEY = 'shamsun_portfolio_custom_data_v2';
const FIRESTORE_DOC_PATH = 'portfolio/settings';

const LEGACY_DEFAULT_TAGLINE =
  "I drive revenue & scalable business growth through Meta Ads, Marketplace Listings, AI Video Ads, Google Ads & Lead Generation.";

function sanitizePortfolioState(raw: Partial<PortfolioState>): PortfolioState {
  const rawProjects = Array.isArray(raw.projects) && raw.projects.length > 0 ? raw.projects : SHAMSUN_DATA.projects;
  
  // Auto-upgrade if it was using the older 3 projects or missing the new 4 projects
  const isOldProjects = rawProjects.some((p: { id?: string }) => p.id === 'brandix-marketplace') ||
    (!rawProjects.some((p: { id?: string }) => p.id === 'ai-cinematic-tech-gadgets') && rawProjects.length <= 3);

  const projectsToUse = isOldProjects ? SHAMSUN_DATA.projects : rawProjects;

  const sanitizedProjects: Project[] = projectsToUse.map((p, idx) => ({
    ...p,
    image: resolveImageUrl(p.image, SHAMSUN_DATA.projects[idx % SHAMSUN_DATA.projects.length]?.image)
  }));

  const rawTagline = raw.personal?.tagline;
  const resolvedTagline =
    !rawTagline || rawTagline === LEGACY_DEFAULT_TAGLINE
      ? SHAMSUN_DATA.personal.tagline
      : rawTagline;

  const sanitizedPersonal = {
    ...SHAMSUN_DATA.personal,
    ...(raw.personal || {}),
    tagline: resolvedTagline,
    portraitImage: resolveImageUrl(raw.personal?.portraitImage, SHAMSUN_DATA.personal.portraitImage),
    corporateImage: resolveImageUrl(raw.personal?.corporateImage, SHAMSUN_DATA.personal.corporateImage),
  };

  const sanitizedCoreExpertise =
    Array.isArray(raw.coreExpertise) && raw.coreExpertise.length > 0
      ? raw.coreExpertise.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
      : SHAMSUN_DATA.coreExpertise;

  return {
    personal: sanitizedPersonal,
    coreExpertise: sanitizedCoreExpertise.length > 0 ? sanitizedCoreExpertise : SHAMSUN_DATA.coreExpertise,
    stats: raw.stats && raw.stats.length > 0 ? raw.stats : SHAMSUN_DATA.stats,
    services: raw.services && raw.services.length > 0 ? raw.services : SHAMSUN_DATA.services,
    projects: sanitizedProjects,
    toolkit: raw.toolkit && raw.toolkit.length > 0 ? raw.toolkit : SHAMSUN_DATA.toolkit,
    workProcess: raw.workProcess && raw.workProcess.length > 0 ? raw.workProcess : SHAMSUN_DATA.workProcess,
  };
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<PortfolioState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return sanitizePortfolioState(parsed);
      }
    } catch (e) {
      console.warn('Failed to load saved portfolio data from localStorage', e);
    }
    return sanitizePortfolioState(SHAMSUN_DATA);
  });

  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [adminInitialTab, setAdminInitialTab] = useState<AdminTabType>('profile');
  const [adminTargetProjectIdx, setAdminTargetProjectIdx] = useState<number | null>(null);
  const [adminFocusSection, setAdminFocusSection] = useState<string | null>(null);
  const [isFirebaseConnected, setIsFirebaseConnected] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  // Open Admin Panel with a specific preselected tab and optional project index or section focus
  const openAdminWithTab = useCallback((tab: AdminTabType, projectIdx?: number, focusSection?: string) => {
    setAdminInitialTab(tab);
    if (typeof projectIdx === 'number') {
      setAdminTargetProjectIdx(projectIdx);
    }
    setAdminFocusSection(focusSection || null);
    setIsAdminOpen(true);
  }, []);

  // Sync with Firestore in real-time (pure listener, never triggers recursive writes)
  useEffect(() => {
    let isMounted = true;
    const docRef = doc(db, 'portfolio', 'settings');

    const unsubscribe = onSnapshot(
      docRef,
      (snapshot) => {
        if (!isMounted) return;
        setIsFirebaseConnected(true);

        if (snapshot.exists()) {
          const remoteData = snapshot.data();
          if (remoteData) {
            // Guard: If localStorage has a newer local edit timestamp, don't let stale remote snapshot overwrite it
            try {
              const localTsStr = localStorage.getItem('shamsun_portfolio_last_local_ts');
              const localTs = localTsStr ? parseInt(localTsStr, 10) : 0;
              const remoteTs = remoteData.updatedAt ? new Date(remoteData.updatedAt).getTime() : 0;
              if (localTs > 0 && localTs > remoteTs) {
                return;
              }
            } catch (e) {
              console.warn('Timestamp check error', e);
            }

            const sanitized = sanitizePortfolioState(remoteData as Partial<PortfolioState>);

            setData((prevData) => {
              if (JSON.stringify(prevData) === JSON.stringify(sanitized)) {
                return prevData;
              }
              return sanitized;
            });
          }
        }
      },
      (error) => {
        // Quietly handle quota limits, network offline, or permissions
        console.warn('Firestore realtime sync listener note:', error?.code || error?.message);
        if (isMounted) {
          setIsFirebaseConnected(false);
        }
      }
    );

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  // Save changes to Firestore and localStorage with robust fallback
  const persistData = async (newData: PortfolioState): Promise<boolean> => {
    setData(newData);
    setIsSyncing(true);

    // 1. Immediately persist to localStorage for instant offline/local durability
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
      localStorage.setItem('shamsun_portfolio_last_local_ts', Date.now().toString());
    } catch (e) {
      console.warn('Local storage save warning:', e);
    }

    // 2. Persist to Firestore with graceful quota handling
    try {
      const docRef = doc(db, 'portfolio', 'settings');
      await setDoc(docRef, {
        personal: newData.personal,
        coreExpertise: newData.coreExpertise,
        stats: newData.stats,
        services: newData.services,
        projects: newData.projects,
        toolkit: newData.toolkit,
        workProcess: newData.workProcess,
        updatedAt: new Date().toISOString(),
      });
      setIsFirebaseConnected(true);
      setIsSyncing(false);
      return true;
    } catch (error: any) {
      // Gracefully handle quota exhaustion or temporary server limitations
      console.warn('Firestore write paused (changes preserved in local storage):', error?.code || error?.message);
      setIsFirebaseConnected(false);
      setIsSyncing(false);
      // Return true because local persistence succeeded seamlessly
      return true;
    }
  };

  const updatePersonal = async (fields: Partial<typeof SHAMSUN_DATA.personal>) => {
    const updated = {
      ...data,
      personal: { ...data.personal, ...fields },
    };
    return await persistData(updated);
  };

  const updateCoreExpertise = async (skills: string[]) => {
    const cleaned = skills.map((s) => s.trim()).filter(Boolean);
    const updated = {
      ...data,
      coreExpertise: cleaned.length > 0 ? cleaned : SHAMSUN_DATA.coreExpertise,
    };
    return await persistData(updated);
  };

  const updatePortraitImage = async (imageUrl: string) => {
    const updated = {
      ...data,
      personal: {
        ...data.personal,
        portraitImage: imageUrl,
      },
    };
    return await persistData(updated);
  };

  const updateCorporateImage = async (imageUrl: string) => {
    const updated = {
      ...data,
      personal: {
        ...data.personal,
        corporateImage: imageUrl,
      },
    };
    return await persistData(updated);
  };

  const updateProjectImage = async (index: number, imageUrl: string) => {
    const updatedProjects = [...data.projects];
    if (updatedProjects[index]) {
      updatedProjects[index] = {
        ...updatedProjects[index],
        image: imageUrl,
      };
      const updated = { ...data, projects: updatedProjects };
      return await persistData(updated);
    }
    return false;
  };

  const updateStats = async (stats: StatItem[]) => {
    const updated = { ...data, stats };
    return await persistData(updated);
  };

  const addService = async (service: ServiceItem) => {
    const updated = {
      ...data,
      services: [...data.services, service],
    };
    return await persistData(updated);
  };

  const updateService = async (index: number, service: ServiceItem) => {
    const updatedServices = [...data.services];
    updatedServices[index] = service;
    const updated = { ...data, services: updatedServices };
    return await persistData(updated);
  };

  const deleteService = async (index: number) => {
    const updated = {
      ...data,
      services: data.services.filter((_, i) => i !== index),
    };
    return await persistData(updated);
  };

  const addProject = async (project: Project) => {
    const updated = {
      ...data,
      projects: [project, ...data.projects],
    };
    return await persistData(updated);
  };

  const updateProject = async (index: number, project: Project) => {
    const updatedProjects = [...data.projects];
    updatedProjects[index] = project;
    const updated = { ...data, projects: updatedProjects };
    return await persistData(updated);
  };

  const deleteProject = async (index: number) => {
    const updated = {
      ...data,
      projects: data.projects.filter((_, i) => i !== index),
    };
    return await persistData(updated);
  };

  const addTool = async (tool: ToolItem) => {
    const updated = {
      ...data,
      toolkit: [...data.toolkit, tool],
    };
    return await persistData(updated);
  };

  const deleteTool = async (index: number) => {
    const updated = {
      ...data,
      toolkit: data.toolkit.filter((_, i) => i !== index),
    };
    return await persistData(updated);
  };

  const updateProcessSteps = async (steps: ProcessItem[]) => {
    const updated = {
      ...data,
      workProcess: steps,
    };
    return await persistData(updated);
  };

  const resetProjectsToDefault = async () => {
    const updated = {
      ...data,
      projects: SHAMSUN_DATA.projects,
    };
    return await persistData(updated);
  };

  const resetToDefault = () => {
    if (window.confirm('Are you sure you want to reset all website text, images, and services back to original defaults?')) {
      localStorage.removeItem(STORAGE_KEY);
      const defaultData = {
        personal: SHAMSUN_DATA.personal,
        coreExpertise: SHAMSUN_DATA.coreExpertise,
        stats: SHAMSUN_DATA.stats,
        services: SHAMSUN_DATA.services,
        projects: SHAMSUN_DATA.projects,
        toolkit: SHAMSUN_DATA.toolkit,
        workProcess: SHAMSUN_DATA.workProcess,
      };
      persistData(defaultData);
    }
  };

  const importConfig = (jsonData: string) => {
    try {
      const parsed = JSON.parse(jsonData);
      if (parsed.personal) {
        const imported = {
          personal: { ...SHAMSUN_DATA.personal, ...parsed.personal },
          coreExpertise: Array.isArray(parsed.coreExpertise) && parsed.coreExpertise.length > 0
            ? parsed.coreExpertise
            : SHAMSUN_DATA.coreExpertise,
          stats: parsed.stats || SHAMSUN_DATA.stats,
          services: parsed.services || SHAMSUN_DATA.services,
          projects: parsed.projects || SHAMSUN_DATA.projects,
          toolkit: parsed.toolkit || SHAMSUN_DATA.toolkit,
          workProcess: parsed.workProcess || SHAMSUN_DATA.workProcess,
        };
        persistData(imported);
        return true;
      }
    } catch (e) {
      console.warn('Import failed:', e);
    }
    return false;
  };

  return (
    <PortfolioContext.Provider
      value={{
        data,
        isAdminOpen,
        adminInitialTab,
        adminTargetProjectIdx,
        setAdminTargetProjectIdx,
        adminFocusSection,
        setAdminFocusSection,
        isFirebaseConnected,
        isSyncing,
        setIsAdminOpen,
        openAdminWithTab,
        updatePersonal,
        updateCoreExpertise,
        updatePortraitImage,
        updateCorporateImage,
        updateProjectImage,
        updateStats,
        addService,
        updateService,
        deleteService,
        addProject,
        updateProject,
        deleteProject,
        addTool,
        deleteTool,
        updateProcessSteps,
        resetProjectsToDefault,
        resetToDefault,
        importConfig,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
