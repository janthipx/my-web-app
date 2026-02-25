import { create } from "zustand";

interface GreenhouseState {
  temperature: number;
  setTemperature: (temp: number) => void;
}

export const useGreenhouseStore = create<GreenhouseState>((set) => ({
  temperature: 28,
  setTemperature: (temp) => set({ temperature: temp }),
}));