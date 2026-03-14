import { create } from 'zustand'

interface InsightExploreState {
  focusedNodeId: string | null
  hoveredNodeId: string | null
  zoomLevel: number
  categoryFilter: string | null
  setFocusedNode: (id: string | null) => void
  setHoveredNode: (id: string | null) => void
  setZoomLevel: (level: number) => void
  setCategoryFilter: (category: string | null) => void
  reset: () => void
}

export const useInsightStore = create<InsightExploreState>((set) => ({
  focusedNodeId: null,
  hoveredNodeId: null,
  zoomLevel: 1,
  categoryFilter: null,

  setFocusedNode: (id) => set({ focusedNodeId: id }),
  setHoveredNode: (id) => set({ hoveredNodeId: id }),
  setZoomLevel: (level) => set({ zoomLevel: level }),
  setCategoryFilter: (category) => set({ categoryFilter: category }),
  reset: () =>
    set({
      focusedNodeId: null,
      hoveredNodeId: null,
      zoomLevel: 1,
      categoryFilter: null,
    }),
}))
