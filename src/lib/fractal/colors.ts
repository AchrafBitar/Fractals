export const CATEGORY_PALETTE: Record<string, { fill: string; stroke: string; glow: string }> = {
  value: {
    fill: 'rgba(26, 107, 90, 0.6)',
    stroke: 'rgba(26, 107, 90, 0.9)',
    glow: 'rgba(26, 107, 90, 0.3)',
  },
  fear: {
    fill: 'rgba(139, 34, 82, 0.6)',
    stroke: 'rgba(139, 34, 82, 0.9)',
    glow: 'rgba(139, 34, 82, 0.3)',
  },
  pattern: {
    fill: 'rgba(15, 76, 110, 0.6)',
    stroke: 'rgba(15, 76, 110, 0.9)',
    glow: 'rgba(15, 76, 110, 0.3)',
  },
  contradiction: {
    fill: 'rgba(201, 168, 76, 0.6)',
    stroke: 'rgba(201, 168, 76, 0.9)',
    glow: 'rgba(201, 168, 76, 0.3)',
  },
  shadow: {
    fill: 'rgba(45, 27, 78, 0.6)',
    stroke: 'rgba(45, 27, 78, 0.9)',
    glow: 'rgba(45, 27, 78, 0.3)',
  },
}

export function getCategoryColor(category: string | null) {
  return CATEGORY_PALETTE[category || 'pattern'] || CATEGORY_PALETTE.pattern
}
