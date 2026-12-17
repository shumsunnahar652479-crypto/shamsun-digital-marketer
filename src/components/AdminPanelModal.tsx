import { useState, useRef, useEffect } from 'react';
import { usePortfolio, AdminTabType } from '../context/PortfolioContext';
import { 
  X, 
  Save, 
  Upload, 
  Trash2, 
  Plus, 
  RotateCcw, 
  Download, 
  FileUp, 
  Sparkles, 
  Check, 
  User, 
  Layers, 
  FolderGit2, 
  Wrench, 
  Phone,
  BarChart2,
  Link as LinkIcon,
  Image as ImageIcon,
  Loader2,
  RefreshCw,
  ExternalLink,
  Camera,
  CheckCircle2,
  AlertCircle,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { 
  Project, 
  ServiceItem, 
  resolveImageUrl, 
  purplePortraitImg, 
  corporatePortraitImg, 
  metaPurpleImg, 
  techGadgetsImg, 
  ecommerceImg,
  virtualTryonImg,
  aiInfluencerImg,
  aiPromoPurpleImg,
  analyticsCampaignImg,
  seoGrowthImg,
  videoCreationImg,
  getPublicFallbackUrl,
  SHAMSUN_DATA 
} from '../data/portfolioData';
import { compressImage, validateImageUrl } from '../utils/imageCompressor';

const PRESET_PORTRAITS = [
  {
    id: 'purple_portrait',
    label: 'Studio Violet Portrait',
    url: purplePortraitImg,
  },
  {
    id: 'corporate_portrait',
    label: 'Executive Corporate Portrait',
    url: corporatePortraitImg,
  },
];

const PRESET_FEATURED_PROJECT_IMAGES = [
  {
    id: 'tech_gadgets',
    title: 'AI Tech Gadgets (01)',
    category: 'AI Hardware',
    url: techGadgetsImg,
  },
  {
    id: 'ecommerce_store',
    title: 'Luxury E-Commerce (02)',
    category: 'E-Commerce Store',
    url: ecommerceImg,
  },
  {
    id: 'virtual_tryon',
    title: 'Virtual Try-On Ads (03)',
    category: 'AI / AR Ads',
    url: virtualTryonImg,
  },
  {
    id: 'ai_influencer',
    title: 'AI Influencer UGC (04)',
    category: 'UGC Reels',
    url: aiInfluencerImg,
  },
  {
    id: 'meta_purple',
    title: 'Meta Purple Ad Campaign',
    category: 'Paid Social',
    url: metaPurpleImg,
  },
  {
    id: 'ai_promo',
    title: 'AI Video Promo Ad',
    category: 'Video Marketing',
    url: aiPromoPurpleImg,
  },
  {
    id: 'analytics_growth',
    title: 'Growth Analytics & Scaling',
    category: 'Data Analytics',
    url: analyticsCampaignImg,
  },
  {
    id: 'video_creation',
    title: 'AI Commercial Production',
    category: 'Video Production',
    url: videoCreationImg,
  },
];

export default function AdminPanelModal() {
  const {
    data,
    isAdminOpen,
    adminInitialTab,
    adminTargetProjectIdx,
    adminFocusSection,
    setAdminFocusSection,
    isFirebaseConnected,
    isSyncing,
    setIsAdminOpen,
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
    importConfig
  } = usePortfolio();

  const [activeTab, setActiveTab] = useState<AdminTabType>('profile');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync activeTab when modal is opened from a specific button
  useEffect(() => {
    if (adminInitialTab) {
      setActiveTab(adminInitialTab);
    }
  }, [adminInitialTab, isAdminOpen]);

  // Featured Project Image Customizer Studio state
  const [selectedProjectForImage, setSelectedProjectForImage] = useState<number>(0);
  const studioProjectImageInputRef = useRef<HTMLInputElement>(null);
  const [studioImageUrlInput, setStudioImageUrlInput] = useState('');
  const [studioImageError, setStudioImageError] = useState<string | null>(null);
  const [studioImageSuccess, setStudioImageSuccess] = useState<string | null>(null);

  // Sync target project when opened from a card
  useEffect(() => {
    if (adminTargetProjectIdx !== null && adminTargetProjectIdx >= 0 && adminTargetProjectIdx < data.projects.length) {
      setSelectedProjectForImage(adminTargetProjectIdx);
    }
  }, [adminTargetProjectIdx, isAdminOpen, data.projects.length]);

  // Profile Form state
  const [personalForm, setPersonalForm] = useState(data.personal);
  const [coreExpertiseForm, setCoreExpertiseForm] = useState<string[]>(data.coreExpertise || []);
  const [newExpertiseInput, setNewExpertiseInput] = useState('');
  const coreExpertiseSectionRef = useRef<HTMLDivElement>(null);

  // Stats Form state
  const [statsForm, setStatsForm] = useState(data.stats);

  // Image Upload / URL states
  const [heroImageLoading, setHeroImageLoading] = useState(false);
  const [heroImageSuccess, setHeroImageSuccess] = useState<string | null>(null);
  const [heroUrlInput, setHeroUrlInput] = useState('');
  const [heroUrlError, setHeroUrlError] = useState<string | null>(null);

  const [secondaryImageLoading, setSecondaryImageLoading] = useState(false);
  const [secondaryImageSuccess, setSecondaryImageSuccess] = useState<string | null>(null);
  const [secondaryUrlInput, setSecondaryUrlInput] = useState('');
  const [secondaryUrlError, setSecondaryUrlError] = useState<string | null>(null);

  // Editing project image state
  const [editingProjectIdx, setEditingProjectIdx] = useState<number | null>(null);
  const [projectImageLoading, setProjectImageLoading] = useState(false);
  const [projectUrlInput, setProjectUrlInput] = useState('');

  // New Service state
  const [newService, setNewService] = useState<ServiceItem>({
    number: `0${data.services.length + 1}`,
    title: '',
    description: '',
    details: ['High conversion setup', 'Targeted execution'],
    icon: 'Megaphone'
  });
  const [showAddService, setShowAddService] = useState(false);

  // New Project state
  const [newProject, setNewProject] = useState<Project>({
    id: `project-${Date.now()}`,
    number: `0${data.projects.length + 1}`,
    title: '',
    category: 'ads',
    categoryLabel: 'Marketing Campaign',
    summary: '',
    image: metaPurpleImg,
    metrics: [
      { label: 'ROAS', value: '5.2x' },
      { label: 'Revenue', value: '$45,000+' }
    ],
    deliverables: ['Campaign Strategy', 'Ad Creatives'],
    tools: ['Meta Ads', 'Canva'],
    clientIndustry: 'E-Commerce'
  });
  const [showAddProject, setShowAddProject] = useState(false);

  // New Tool state
  const [newToolName, setNewToolName] = useState('');
  const [newToolCat, setNewToolCat] = useState('Marketing');

  // Hidden File input refs
  const heroImageInputRef = useRef<HTMLInputElement>(null);
  const secondaryImageInputRef = useRef<HTMLInputElement>(null);
  const newProjectImageInputRef = useRef<HTMLInputElement>(null);
  const existingProjectImageInputRef = useRef<HTMLInputElement>(null);
  const jsonFileInputRef = useRef<HTMLInputElement>(null);

  // Keep local forms synchronized with live context data
  useEffect(() => {
    setPersonalForm(data.personal);
  }, [data.personal]);

  useEffect(() => {
    setCoreExpertiseForm(data.coreExpertise || []);
  }, [data.coreExpertise]);

  useEffect(() => {
    setStatsForm(data.stats);
  }, [data.stats]);

  // Scroll to focused section (e.g. Core Expertise & Focus) when opened from homepage card
  useEffect(() => {
    if (isAdminOpen && adminFocusSection === 'core-expertise' && activeTab === 'profile') {
      const timer = setTimeout(() => {
        coreExpertiseSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setAdminFocusSection(null);
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [isAdminOpen, adminFocusSection, activeTab, setAdminFocusSection]);

  if (!isAdminOpen) return null;

  const triggerToast = (msg = 'Changes saved to live website!') => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await updatePersonal(personalForm);
    triggerToast('Profile & Bio updated successfully!');
  };

  const handleSaveCoreExpertise = async () => {
    const cleaned = coreExpertiseForm.map((s) => s.trim()).filter(Boolean);
    if (cleaned.length === 0) return;
    await updateCoreExpertise(cleaned);
    triggerToast('Core Expertise & Focus saved to live site!');
  };

  const handleAddCoreExpertise = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newExpertiseInput.trim();
    if (!trimmed) return;
    const updated = [...coreExpertiseForm, trimmed];
    setCoreExpertiseForm(updated);
    setNewExpertiseInput('');
    await updateCoreExpertise(updated);
    triggerToast(`Added "${trimmed}" to Core Expertise!`);
  };

  const handleMoveCoreExpertise = async (idx: number, direction: -1 | 1) => {
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= coreExpertiseForm.length) return;
    const updated = [...coreExpertiseForm];
    const [moved] = updated.splice(idx, 1);
    updated.splice(targetIdx, 0, moved);
    setCoreExpertiseForm(updated);
    await updateCoreExpertise(updated);
    triggerToast('Skill priority order updated!');
  };

  const handleDeleteCoreExpertise = async (idx: number) => {
    if (coreExpertiseForm.length <= 1) {
      alert('At least 1 skill must remain in Core Expertise & Focus.');
      return;
    }
    const updated = coreExpertiseForm.filter((_, i) => i !== idx);
    setCoreExpertiseForm(updated);
    await updateCoreExpertise(updated);
    triggerToast('Skill removed from Core Expertise');
  };

  const handleResetCoreExpertise = async () => {
    setCoreExpertiseForm(SHAMSUN_DATA.coreExpertise);
    await updateCoreExpertise(SHAMSUN_DATA.coreExpertise);
    triggerToast('Restored default 11 Core Expertise skills!');
  };

  const handleSaveStats = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateStats(statsForm);
    triggerToast('Stats counters updated!');
  };

  // --- Hero Image Handlers ---
  const handleHeroFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setHeroImageLoading(true);
      setHeroImageSuccess(null);
      setHeroUrlError(null);

      // Compress and optimize image to safe size (~60KB - 95KB)
      const { dataUrl, sizeKb, originalSizeKb } = await compressImage(file, 1000, 1200, 0.82);

      setPersonalForm(prev => ({ ...prev, portraitImage: dataUrl }));
      await updatePortraitImage(dataUrl);

      setHeroImageSuccess(`Photo updated successfully! Compressed from ${originalSizeKb} KB to ${sizeKb} KB.`);
      triggerToast('Hero photo updated & live!');
    } catch (err) {
      console.error(err);
      setHeroUrlError('Failed to process image. Please try another image file.');
    } finally {
      setHeroImageLoading(false);
      // Reset input value so same file can be selected again if needed
      if (e.target) e.target.value = '';
    }
  };

  const handleApplyHeroUrl = async () => {
    const trimmed = heroUrlInput.trim();
    if (!trimmed) return;

    setHeroImageLoading(true);
    setHeroUrlError(null);
    setHeroImageSuccess(null);

    const isValid = await validateImageUrl(trimmed);
    if (!isValid) {
      setHeroUrlError('Could not load image from this URL. Please verify the link is a direct public image.');
      setHeroImageLoading(false);
      return;
    }

    setPersonalForm(prev => ({ ...prev, portraitImage: trimmed }));
    await updatePortraitImage(trimmed);
    setHeroImageSuccess('Image URL applied successfully!');
    setHeroUrlInput('');
    setHeroImageLoading(false);
    triggerToast('Hero image URL applied!');
  };

  const handleSelectPresetHero = async (presetUrl: string) => {
    setPersonalForm(prev => ({ ...prev, portraitImage: presetUrl }));
    await updatePortraitImage(presetUrl);
    setHeroImageSuccess('Selected preset portrait applied!');
    triggerToast('Preset photo applied!');
  };

  // --- Secondary Image Handlers ---
  const handleSecondaryFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setSecondaryImageLoading(true);
      setSecondaryImageSuccess(null);
      setSecondaryUrlError(null);

      const { dataUrl, sizeKb, originalSizeKb } = await compressImage(file, 1000, 1200, 0.82);

      setPersonalForm(prev => ({ ...prev, corporateImage: dataUrl }));
      await updateCorporateImage(dataUrl);

      setSecondaryImageSuccess(`Secondary photo updated! Compressed from ${originalSizeKb} KB to ${sizeKb} KB.`);
      triggerToast('Secondary photo updated!');
    } catch (err) {
      console.error(err);
      setSecondaryUrlError('Failed to process image. Please try another file.');
    } finally {
      setSecondaryImageLoading(false);
      if (e.target) e.target.value = '';
    }
  };

  const handleApplySecondaryUrl = async () => {
    const trimmed = secondaryUrlInput.trim();
    if (!trimmed) return;

    setSecondaryImageLoading(true);
    setSecondaryUrlError(null);
    setSecondaryImageSuccess(null);

    const isValid = await validateImageUrl(trimmed);
    if (!isValid) {
      setSecondaryUrlError('Could not load image from URL.');
      setSecondaryImageLoading(false);
      return;
    }

    setPersonalForm(prev => ({ ...prev, corporateImage: trimmed }));
    await updateCorporateImage(trimmed);
    setSecondaryImageSuccess('Secondary photo URL applied!');
    setSecondaryUrlInput('');
    setSecondaryImageLoading(false);
    triggerToast('Secondary photo URL applied!');
  };

  const handleSelectPresetSecondary = async (presetUrl: string) => {
    setPersonalForm(prev => ({ ...prev, corporateImage: presetUrl }));
    await updateCorporateImage(presetUrl);
    setSecondaryImageSuccess('Preset photo applied to secondary portrait!');
    triggerToast('Preset photo applied!');
  };

  // --- Project Image Handlers ---
  const handleNewProjectImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { dataUrl } = await compressImage(file, 900, 600, 0.8);
      setNewProject(prev => ({ ...prev, image: dataUrl }));
      triggerToast('Project image uploaded!');
    } catch (err) {
      console.error(err);
      alert('Could not process project image.');
    } finally {
      if (e.target) e.target.value = '';
    }
  };

  const handleStudioFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setProjectImageLoading(true);
      setStudioImageError(null);
      setStudioImageSuccess(null);
      const { dataUrl, sizeKb } = await compressImage(file, 1000, 650, 0.85);
      await updateProjectImage(selectedProjectForImage, dataUrl);
      setStudioImageSuccess(`Photo uploaded (${sizeKb} KB) and live on website!`);
      triggerToast(`Project ${data.projects[selectedProjectForImage]?.number || selectedProjectForImage + 1} image updated live!`);
    } catch (err: any) {
      console.error(err);
      setStudioImageError(err?.message || 'Failed to upload and compress image.');
    } finally {
      setProjectImageLoading(false);
      if (e.target) e.target.value = '';
    }
  };

  const handleStudioApplyUrl = async () => {
    const trimmed = studioImageUrlInput.trim();
    if (!trimmed) return;
    try {
      setProjectImageLoading(true);
      setStudioImageError(null);
      setStudioImageSuccess(null);
      const isValid = await validateImageUrl(trimmed);
      if (!isValid) {
        setStudioImageError('Could not load image from this URL. Please verify it is a valid public image link.');
        setProjectImageLoading(false);
        return;
      }
      await updateProjectImage(selectedProjectForImage, trimmed);
      setStudioImageUrlInput('');
      setStudioImageSuccess('Online image URL applied successfully!');
      triggerToast(`Project ${data.projects[selectedProjectForImage]?.number || selectedProjectForImage + 1} image updated!`);
    } catch (err) {
      setStudioImageError('Failed to apply image URL.');
    } finally {
      setProjectImageLoading(false);
    }
  };

  const handleStudioApplyPreset = async (presetUrl: string, presetTitle: string) => {
    try {
      setProjectImageLoading(true);
      setStudioImageError(null);
      await updateProjectImage(selectedProjectForImage, presetUrl);
      setStudioImageSuccess(`Applied preset: "${presetTitle}"`);
      triggerToast(`Preset applied to Project ${data.projects[selectedProjectForImage]?.number || selectedProjectForImage + 1}!`);
    } catch (err) {
      console.error(err);
    } finally {
      setProjectImageLoading(false);
    }
  };

  const handleStudioReset = async () => {
    const original = SHAMSUN_DATA.projects[selectedProjectForImage % SHAMSUN_DATA.projects.length]?.image || techGadgetsImg;
    setProjectImageLoading(true);
    setStudioImageError(null);
    await updateProjectImage(selectedProjectForImage, original);
    setStudioImageSuccess('Restored original project image.');
    triggerToast('Restored default project image!');
    setProjectImageLoading(false);
  };

  const handleDirectProjectUpload = async (idx: number, file: File) => {
    if (!file || idx < 0 || idx >= data.projects.length) return;
    try {
      setProjectImageLoading(true);
      const { dataUrl, sizeKb } = await compressImage(file, 1000, 650, 0.85);
      await updateProjectImage(idx, dataUrl);
      triggerToast(`Project ${data.projects[idx]?.number || idx + 1} image updated live! (${sizeKb} KB)`);
    } catch (err) {
      console.error(err);
      alert('Could not update project image. Please select a valid JPG, PNG, or WEBP file.');
    } finally {
      setProjectImageLoading(false);
    }
  };

  const handleExistingProjectImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || editingProjectIdx === null) return;
    try {
      setProjectImageLoading(true);
      const { dataUrl } = await compressImage(file, 900, 600, 0.8);
      await updateProjectImage(editingProjectIdx, dataUrl);
      setEditingProjectIdx(null);
      triggerToast('Project image updated!');
    } catch (err) {
      console.error(err);
      alert('Could not update project image.');
    } finally {
      setProjectImageLoading(false);
      if (e.target) e.target.value = '';
    }
  };

  const handleApplyProjectUrl = async (idx: number) => {
    const trimmed = projectUrlInput.trim();
    if (!trimmed) return;
    setProjectImageLoading(true);
    const isValid = await validateImageUrl(trimmed);
    if (!isValid) {
      alert('Could not load image from the provided URL.');
      setProjectImageLoading(false);
      return;
    }
    await updateProjectImage(idx, trimmed);
    setProjectUrlInput('');
    setEditingProjectIdx(null);
    setProjectImageLoading(false);
    triggerToast('Project image updated!');
  };

  // --- Services / Projects / Tools Form Submit Handlers ---
  const handleCreateService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newService.title) return;
    await addService({
      ...newService,
      number: newService.number || `0${data.services.length + 1}`
    });
    setNewService({
      number: `0${data.services.length + 2}`,
      title: '',
      description: '',
      details: ['High conversion setup', 'Targeted execution'],
      icon: 'Megaphone'
    });
    setShowAddService(false);
    triggerToast('Service added!');
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.title) return;
    await addProject({
      ...newProject,
      id: `project-${Date.now()}`
    });
    setShowAddProject(false);
    triggerToast('Project added!');
  };

  const handleAddToolSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newToolName) return;
    await addTool({
      name: newToolName,
      icon: 'Share2',
      category: newToolCat
    });
    setNewToolName('');
    triggerToast('Tool added!');
  };

  const handleExportJson = () => {
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `shamsun_portfolio_backup_${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJsonFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const content = reader.result as string;
        const success = importConfig(content);
        if (success) {
          triggerToast('Portfolio backup restored successfully!');
        } else {
          alert('Invalid JSON file format.');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-6 overflow-y-auto text-white font-sans">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-60 bg-emerald-600 text-white px-4 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(16,185,129,0.5)] flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="relative w-full max-w-5xl bg-[#101018] border border-purple-500/40 rounded-2xl shadow-[0_0_50px_rgba(168,85,247,0.25)] overflow-hidden flex flex-col max-h-[94vh]">
        
        {/* Modal Top Header */}
        <div className="px-5 py-3.5 bg-[#141420] border-b border-[#202030] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center text-white shadow-[0_0_12px_#a855f7]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-white tracking-wide uppercase flex items-center gap-2">
                <span>PORTFOLIO ADMIN & CMS PANEL</span>
                <span className="text-3xs font-mono px-2 py-0.5 rounded-full bg-purple-900/60 text-purple-300 border border-purple-500/30">
                  Live Editor
                </span>
              </h2>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="flex items-center gap-1 text-3xs font-mono text-emerald-400">
                  <span className={`w-1.5 h-1.5 rounded-full ${isFirebaseConnected ? 'bg-emerald-400' : 'bg-amber-400'} animate-pulse`} />
                  <span>{isFirebaseConnected ? 'Firebase Synced (digital-marketer-64d6d)' : 'Local Storage Active'}</span>
                </span>
                {isSyncing && (
                  <span className="flex items-center gap-1 text-3xs font-mono text-purple-300">
                    <Loader2 className="w-2.5 h-2.5 animate-spin" />
                    <span>Saving...</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsAdminOpen(false)}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-[#202030] rounded-lg transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 px-4 py-2 bg-[#0c0c12] border-b border-[#1c1c28] overflow-x-auto">
          {[
            { id: 'profile', label: 'Hero Portrait (মূল প্রোফাইল ছবি)', icon: User },
            { id: 'projects', label: 'Featured Images (ফিউচার / ফিচার্ড ইমেজ ও প্রজেক্ট)', icon: FolderGit2 },
            { id: 'services', label: 'Services (সার্ভিস)', icon: Layers },
            { id: 'stats', label: 'Stats Counters (সংখ্যা)', icon: BarChart2 },
            { id: 'toolkit', label: 'Toolkit & Process (টুলস)', icon: Wrench },
            { id: 'contact', label: 'Contact Info (যোগাযোগ)', icon: Phone },
            { id: 'backup', label: 'Backup & Reset (ব্যাকআপ)', icon: Download },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as AdminTabType)}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-purple-600 text-white shadow-[0_0_10px_rgba(168,85,247,0.4)]'
                    : 'text-slate-400 hover:text-white hover:bg-[#161622]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-[#101018] space-y-6">
          
          {/* TAB 1: PROFILE & PHOTOS */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              
              {/* PHOTO MANAGEMENT STUDIO BANNER */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-[#161626] to-[#12121e] border-2 border-purple-500/40 shadow-lg">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-purple-500/20">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-purple-200 flex items-center gap-2">
                      <Camera className="w-4 h-4 text-purple-400" />
                      <span>Photo Management Studio (আপনার ছবি পরিবর্তন করুন)</span>
                    </h3>
                    <p className="text-3xs text-slate-300 mt-0.5">
                      কম্পিউটার বা মোবাইল থেকে আপনার যেকোনো ছবি আপলোড করুন, অথবা সরাসরি অনলাইন লিংক দিন। এটি স্বয়ংক্রিয়ভাবে হাই কোয়ালিটিতে কম্প্রেস হয়ে ওয়েবসাইটে যুক্ত হবে।
                    </p>
                  </div>
                  <span className="text-3xs font-mono px-2.5 py-1 rounded bg-purple-900/60 text-purple-200 border border-purple-500/30 self-start sm:self-auto">
                    Auto-Compression Enabled (0 errors)
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* HERO MAIN PORTRAIT */}
                  <div className="p-4 rounded-xl bg-[#13131f] border border-purple-500/30 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold uppercase text-white flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                          <span>1. Main Hero Portrait (মূল ছবি)</span>
                        </span>
                        <span className="text-3xs font-mono text-purple-300 bg-purple-950/80 px-2 py-0.5 rounded border border-purple-500/30">
                          Shows on Homepage Top
                        </span>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mb-4">
                        <div className="relative group shrink-0">
                          <img
                            src={resolveImageUrl(personalForm.portraitImage, purplePortraitImg)}
                            alt="Hero Portrait Preview"
                            className="w-24 h-32 object-cover object-top rounded-xl border-2 border-purple-500/60 shadow-md"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
                            <span className="text-3xs font-mono text-white">Active</span>
                          </div>
                        </div>

                        <div className="space-y-2 flex-1">
                          <div className="text-2xs text-slate-300 font-medium">
                            Use this photo as your primary front-facing digital marketer portrait.
                          </div>

                          {/* Upload from Device Button */}
                          <div>
                            <input
                              type="file"
                              ref={heroImageInputRef}
                              onChange={handleHeroFileUpload}
                              accept="image/*"
                              className="hidden"
                            />
                            <button
                              type="button"
                              disabled={heroImageLoading}
                              onClick={() => heroImageInputRef.current?.click()}
                              className="w-full sm:w-auto px-4 py-2 text-xs font-bold uppercase tracking-wider bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white rounded-xl transition-all shadow-[0_0_15px_rgba(168,85,247,0.4)] flex items-center justify-center gap-2"
                            >
                              {heroImageLoading ? (
                                <>
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                  <span>Optimizing Photo...</span>
                                </>
                              ) : (
                                <>
                                  <Upload className="w-3.5 h-3.5" />
                                  <span>Upload from Device (কম্পিউটার/মোবাইল)</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Success / Error Banners */}
                      {heroImageSuccess && (
                        <div className="p-2 mb-3 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-3xs flex items-center gap-1.5 font-mono">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span>{heroImageSuccess}</span>
                        </div>
                      )}
                      {heroUrlError && (
                        <div className="p-2 mb-3 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-300 text-3xs flex items-center gap-1.5 font-mono">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{heroUrlError}</span>
                        </div>
                      )}

                      {/* Paste Online Image URL Option */}
                      <div className="space-y-1.5 pt-2 border-t border-[#222234]">
                        <label className="block text-3xs font-mono text-slate-400">
                          Or Paste Online Image URL (অনলাইন ইমেজ লিঙ্ক):
                        </label>
                        <div className="flex gap-1.5">
                          <input
                            type="url"
                            placeholder="https://i.ibb.co/... or image link"
                            value={heroUrlInput}
                            onChange={(e) => setHeroUrlInput(e.target.value)}
                            className="flex-1 px-2.5 py-1.5 rounded-lg bg-[#1a1a28] border border-[#2c2c42] text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-purple-500"
                          />
                          <button
                            type="button"
                            onClick={handleApplyHeroUrl}
                            disabled={heroImageLoading || !heroUrlInput.trim()}
                            className="px-3 py-1.5 text-2xs font-bold uppercase bg-[#28283e] hover:bg-purple-600 disabled:opacity-40 text-white rounded-lg transition-colors shrink-0"
                          >
                            Apply URL
                          </button>
                        </div>
                      </div>

                      {/* Quick Presets Picker */}
                      <div className="pt-3">
                        <span className="block text-3xs font-mono text-slate-400 mb-1.5">
                          Or Choose from Available Studio Portraits:
                        </span>
                        <div className="flex gap-2">
                          {PRESET_PORTRAITS.map((preset) => (
                            <button
                              key={preset.id}
                              type="button"
                              onClick={() => handleSelectPresetHero(preset.url)}
                              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#1c1c2a] hover:bg-[#252538] border border-[#2e2e44] text-3xs text-purple-300 transition-colors"
                            >
                              <img src={preset.url} alt="" className="w-4 h-4 object-cover rounded-full" />
                              <span>{preset.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SECONDARY / CORPORATE PHOTO */}
                  <div className="p-4 rounded-xl bg-[#13131f] border border-purple-500/30 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold uppercase text-white flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-indigo-400" />
                          <span>2. Secondary / Corporate Photo (অলটারনেট ছবি)</span>
                        </span>
                        <span className="text-3xs font-mono text-indigo-300 bg-indigo-950/80 px-2 py-0.5 rounded border border-indigo-500/30">
                          Shows in CV & Switcher
                        </span>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mb-4">
                        <div className="relative group shrink-0">
                          <img
                            src={resolveImageUrl(personalForm.corporateImage, corporatePortraitImg)}
                            alt="Secondary Portrait Preview"
                            className="w-24 h-32 object-cover object-top rounded-t-full rounded-b-lg border-2 border-indigo-500/60 shadow-md"
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-full rounded-b-lg flex items-center justify-center">
                            <span className="text-3xs font-mono text-white">Active</span>
                          </div>
                        </div>

                        <div className="space-y-2 flex-1">
                          <div className="text-2xs text-slate-300 font-medium">
                            Formal executive portrait for CV Modal and Hero photo style switch.
                          </div>

                          {/* Upload Secondary */}
                          <div>
                            <input
                              type="file"
                              ref={secondaryImageInputRef}
                              onChange={handleSecondaryFileUpload}
                              accept="image/*"
                              className="hidden"
                            />
                            <button
                              type="button"
                              disabled={secondaryImageLoading}
                              onClick={() => secondaryImageInputRef.current?.click()}
                              className="w-full sm:w-auto px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#222236] hover:bg-[#2c2c44] border border-[#3c3c58] text-white rounded-xl transition-all flex items-center justify-center gap-2"
                            >
                              {secondaryImageLoading ? (
                                <>
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                  <span>Optimizing...</span>
                                </>
                              ) : (
                                <>
                                  <Upload className="w-3.5 h-3.5 text-indigo-400" />
                                  <span>Upload Secondary Photo</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Success / Error Banners */}
                      {secondaryImageSuccess && (
                        <div className="p-2 mb-3 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-3xs flex items-center gap-1.5 font-mono">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span>{secondaryImageSuccess}</span>
                        </div>
                      )}
                      {secondaryUrlError && (
                        <div className="p-2 mb-3 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-300 text-3xs flex items-center gap-1.5 font-mono">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{secondaryUrlError}</span>
                        </div>
                      )}

                      {/* Paste Online Image URL Option */}
                      <div className="space-y-1.5 pt-2 border-t border-[#222234]">
                        <label className="block text-3xs font-mono text-slate-400">
                          Or Paste Online Image URL:
                        </label>
                        <div className="flex gap-1.5">
                          <input
                            type="url"
                            placeholder="https://..."
                            value={secondaryUrlInput}
                            onChange={(e) => setSecondaryUrlInput(e.target.value)}
                            className="flex-1 px-2.5 py-1.5 rounded-lg bg-[#1a1a28] border border-[#2c2c42] text-white text-xs placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                          />
                          <button
                            type="button"
                            onClick={handleApplySecondaryUrl}
                            disabled={secondaryImageLoading || !secondaryUrlInput.trim()}
                            className="px-3 py-1.5 text-2xs font-bold uppercase bg-[#28283e] hover:bg-indigo-600 disabled:opacity-40 text-white rounded-lg transition-colors shrink-0"
                          >
                            Apply URL
                          </button>
                        </div>
                      </div>

                      {/* Presets */}
                      <div className="pt-3">
                        <span className="block text-3xs font-mono text-slate-400 mb-1.5">
                          Or Choose from Available Presets:
                        </span>
                        <div className="flex gap-2">
                          {PRESET_PORTRAITS.map((preset) => (
                            <button
                              key={preset.id}
                              type="button"
                              onClick={() => handleSelectPresetSecondary(preset.url)}
                              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#1c1c2a] hover:bg-[#252538] border border-[#2e2e44] text-3xs text-indigo-300 transition-colors"
                            >
                              <img src={preset.url} alt="" className="w-4 h-4 object-cover rounded-full" />
                              <span>{preset.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* BIO & TEXT DETAILS FORM */}
              <form onSubmit={handleSaveProfile} className="p-5 rounded-xl bg-[#141420] border border-[#222232] space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#202030]">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-purple-300 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>Personal Information & Titles (নাম ও বিবরণ)</span>
                  </h3>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all shadow-sm flex items-center gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Text Details</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-slate-400 font-mono text-3xs uppercase mb-1">Full Name (পূর্ণ নাম)</label>
                    <input
                      type="text"
                      value={personalForm.name}
                      onChange={(e) => setPersonalForm({ ...personalForm, name: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#181824] border border-[#262638] text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 font-mono text-3xs uppercase mb-1">Display Title (পদবি)</label>
                    <input
                      type="text"
                      value={personalForm.displayTitle}
                      onChange={(e) => setPersonalForm({ ...personalForm, displayTitle: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#181824] border border-[#262638] text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-slate-400 font-mono text-3xs uppercase mb-1">Hero Sub-Slogan (ট্যাগলাইন)</label>
                    <input
                      type="text"
                      value={personalForm.tagline}
                      onChange={(e) => setPersonalForm({ ...personalForm, tagline: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#181824] border border-[#262638] text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 font-mono text-3xs uppercase mb-1">Code Style Slogan</label>
                    <input
                      type="text"
                      value={personalForm.codeSlogan}
                      onChange={(e) => setPersonalForm({ ...personalForm, codeSlogan: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#181824] border border-[#262638] text-white font-mono focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 font-mono text-3xs uppercase mb-1">Years Experience Badge</label>
                    <input
                      type="text"
                      value={personalForm.experienceYears}
                      onChange={(e) => setPersonalForm({ ...personalForm, experienceYears: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#181824] border border-[#262638] text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-slate-400 font-mono text-3xs uppercase mb-1">Career Objective / Bio (English)</label>
                    <textarea
                      rows={3}
                      value={personalForm.objectiveEn}
                      onChange={(e) => setPersonalForm({ ...personalForm, objectiveEn: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#181824] border border-[#262638] text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-slate-400 font-mono text-3xs uppercase mb-1">Career Objective / Bio (বাংলা)</label>
                    <textarea
                      rows={3}
                      value={personalForm.objectiveBn}
                      onChange={(e) => setPersonalForm({ ...personalForm, objectiveBn: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#181824] border border-[#262638] text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-3 border-t border-[#1e1e2d]">
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-[0_0_15px_rgba(168,85,247,0.4)] flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save All Profile Changes</span>
                  </button>
                </div>
              </form>

              {/* CORE EXPERTISE & FOCUS MANAGER */}
              <div
                ref={coreExpertiseSectionRef}
                id="admin-core-expertise-section"
                className="p-5 rounded-xl bg-[#141420] border border-purple-500/30 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#202030]">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-purple-300 flex items-center gap-2">
                      <Layers className="w-4 h-4" />
                      <span>Core Expertise &amp; Focus ({coreExpertiseForm.length} Skills)</span>
                    </h3>
                    <p className="text-3xs text-slate-400 font-mono mt-0.5">
                      হোমপেজের &quot;Core Expertise &amp; Focus&quot; কার্ডের স্কিলগুলো এখান থেকে যোগ, এডিট বা ওপর-নিচে সাজান (Top 5 Priority Highlighted)
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleResetCoreExpertise}
                      className="px-3 py-1.5 bg-[#1b1b2b] hover:bg-[#242438] text-purple-300 hover:text-white text-3xs font-bold uppercase tracking-wider rounded-lg border border-purple-500/30 transition-colors flex items-center gap-1.5"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset Default 11</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleSaveCoreExpertise}
                      className="px-4 py-1.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all shadow-sm flex items-center gap-1.5"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>Save Skills</span>
                    </button>
                  </div>
                </div>

                {/* Add New Skill Bar */}
                <form onSubmit={handleAddCoreExpertise} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add new skill (e.g. Technical SEO, Shopify Design)..."
                    value={newExpertiseInput}
                    onChange={(e) => setNewExpertiseInput(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-lg bg-[#181826] border border-[#2a2a3e] text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500"
                  />
                  <button
                    type="submit"
                    disabled={!newExpertiseInput.trim()}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white text-xs font-bold uppercase rounded-lg flex items-center gap-1.5 shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Skill</span>
                  </button>
                </form>

                {/* Editable Ordered List */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {coreExpertiseForm.map((skill, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 p-2 rounded-lg bg-[#181826] border border-[#26263a] focus-within:border-purple-500/60"
                    >
                      <span
                        className={`font-mono text-2xs tabular-nums w-6 text-center shrink-0 font-bold ${
                          idx < 5 ? 'text-purple-400' : 'text-slate-400'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>

                      <input
                        type="text"
                        value={skill}
                        onChange={(e) => {
                          const updated = [...coreExpertiseForm];
                          updated[idx] = e.target.value;
                          setCoreExpertiseForm(updated);
                        }}
                        className="flex-1 min-w-0 px-2 py-1 bg-[#101018] border border-[#2a2a3e] rounded text-xs text-white focus:outline-none focus:border-purple-500"
                      />

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleMoveCoreExpertise(idx, -1)}
                          disabled={idx === 0}
                          className="p-1 rounded bg-[#222234] hover:bg-purple-600 disabled:opacity-30 text-slate-300 hover:text-white transition-colors"
                          title="Move Up"
                        >
                          <ArrowUp className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveCoreExpertise(idx, 1)}
                          disabled={idx === coreExpertiseForm.length - 1}
                          className="p-1 rounded bg-[#222234] hover:bg-purple-600 disabled:opacity-30 text-slate-300 hover:text-white transition-colors"
                          title="Move Down"
                        >
                          <ArrowDown className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteCoreExpertise(idx)}
                          className="p-1 rounded bg-[#222234] hover:bg-rose-600 text-rose-400 hover:text-white transition-colors"
                          title="Delete Skill"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 2: FEATURED PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                    <span>Featured Projects ({data.projects.length} Total)</span>
                    <span className="text-3xs font-mono text-purple-300 bg-purple-900/50 px-2 py-0.5 rounded">
                      Image Replace & Customization
                    </span>
                  </h3>
                  <p className="text-3xs text-slate-400 font-mono mt-0.5">
                    প্রতিটি প্রজেক্টের ছবি, টাইটেল ও ফলাফল পরিবর্তন করুন বা নতুন প্রজেক্ট যুক্ত করুন
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={async () => {
                      if (confirm("Reset / Reload Shamsun's 4 new featured projects (AI Tech Gadgets, E-Commerce, Virtual Try-On, AI Influencer UGC)?")) {
                        await resetProjectsToDefault();
                        triggerToast('Loaded 4 new featured projects!');
                      }
                    }}
                    className="px-3 py-2 text-xs font-bold uppercase tracking-wider bg-[#1d1d2b] hover:bg-[#28283d] text-purple-300 hover:text-white rounded-xl transition-all border border-purple-500/30 flex items-center gap-1.5"
                    title="Reload Shamsun's 4 New Featured Projects"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                    <span>Load 4 New Projects</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowAddProject(!showAddProject)}
                    className="px-3.5 py-2 text-xs font-bold uppercase tracking-wider bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-all flex items-center gap-1.5 shadow-[0_0_12px_rgba(168,85,247,0.3)]"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Project</span>
                  </button>
                </div>
              </div>

              {/* Hidden file input for changing existing project image */}
              <input
                type="file"
                ref={existingProjectImageInputRef}
                onChange={handleExistingProjectImageUpload}
                accept="image/*"
                className="hidden"
              />

              {/* DEDICATED FEATURED / FUTURE IMAGE CUSTOMIZER STUDIO */}
              {data.projects.length > 0 && (() => {
                const safeIdx = Math.min(Math.max(0, selectedProjectForImage), data.projects.length - 1);
                const currentProj = data.projects[safeIdx] || data.projects[0];

                return (
                  <div className="p-5 rounded-2xl bg-gradient-to-b from-[#161626] to-[#0f0f18] border border-purple-500/40 shadow-[0_4px_30px_rgba(168,85,247,0.15)] space-y-5">
                    {/* Studio Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#252538]">
                      <div>
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 rounded-lg bg-purple-900/60 text-purple-300 border border-purple-500/30">
                            <Camera className="w-4 h-4" />
                          </div>
                          <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                            <span>Featured Image Studio (ফিউচার / ফিচার্ড ইমেজ এডিটর)</span>
                          </h4>
                          <span className="text-3xs font-mono px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span>Live Sync Active</span>
                          </span>
                        </div>
                        <p className="text-2xs text-slate-300 mt-1">
                          মোবাইল বা কম্পিউটার থেকে যেকোনো ছবি আপলোড করুন, অনলাইন লিঙ্ক দিন, অথবা রেডিমেড প্রিমিয়াম প্রিসেট সিলেক্ট করুন — এটি সরাসরি লাইভ ওয়েবসাইটে শো করবে।
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => studioProjectImageInputRef.current?.click()}
                        disabled={projectImageLoading}
                        className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white rounded-xl transition-all shadow-[0_0_15px_rgba(168,85,247,0.4)] flex items-center gap-2 shrink-0 self-start sm:self-auto"
                      >
                        {projectImageLoading ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Upload className="w-3.5 h-3.5" />
                        )}
                        <span>Upload Photo (ছবি দিন)</span>
                      </button>
                    </div>

                    {/* Hidden file input for studio upload */}
                    <input
                      type="file"
                      ref={studioProjectImageInputRef}
                      onChange={handleStudioFileUpload}
                      accept="image/*"
                      className="hidden"
                    />

                    {/* Project Selector Pills */}
                    <div>
                      <div className="text-3xs font-mono text-purple-300 uppercase tracking-wider mb-2 flex items-center justify-between">
                        <span>1. Select Featured Project (যে প্রজেক্টের ছবি পরিবর্তন করবেন সিলেক্ট করুন):</span>
                        <span className="text-slate-400 font-mono">Total {data.projects.length} Projects</span>
                      </div>
                      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
                        {data.projects.map((proj, pIdx) => {
                          const isSelected = safeIdx === pIdx;
                          return (
                            <button
                              key={proj.id || pIdx}
                              type="button"
                              onClick={() => {
                                setSelectedProjectForImage(pIdx);
                                setStudioImageError(null);
                                setStudioImageSuccess(null);
                              }}
                              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border text-left shrink-0 transition-all ${
                                isSelected
                                  ? 'bg-purple-950/80 border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.3)] text-white'
                                  : 'bg-[#12121e] border-[#222234] hover:border-purple-500/40 text-slate-300 hover:text-white'
                              }`}
                            >
                              <div className="relative w-10 h-7 rounded-md overflow-hidden bg-black/60 shrink-0 border border-white/10">
                                <img
                                  src={resolveImageUrl(proj.image, getPublicFallbackUrl(proj.image))}
                                  alt={proj.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div>
                                <div className="flex items-center gap-1.5">
                                  <span className="font-mono text-3xs font-bold text-purple-400">{proj.number || `0${pIdx + 1}`}</span>
                                  <span className="text-xs font-bold truncate max-w-[120px]">{proj.title}</span>
                                </div>
                                <div className="text-3xs font-mono text-slate-400 truncate max-w-[120px]">{proj.clientIndustry}</div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Active Project Image Customizer View */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-1">
                      {/* Left: Large Live Preview */}
                      <div className="lg:col-span-5 space-y-2.5">
                        <div className="flex items-center justify-between text-3xs font-mono">
                          <span className="text-purple-300 font-semibold uppercase">
                            Current Live Image (বর্তমান লাইভ ছবি):
                          </span>
                          <span className="text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                            Active on Live Site
                          </span>
                        </div>

                        <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#0c0c14] border-2 border-purple-500/50 shadow-lg group/preview">
                          <img
                            src={resolveImageUrl(currentProj.image, getPublicFallbackUrl(currentProj.image))}
                            alt={currentProj.title}
                            className="w-full h-full object-cover"
                          />

                          {/* Overlay Badges */}
                          <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md bg-black/85 backdrop-blur-md text-white font-mono text-3xs font-bold border border-white/10 flex items-center gap-1.5">
                            <span className="text-purple-400 font-bold">{currentProj.number}</span>
                            <span className="truncate max-w-[140px]">{currentProj.title}</span>
                          </div>

                          <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/85 backdrop-blur-md text-3xs font-mono text-slate-300 border border-white/10">
                            {currentProj.image?.startsWith('data:') 
                              ? 'Device Upload (Custom)' 
                              : currentProj.image?.startsWith('http') 
                              ? 'External Web Link' 
                              : 'Curated Asset'}
                          </div>

                          {/* Hover Upload Overlay */}
                          <button
                            type="button"
                            onClick={() => studioProjectImageInputRef.current?.click()}
                            className="absolute inset-0 bg-black/60 opacity-0 group-hover/preview:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-xs font-bold gap-1"
                          >
                            <Camera className="w-5 h-5 text-purple-400" />
                            <span>Click to Upload New Image</span>
                            <span className="text-3xs font-normal text-slate-300 font-mono">JPG, PNG, WEBP (Auto-compressed)</span>
                          </button>
                        </div>

                        {/* Status Message */}
                        {studioImageSuccess && (
                          <div className="p-2.5 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-3xs flex items-center gap-2 font-mono">
                            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                            <span>{studioImageSuccess}</span>
                          </div>
                        )}
                        {studioImageError && (
                          <div className="p-2.5 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-300 text-3xs flex items-center gap-2 font-mono">
                            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                            <span>{studioImageError}</span>
                          </div>
                        )}
                      </div>

                      {/* Right: 3 Customization Methods */}
                      <div className="lg:col-span-7 space-y-3.5">
                        {/* Method 1: Upload from Mobile or Computer */}
                        <div className="p-3.5 rounded-xl bg-[#12121e] border border-[#232336] space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-white flex items-center gap-1.5">
                              <Upload className="w-3.5 h-3.5 text-purple-400" />
                              <span>1. Upload from Device (কম্পিউটার/মোবাইল থেকে নতুন ছবি দিন)</span>
                            </span>
                            <span className="text-3xs font-mono text-purple-300 bg-purple-950/80 px-2 py-0.5 rounded border border-purple-500/30">
                              Instant WebP Compression
                            </span>
                          </div>
                          <p className="text-3xs text-slate-400">
                            গ্যালারি থেকে আপনার যেকোনো ছবি সিলেক্ট করুন। সাইজ স্বয়ংক্রিয়ভাবে অপ্টিমাইজ হয়ে লাইভ সাইটে যুক্ত হবে।
                          </p>
                          <button
                            type="button"
                            disabled={projectImageLoading}
                            onClick={() => studioProjectImageInputRef.current?.click()}
                            className="w-full py-2.5 px-4 rounded-xl bg-[#1e1e2f] hover:bg-purple-600 hover:text-white text-purple-200 border border-purple-500/30 text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-sm"
                          >
                            {projectImageLoading ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin text-purple-400" />
                                <span>Optimizing & Saving Image...</span>
                              </>
                            ) : (
                              <>
                                <Camera className="w-4 h-4 text-purple-400" />
                                <span>Choose Image File (ছবি সিলেক্ট করুন)</span>
                              </>
                            )}
                          </button>
                        </div>

                        {/* Method 2: Paste Online Image Link */}
                        <div className="p-3.5 rounded-xl bg-[#12121e] border border-[#232336] space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-white flex items-center gap-1.5">
                              <LinkIcon className="w-3.5 h-3.5 text-purple-400" />
                              <span>2. Paste Online Image Link (অনলাইন ইমেজ লিঙ্ক দিন)</span>
                            </span>
                          </div>
                          <div className="flex gap-2">
                            <input
                              type="url"
                              placeholder="https://images.unsplash.com/... or any image URL"
                              value={studioImageUrlInput}
                              onChange={(e) => setStudioImageUrlInput(e.target.value)}
                              className="flex-1 px-3 py-2 rounded-xl bg-[#0c0c14] border border-[#26263a] text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500 font-mono"
                            />
                            <button
                              type="button"
                              onClick={handleStudioApplyUrl}
                              disabled={!studioImageUrlInput.trim() || projectImageLoading}
                              className="px-4 py-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white text-xs font-bold rounded-xl transition-all shrink-0 flex items-center gap-1 shadow-sm"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Apply Link</span>
                            </button>
                          </div>
                        </div>

                        {/* Method 3: 1-Click Curated Presets Library */}
                        <div className="p-3.5 rounded-xl bg-[#12121e] border border-[#232336] space-y-2.5">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-white flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                              <span>3. Curated Presets (রেডিমেড প্রিমিয়াম প্রজেক্ট ছবি)</span>
                            </span>
                            <button
                              type="button"
                              onClick={handleStudioReset}
                              className="text-3xs font-mono text-purple-400 hover:text-white flex items-center gap-1"
                              title="Reset to default original image"
                            >
                              <RotateCcw className="w-3 h-3" />
                              <span>Reset Default</span>
                            </button>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {PRESET_FEATURED_PROJECT_IMAGES.map((preset) => (
                              <button
                                key={preset.id}
                                type="button"
                                onClick={() => handleStudioApplyPreset(preset.url, preset.title)}
                                className="p-1.5 rounded-lg bg-[#0c0c14] border border-[#222234] hover:border-purple-500 text-left transition-all group flex flex-col justify-between"
                              >
                                <div className="relative aspect-[16/10] w-full rounded overflow-hidden mb-1.5 bg-black/40">
                                  <img
                                    src={preset.url}
                                    alt={preset.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                  />
                                </div>
                                <div className="text-3xs font-bold text-white truncate w-full">{preset.title}</div>
                                <div className="text-4xs font-mono text-purple-400 truncate w-full">{preset.category}</div>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* Add Project Form */}
              {showAddProject && (
                <form onSubmit={handleCreateProject} className="p-5 rounded-xl bg-[#151522] border border-purple-500/40 space-y-4">
                  <h4 className="text-xs font-bold uppercase text-purple-300">Add New Case Study</h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block text-3xs text-slate-400 mb-1">Project Number (e.g. 04)</label>
                      <input
                        type="text"
                        value={newProject.number}
                        onChange={(e) => setNewProject({ ...newProject, number: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg bg-[#1c1c2a] border border-[#2e2e42] text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-3xs text-slate-400 mb-1">Project Title *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Real Estate WhatsApp Lead Funnel"
                        value={newProject.title}
                        onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg bg-[#1c1c2a] border border-[#2e2e42] text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-3xs text-slate-400 mb-1">Client Industry</label>
                      <input
                        type="text"
                        placeholder="e.g. Luxury Real Estate"
                        value={newProject.clientIndustry}
                        onChange={(e) => setNewProject({ ...newProject, clientIndustry: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg bg-[#1c1c2a] border border-[#2e2e42] text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-3xs text-slate-400 mb-1">Key Metric (e.g. 6.8x ROAS / 240+ Leads)</label>
                      <input
                        type="text"
                        placeholder="6.8x ROAS"
                        value={newProject.metrics[0]?.value || ''}
                        onChange={(e) => {
                          const updatedMetrics = [...newProject.metrics];
                          updatedMetrics[0] = { label: 'ROAS', value: e.target.value };
                          setNewProject({ ...newProject, metrics: updatedMetrics });
                        }}
                        className="w-full px-3 py-1.5 rounded-lg bg-[#1c1c2a] border border-[#2e2e42] text-white"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-3xs text-slate-400 mb-1">Summary *</label>
                      <textarea
                        rows={2}
                        required
                        placeholder="Brief summary of strategy and outcomes..."
                        value={newProject.summary}
                        onChange={(e) => setNewProject({ ...newProject, summary: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg bg-[#1c1c2a] border border-[#2e2e42] text-white"
                      />
                    </div>

                    {/* Image Upload for Project */}
                    <div className="sm:col-span-2 p-3 rounded-lg bg-[#191926] border border-[#2a2a3c] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={resolveImageUrl(newProject.image, metaPurpleImg)}
                          alt="Project Preview"
                          className="w-20 h-12 object-cover rounded border border-white/20"
                        />
                        <div>
                          <span className="text-2xs text-slate-200 block font-bold">Project Screenshot / Visual</span>
                          <span className="text-3xs text-slate-400">Upload graphic or banner for this case study</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          type="file"
                          ref={newProjectImageInputRef}
                          onChange={handleNewProjectImageUpload}
                          accept="image/*"
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={() => newProjectImageInputRef.current?.click()}
                          className="px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white text-2xs font-bold rounded-lg flex items-center gap-1.5"
                        >
                          <Upload className="w-3 h-3" />
                          <span>Upload Image</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowAddProject(false)}
                      className="px-4 py-2 text-xs text-slate-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-purple-600 text-white text-xs font-bold uppercase rounded-lg"
                    >
                      Save Project
                    </button>
                  </div>
                </form>
              )}

              {/* Projects List with direct image replacement */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {data.projects.map((proj, idx) => (
                  <div
                    key={proj.id || idx}
                    className={`p-4 rounded-xl border space-y-3 relative group transition-all ${
                      selectedProjectForImage === idx
                        ? 'bg-[#181828] border-purple-500/70 shadow-[0_0_20px_rgba(168,85,247,0.2)]'
                        : 'bg-[#141420] border-[#222232] hover:border-purple-500/40'
                    }`}
                  >
                    <div className="flex gap-3 items-start">
                      <div className="relative shrink-0 group/img">
                        <img
                          src={resolveImageUrl(proj.image, getPublicFallbackUrl(proj.image))}
                          alt={proj.title}
                          className="w-24 h-16 object-cover rounded-lg border border-purple-500/30"
                          onError={(e) => {
                            const target = e.currentTarget;
                            const publicUrl = getPublicFallbackUrl(proj.image);
                            if (!target.dataset.triedPublic && target.src !== publicUrl) {
                              target.dataset.triedPublic = 'true';
                              target.src = publicUrl;
                              return;
                            }
                            if (!target.dataset.hasFallback) {
                              target.dataset.hasFallback = 'true';
                              target.src = techGadgetsImg;
                            }
                          }}
                        />
                        <label
                          htmlFor={`card-file-${idx}`}
                          className="absolute inset-0 bg-black/60 rounded-lg opacity-0 group-hover/img:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-3xs font-bold cursor-pointer"
                          title="Click to replace image"
                        >
                          <Camera className="w-3.5 h-3.5 mb-0.5 text-purple-400" />
                          <span>Change</span>
                        </label>
                      </div>

                      {/* Hidden direct file input per card */}
                      <input
                        id={`card-file-${idx}`}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleDirectProjectUpload(idx, file);
                          e.target.value = '';
                        }}
                      />

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-2xs text-purple-400 font-bold">{proj.number}</span>
                          <h4 className="text-xs font-bold text-white truncate">{proj.title}</h4>
                        </div>
                        <div className="text-3xs font-mono text-slate-400">{proj.clientIndustry}</div>
                        <div className="text-2xs font-mono text-emerald-400 font-bold mt-1">
                          {proj.metrics[0]?.label}: {proj.metrics[0]?.value}
                        </div>
                      </div>
                    </div>

                    {/* Inline Image Change Controls */}
                    <div className="p-2.5 rounded-lg bg-[#181826] border border-[#242436] space-y-2">
                      <div className="flex items-center justify-between text-3xs">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedProjectForImage(idx);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="text-purple-300 hover:text-white font-bold flex items-center gap-1 font-mono"
                        >
                          <Sparkles className="w-3 h-3 text-purple-400" />
                          <span>Open in Top Studio</span>
                        </button>
                        <label
                          htmlFor={`card-file-${idx}`}
                          className="px-2 py-0.5 rounded bg-purple-600 hover:bg-purple-500 text-white font-bold uppercase transition-colors cursor-pointer"
                        >
                          Upload Photo
                        </label>
                      </div>

                      <div className="flex gap-1.5">
                        <input
                          type="url"
                          placeholder="Or paste image URL..."
                          value={editingProjectIdx === idx ? projectUrlInput : ''}
                          onFocus={() => setEditingProjectIdx(idx)}
                          onChange={(e) => setProjectUrlInput(e.target.value)}
                          className="flex-1 px-2 py-1 rounded bg-[#101018] border border-[#2a2a3e] text-3xs text-white placeholder:text-slate-500 font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => handleApplyProjectUrl(idx)}
                          disabled={editingProjectIdx !== idx || !projectUrlInput.trim() || projectImageLoading}
                          className="px-2 py-1 bg-[#252538] hover:bg-purple-600 disabled:opacity-40 text-white text-3xs font-bold rounded transition-colors shrink-0"
                        >
                          Apply
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#1e1e2d] text-2xs">
                      <button
                        type="button"
                        onClick={() => {
                          const newTitle = prompt('Edit Project Title:', proj.title);
                          if (newTitle) {
                            updateProject(idx, { ...proj, title: newTitle });
                            triggerToast();
                          }
                        }}
                        className="text-purple-300 hover:text-white font-mono"
                      >
                        [Edit Title & Details]
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`Delete project "${proj.title}"?`)) {
                            deleteProject(idx);
                            triggerToast('Project deleted');
                          }
                        }}
                        className="text-rose-400 hover:text-rose-300 flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: SERVICES */}
          {activeTab === 'services' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    Services & Specializations ({data.services.length} Total)
                  </h3>
                  <p className="text-3xs text-slate-400 font-mono">
                    Edit service titles, descriptions, and feature bullet points
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddService(!showAddService)}
                  className="px-3.5 py-2 text-xs font-bold uppercase tracking-wider bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-all flex items-center gap-1.5 shadow-[0_0_12px_rgba(168,85,247,0.3)]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Service</span>
                </button>
              </div>

              {/* Add Service Form */}
              {showAddService && (
                <form onSubmit={handleCreateService} className="p-5 rounded-xl bg-[#151522] border border-purple-500/40 space-y-4">
                  <h4 className="text-xs font-bold uppercase text-purple-300">Add New Service Card</h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block text-3xs text-slate-400 mb-1">Service Number (e.g. 07)</label>
                      <input
                        type="text"
                        value={newService.number}
                        onChange={(e) => setNewService({ ...newService, number: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg bg-[#1c1c2a] border border-[#2e2e42] text-white font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-3xs text-slate-400 mb-1">Service Title *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. TIKTOK ADS & VIRAL REELS"
                        value={newService.title}
                        onChange={(e) => setNewService({ ...newService, title: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg bg-[#1c1c2a] border border-[#2e2e42] text-white"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-3xs text-slate-400 mb-1">Short Description *</label>
                      <textarea
                        rows={2}
                        required
                        placeholder="Brief overview of how this service helps clients grow..."
                        value={newService.description}
                        onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                        className="w-full px-3 py-1.5 rounded-lg bg-[#1c1c2a] border border-[#2e2e42] text-white"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddService(false)}
                      className="px-4 py-2 text-xs text-slate-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-purple-600 text-white text-xs font-bold uppercase rounded-lg"
                    >
                      Create Service
                    </button>
                  </div>
                </form>
              )}

              {/* Service Cards List */}
              <div className="space-y-3">
                {data.services.map((srv, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#141420] border border-[#222232] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1 max-w-xl">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-purple-400">{srv.number}</span>
                        <h4 className="text-xs sm:text-sm font-bold text-white uppercase">{srv.title}</h4>
                      </div>
                      <p className="text-2xs sm:text-xs text-slate-400 line-clamp-2">{srv.description}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          const newTitle = prompt('Edit Service Title:', srv.title);
                          if (newTitle) {
                            const newDesc = prompt('Edit Service Description:', srv.description) || srv.description;
                            updateService(idx, { ...srv, title: newTitle, description: newDesc });
                            triggerToast();
                          }
                        }}
                        className="px-3 py-1.5 text-2xs font-bold uppercase bg-[#1d1d2b] hover:bg-[#252538] text-purple-300 border border-[#303045] rounded-lg"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`Delete "${srv.title}"?`)) {
                            deleteService(idx);
                            triggerToast();
                          }
                        }}
                        className="p-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 rounded-lg transition-colors"
                        title="Delete service"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: STATS COUNTERS */}
          {activeTab === 'stats' && (
            <form onSubmit={handleSaveStats} className="p-5 rounded-xl bg-[#141420] border border-[#222232] space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#202030]">
                <h3 className="text-xs font-bold uppercase tracking-wider text-purple-300 flex items-center gap-2">
                  <BarChart2 className="w-4 h-4" />
                  <span>Update Key KPI Counters (চারটি মেট্রিক কাউন্টার)</span>
                </h3>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold uppercase rounded-lg"
                >
                  Save Stats
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {statsForm.map((stat, idx) => (
                  <div key={idx} className="p-3.5 rounded-lg bg-[#181826] border border-[#26263a] space-y-2">
                    <span className="text-3xs font-mono text-purple-400 font-bold block">Stat #{idx + 1}</span>
                    <div>
                      <label className="block text-3xs text-slate-400 mb-0.5">Value (e.g. 4+, 150+)</label>
                      <input
                        type="text"
                        value={stat.value}
                        onChange={(e) => {
                          const updated = [...statsForm];
                          updated[idx].value = e.target.value;
                          setStatsForm(updated);
                        }}
                        className="w-full px-3 py-1.5 rounded bg-[#101018] border border-[#303046] text-white font-bold font-mono text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-3xs text-slate-400 mb-0.5">Label</label>
                      <input
                        type="text"
                        value={stat.label}
                        onChange={(e) => {
                          const updated = [...statsForm];
                          updated[idx].label = e.target.value;
                          setStatsForm(updated);
                        }}
                        className="w-full px-3 py-1.5 rounded bg-[#101018] border border-[#303046] text-white text-xs uppercase"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold uppercase rounded-xl transition-all shadow-[0_0_15px_rgba(168,85,247,0.4)]"
                >
                  Save Stats Counters
                </button>
              </div>
            </form>
          )}

          {/* TAB 5: TOOLKIT & PROCESS */}
          {activeTab === 'toolkit' && (
            <div className="space-y-6">
              
              {/* Toolkit Management */}
              <div className="p-5 rounded-xl bg-[#141420] border border-[#202030] space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-purple-300">
                  Manage "My Toolkit" Icons & Tags
                </h3>

                <form onSubmit={handleAddToolSubmit} className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="New Tool Name (e.g. TikTok Ads, Zapier)"
                    value={newToolName}
                    onChange={(e) => setNewToolName(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-lg bg-[#181826] border border-[#2a2a3e] text-xs text-white"
                  />
                  <input
                    type="text"
                    placeholder="Category (e.g. Ads, CRM)"
                    value={newToolCat}
                    onChange={(e) => setNewToolCat(e.target.value)}
                    className="w-32 px-3 py-2 rounded-lg bg-[#181826] border border-[#2a2a3e] text-xs text-white font-mono"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold uppercase rounded-lg"
                  >
                    Add Tool
                  </button>
                </form>

                <div className="flex flex-wrap gap-2 pt-2">
                  {data.toolkit.map((tool, idx) => (
                    <div
                      key={idx}
                      className="px-3 py-1.5 rounded-lg bg-[#1a1a28] border border-[#28283e] flex items-center gap-2 text-xs"
                    >
                      <span className="font-semibold text-white">{tool.name}</span>
                      <span className="text-3xs font-mono text-purple-400">({tool.category})</span>
                      <button
                        type="button"
                        onClick={() => {
                          deleteTool(idx);
                          triggerToast('Tool removed');
                        }}
                        className="text-slate-500 hover:text-rose-400 ml-1"
                        title="Remove tool"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Work Process Steps */}
              <div className="p-5 rounded-xl bg-[#141420] border border-[#202030] space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-purple-300">
                  Work Process 4 Steps
                </h3>

                <div className="space-y-3">
                  {data.workProcess.map((step, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-[#181826] border border-[#26263a] text-xs space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-purple-400 font-bold">{step.step}</span>
                        <input
                          type="text"
                          value={step.title}
                          onChange={(e) => {
                            const updated = [...data.workProcess];
                            updated[idx].title = e.target.value;
                            updateProcessSteps(updated);
                          }}
                          className="px-2 py-1 bg-[#202032] border border-[#303048] rounded text-white font-bold uppercase text-2xs flex-1"
                        />
                      </div>
                      <input
                        type="text"
                        value={step.desc}
                        onChange={(e) => {
                          const updated = [...data.workProcess];
                          updated[idx].desc = e.target.value;
                          updateProcessSteps(updated);
                        }}
                        className="w-full px-2 py-1 bg-[#202032] border border-[#303048] rounded text-slate-300 text-2xs"
                      />
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 6: CONTACT INFO */}
          {activeTab === 'contact' && (
            <div className="space-y-4 text-xs">
              <div className="p-5 rounded-xl bg-[#141420] border border-[#202030] space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-purple-300">
                  Update Official Contact Channels (যোগাযোগের তথ্য)
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-3xs font-mono text-slate-400 mb-1">Phone Number (ফোন নম্বর)</label>
                    <input
                      type="text"
                      value={personalForm.phone}
                      onChange={(e) => {
                        setPersonalForm({ ...personalForm, phone: e.target.value });
                        updatePersonal({ phone: e.target.value });
                      }}
                      className="w-full px-3 py-2 rounded-lg bg-[#181826] border border-[#2a2a3e] text-white font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-3xs font-mono text-slate-400 mb-1">Primary Email Address (ইমেইল)</label>
                    <input
                      type="email"
                      value={personalForm.email}
                      onChange={(e) => {
                        setPersonalForm({ ...personalForm, email: e.target.value });
                        updatePersonal({ email: e.target.value });
                      }}
                      className="w-full px-3 py-2 rounded-lg bg-[#181826] border border-[#2a2a3e] text-white"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-3xs font-mono text-slate-400 mb-1">Present Location (বর্তমান ঠিকানা)</label>
                    <input
                      type="text"
                      value={personalForm.location}
                      onChange={(e) => {
                        setPersonalForm({ ...personalForm, location: e.target.value });
                        updatePersonal({ location: e.target.value });
                      }}
                      className="w-full px-3 py-2 rounded-lg bg-[#181826] border border-[#2a2a3e] text-white"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-3xs font-mono text-slate-400 mb-1">Permanent Location (স্থায়ী ঠিকানা)</label>
                    <input
                      type="text"
                      value={personalForm.permanentLocation}
                      onChange={(e) => {
                        setPersonalForm({ ...personalForm, permanentLocation: e.target.value });
                        updatePersonal({ permanentLocation: e.target.value });
                      }}
                      className="w-full px-3 py-2 rounded-lg bg-[#181826] border border-[#2a2a3e] text-white"
                    />
                  </div>
                </div>

                <div className="pt-2 text-3xs font-mono text-emerald-400">
                  ✓ Contact information updates immediately on the live website and WhatsApp links.
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: BACKUP & RESET */}
          {activeTab === 'backup' && (
            <div className="p-6 rounded-xl bg-[#141420] border border-[#202030] space-y-6 text-xs">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-1">
                  Backup, Restore & Reset Website Data
                </h3>
                <p className="text-slate-400 text-2xs">
                  Export your entire configured portfolio to a JSON file on your computer, or import a saved backup.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {/* Export */}
                <div className="p-4 rounded-xl bg-[#191926] border border-[#28283c] flex flex-col justify-between">
                  <div>
                    <span className="font-bold text-white block mb-1">Export Backup</span>
                    <p className="text-3xs text-slate-400 mb-4">Download a .json file with all your custom text, projects, and images.</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="w-full py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download JSON</span>
                  </button>
                </div>

                {/* Import */}
                <div className="p-4 rounded-xl bg-[#191926] border border-[#28283c] flex flex-col justify-between">
                  <div>
                    <span className="font-bold text-white block mb-1">Restore Backup</span>
                    <p className="text-3xs text-slate-400 mb-4">Upload a previously saved .json backup to restore all your edits.</p>
                  </div>
                  <input
                    type="file"
                    ref={jsonFileInputRef}
                    onChange={handleImportJsonFile}
                    accept=".json"
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => jsonFileInputRef.current?.click()}
                    className="w-full py-2 bg-[#252538] hover:bg-[#2e2e46] text-white font-bold rounded-lg border border-[#3b3b54] flex items-center justify-center gap-1.5"
                  >
                    <FileUp className="w-4 h-4" />
                    <span>Import JSON</span>
                  </button>
                </div>

                {/* Reset to Factory Original */}
                <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 flex flex-col justify-between">
                  <div>
                    <span className="font-bold text-rose-300 block mb-1">Factory Reset</span>
                    <p className="text-3xs text-rose-300/70 mb-4">Erase custom local edits and revert to the original Shamsun Shahida portfolio.</p>
                  </div>
                  <button
                    type="button"
                    onClick={resetToDefault}
                    className="w-full py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-lg flex items-center justify-center gap-1.5"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reset to Default</span>
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Bottom Bar */}
        <div className="px-5 py-3 bg-[#141420] border-t border-[#202030] flex items-center justify-between text-2xs font-mono">
          <span className="text-slate-400 truncate max-w-sm">
            Current Profile: <strong className="text-white">{data.personal.name}</strong> ({data.projects.length} Projects, {data.services.length} Services)
          </span>

          <button
            type="button"
            onClick={() => setIsAdminOpen(false)}
            className="px-4 py-2 font-bold uppercase bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors shadow-sm shrink-0"
          >
            Done & Return to Site
          </button>
        </div>

      </div>
    </div>
  );
}
