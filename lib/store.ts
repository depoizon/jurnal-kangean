import { create } from "zustand";
import type { ContentItem } from "@/data/types";

export type CameraMode = "map" | "explore";

interface KangeanState {
  mode: CameraMode;
  cameraCommand: "reset" | "top" | "focus" | null;
  selected: ContentItem | null;
  performanceMode: boolean;
  soundOn: boolean;
  setMode: (mode: CameraMode) => void;
  commandCamera: (command: KangeanState["cameraCommand"]) => void;
  select: (item: ContentItem | null) => void;
  setPerformanceMode: (value: boolean) => void;
  setSoundOn: (value: boolean) => void;
}

export const useKangeanStore = create<KangeanState>((set) => ({
  mode: "map",
  cameraCommand: null,
  selected: null,
  performanceMode: false,
  soundOn: false,
  setMode: (mode) => set({ mode, cameraCommand: mode === "map" ? "top" : "reset" }),
  commandCamera: (cameraCommand) => set({ cameraCommand }),
  select: (selected) => set({ selected, cameraCommand: selected ? "focus" : null }),
  setPerformanceMode: (performanceMode) => set({ performanceMode }),
  setSoundOn: (soundOn) => set({ soundOn }),
}));
