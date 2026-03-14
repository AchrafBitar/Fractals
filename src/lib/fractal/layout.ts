import type { InsightNode } from '@/types/insight'

interface LayoutNode {
  id: string
  x: number
  y: number
  radius: number
  parentId: string | null
}

export function computeLayout(
  nodes: InsightNode[],
  width: number,
  height: number,
  focusedId: string | null
): LayoutNode[] {
  if (nodes.length === 0) return []

  const centerX = width / 2
  const centerY = height / 2

  // Build parent-child map
  const childrenMap = new Map<string | null, InsightNode[]>()
  for (const node of nodes) {
    const parentKey = node.parentId
    if (!childrenMap.has(parentKey)) {
      childrenMap.set(parentKey, [])
    }
    childrenMap.get(parentKey)!.push(node)
  }

  const result: LayoutNode[] = []
  const rootNodes = childrenMap.get(null) || []

  // If focused, only layout the focused subtree
  const startNodes = focusedId
    ? nodes.filter((n) => n.id === focusedId)
    : rootNodes

  function layoutSubtree(
    parentNodes: InsightNode[],
    cx: number,
    cy: number,
    radius: number,
    startAngle: number,
    endAngle: number,
    depth: number
  ) {
    if (parentNodes.length === 0) return

    const angleStep = (endAngle - startAngle) / parentNodes.length

    parentNodes.forEach((node, i) => {
      const angle = startAngle + angleStep * (i + 0.5)
      const dist = depth === 0 ? 0 : radius
      const x = cx + Math.cos(angle) * dist
      const y = cy + Math.sin(angle) * dist
      const nodeRadius = Math.max(8, 20 - depth * 3) + (node.childrenCount || 0) * 1.5

      result.push({
        id: node.id,
        x,
        y,
        radius: nodeRadius,
        parentId: node.parentId,
      })

      const children = childrenMap.get(node.id) || []
      if (children.length > 0) {
        layoutSubtree(
          children,
          x,
          y,
          radius * 0.6,
          angle - Math.PI * 0.4,
          angle + Math.PI * 0.4,
          depth + 1
        )
      }
    })
  }

  layoutSubtree(
    startNodes,
    centerX,
    centerY,
    Math.min(width, height) * 0.3,
    0,
    Math.PI * 2,
    0
  )

  return result
}
