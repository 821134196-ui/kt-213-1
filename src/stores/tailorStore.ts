import { create } from 'zustand';
import type { MeasurementData, PatternVersion, WorkOrder } from '../../shared/types';

interface MeasurementRecord {
  id: string;
  orderId: string;
  customerId: string;
  customerName: string;
  data: MeasurementData;
  notes?: string;
  createdAt: string;
}

interface TailorStore {
  pendingMeasurements: WorkOrder[];
  pendingPatterns: PatternVersion[];
  recentMeasurements: MeasurementRecord[];
  stats: {
    pendingMeasurement: number;
    pendingPattern: number;
    pendingReview: number;
    todayCompleted: number;
  };
  selectedCustomer: string | null;
  setPendingMeasurements: (data: WorkOrder[]) => void;
  setPendingPatterns: (data: PatternVersion[]) => void;
  setRecentMeasurements: (data: MeasurementRecord[]) => void;
  setStats: (stats: Partial<TailorStore['stats']>) => void;
  setSelectedCustomer: (id: string | null) => void;
}

export const useTailorStore = create<TailorStore>((set) => ({
  pendingMeasurements: [],
  pendingPatterns: [],
  recentMeasurements: [],
  stats: {
    pendingMeasurement: 0,
    pendingPattern: 0,
    pendingReview: 0,
    todayCompleted: 0,
  },
  selectedCustomer: null,
  setPendingMeasurements: (data) => set({ pendingMeasurements: data }),
  setPendingPatterns: (data) => set({ pendingPatterns: data }),
  setRecentMeasurements: (data) => set({ recentMeasurements: data }),
  setStats: (stats) => set((state) => ({ stats: { ...state.stats, ...stats } })),
  setSelectedCustomer: (id) => set({ selectedCustomer: id }),
}));
