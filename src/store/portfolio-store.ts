import { create } from 'zustand';
import { Portfolio, PortfolioContent, TemplateId } from '@/types/portfolio';

interface PortfolioStore {
  // Active portfolio being edited
  activePortfolio: Portfolio | null;
  isDirty: boolean;

  // Actions
  setActivePortfolio: (portfolio: Portfolio) => void;
  updateContent: (content: Partial<PortfolioContent>) => void;
  updateTemplate: (templateId: TemplateId) => void;
  updateColorPalette: (colorPalette: string) => void;
  clearPortfolio: () => void;
  markClean: () => void;
}

export const usePortfolioStore = create<PortfolioStore>((set) => ({
  activePortfolio: null,
  isDirty: false,

  setActivePortfolio: (portfolio) =>
    set({ activePortfolio: portfolio, isDirty: false }),

  updateContent: (content) =>
    set((state) => ({
      activePortfolio: state.activePortfolio
        ? {
            ...state.activePortfolio,
            content: { ...state.activePortfolio.content, ...content },
          }
        : null,
      isDirty: true,
    })),

  updateTemplate: (templateId) =>
    set((state) => ({
      activePortfolio: state.activePortfolio
        ? { ...state.activePortfolio, templateId }
        : null,
      isDirty: true,
    })),

  updateColorPalette: (colorPalette) =>
    set((state) => ({
      activePortfolio: state.activePortfolio
        ? { ...state.activePortfolio, colorPalette }
        : null,
      isDirty: true,
    })),

  clearPortfolio: () => set({ activePortfolio: null, isDirty: false }),
  markClean: () => set({ isDirty: false }),
}));
