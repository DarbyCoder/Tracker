import { create } from 'zustand';

type Set = Record<string, { reps: number[], weight: number[] }>;
type Hist = Record<string, { date: string; details: Set }>;

interface storehistory {
    history: Hist[];
    setHistory: (val: Hist[]) => void;
    addToHistory: (item: Hist) => void;
}

export const usestorehistory = create<storehistory>((set) => ({
    history: [],
    setHistory: (val) => set({ history: val }),
    addToHistory: (item) => set((state) => ({
        history: [...state.history, item]
    })),
}));