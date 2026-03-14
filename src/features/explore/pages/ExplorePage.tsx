import { useEffect, useRef, useCallback, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInsightStore } from '@/stores/useInsightStore'
import { useAuthStore } from '@/stores/useAuthStore'
import { renderFractalBackground } from '@/lib/fractal/renderer'
import { computeLayout } from '@/lib/fractal/layout'
import { getCategoryColor } from '@/lib/fractal/colors'
import { GlowText } from '@/components/ui/GlowText'
import { Card } from '@/components/ui/Card'
import type { InsightNode } from '@/types/insight'

// Demo data for when there are no real insights yet
const DEMO_INSIGHTS: InsightNode[] = [
  {
    id: 'demo-1',
    userId: '',
    parentId: null,
    content: 'I value independence',
    category: 'value',
    depth: 0,
    confidence: 0.8,
    sourceSessionId: null,
    sourceMessageId: null,
    explored: false,
    createdAt: '',
    updatedAt: '',
    childrenCount: 3,
  },
  {
    id: 'demo-2',
    userId: '',
    parentId: 'demo-1',
    content: 'Fear of dependence',
    category: 'fear',
    depth: 1,
    confidence: 0.6,
    sourceSessionId: null,
    sourceMessageId: null,
    explored: false,
    createdAt: '',
    updatedAt: '',
    childrenCount: 0,
  },
  {
    id: 'demo-3',
    userId: '',
    parentId: 'demo-1',
    content: 'Pride in self-sufficiency',
    category: 'pattern',
    depth: 1,
    confidence: 0.7,
    sourceSessionId: null,
    sourceMessageId: null,
    explored: false,
    createdAt: '',
    updatedAt: '',
    childrenCount: 0,
  },
  {
    id: 'demo-4',
    userId: '',
    parentId: 'demo-1',
    content: 'Loneliness you won\'t admit',
    category: 'shadow',
    depth: 1,
    confidence: 0.5,
    sourceSessionId: null,
    sourceMessageId: null,
    explored: false,
    createdAt: '',
    updatedAt: '',
    childrenCount: 0,
  },
  {
    id: 'demo-5',
    userId: '',
    parentId: null,
    content: 'I\'m always honest',
    category: 'value',
    depth: 0,
    confidence: 0.9,
    sourceSessionId: null,
    sourceMessageId: null,
    explored: false,
    createdAt: '',
    updatedAt: '',
    childrenCount: 1,
  },
  {
    id: 'demo-6',
    userId: '',
    parentId: 'demo-5',
    content: 'Selective honesty as control',
    category: 'contradiction',
    depth: 1,
    confidence: 0.4,
    sourceSessionId: null,
    sourceMessageId: null,
    explored: false,
    createdAt: '',
    updatedAt: '',
    childrenCount: 0,
  },
]

export function ExplorePage() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const animFrameRef = useRef<number>(0)
  const { focusedNodeId, setFocusedNode, setHoveredNode } = useInsightStore()
  const { profile } = useAuthStore()
  const [selectedNode, setSelectedNode] = useState<InsightNode | null>(null)
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 })

  // TODO: Replace with real insights from Supabase
  const insights = DEMO_INSIGHTS

  // Canvas animation
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let startTime = performance.now()

    function animate() {
      if (!ctx || !canvas) return
      const time = performance.now() - startTime

      canvas.width = dimensions.width
      canvas.height = dimensions.height

      renderFractalBackground(ctx, {
        width: dimensions.width,
        height: dimensions.height,
        depthLevel: profile?.depthLevel ?? 1,
        nodeCount: insights.length,
        time,
      })

      animFrameRef.current = requestAnimationFrame(animate)
    }

    animate()
    return () => cancelAnimationFrame(animFrameRef.current)
  }, [dimensions, profile?.depthLevel, insights.length])

  // Resize observer
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (entry) {
        setDimensions({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        })
      }
    })

    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  const layout = computeLayout(insights, dimensions.width, dimensions.height, focusedNodeId)

  const handleNodeClick = useCallback(
    (node: InsightNode) => {
      if (node.childrenCount > 0) {
        setFocusedNode(focusedNodeId === node.id ? null : node.id)
      }
      setSelectedNode(node)
    },
    [focusedNodeId, setFocusedNode]
  )

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 py-4 border-b border-border flex items-center justify-between">
        <div>
          <GlowText as="h1" className="text-xl font-display">
            Explore
          </GlowText>
          <p className="text-xs text-muted mt-0.5">
            {insights.length} patterns discovered
          </p>
        </div>
        {focusedNodeId && (
          <button
            onClick={() => setFocusedNode(null)}
            className="text-xs text-gold hover:text-gold-light transition-colors"
          >
            Zoom Out
          </button>
        )}
      </div>

      {/* Visualization */}
      <div ref={containerRef} className="flex-1 relative overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0" />

        {/* SVG overlay for interactive nodes */}
        <svg
          className="absolute inset-0"
          width={dimensions.width}
          height={dimensions.height}
          viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
        >
          {/* Connections */}
          {layout
            .filter((n) => n.parentId)
            .map((node) => {
              const parent = layout.find((p) => p.id === node.parentId)
              if (!parent) return null
              return (
                <line
                  key={`line-${node.id}`}
                  x1={parent.x}
                  y1={parent.y}
                  x2={node.x}
                  y2={node.y}
                  stroke="rgba(201, 168, 76, 0.15)"
                  strokeWidth={1}
                />
              )
            })}

          {/* Nodes */}
          {layout.map((layoutNode) => {
            const insightNode = insights.find((n) => n.id === layoutNode.id)
            if (!insightNode) return null
            const colors = getCategoryColor(insightNode.category)

            return (
              <g
                key={layoutNode.id}
                className="cursor-pointer"
                onClick={() => handleNodeClick(insightNode)}
                onMouseEnter={() => setHoveredNode(layoutNode.id)}
                onMouseLeave={() => setHoveredNode(null)}
              >
                {/* Glow */}
                <circle
                  cx={layoutNode.x}
                  cy={layoutNode.y}
                  r={layoutNode.radius + 4}
                  fill={colors.glow}
                  className="transition-all duration-300"
                />
                {/* Main circle */}
                <circle
                  cx={layoutNode.x}
                  cy={layoutNode.y}
                  r={layoutNode.radius}
                  fill={colors.fill}
                  stroke={colors.stroke}
                  strokeWidth={1.5}
                  className="transition-all duration-300 hover:opacity-90"
                />
                {/* Label */}
                <text
                  x={layoutNode.x}
                  y={layoutNode.y + layoutNode.radius + 16}
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.7)"
                  fontSize={11}
                  fontFamily="Inter, sans-serif"
                >
                  {insightNode.content.length > 25
                    ? insightNode.content.slice(0, 22) + '...'
                    : insightNode.content}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {/* Detail panel */}
      <AnimatePresence>
        {selectedNode && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
            className="absolute bottom-0 left-0 right-0 z-10"
          >
            <Card variant="glow" className="mx-4 mb-4 relative">
              <button
                onClick={() => setSelectedNode(null)}
                className="absolute top-3 right-3 text-muted hover:text-white"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="pr-8">
                <span className="text-xs uppercase tracking-wider text-muted mb-1 block">
                  {selectedNode.category || 'insight'}
                </span>
                <h3 className="text-white font-medium mb-2">
                  {selectedNode.content}
                </h3>
                <div className="flex items-center gap-4 text-xs text-muted">
                  <span>Confidence: {Math.round(selectedNode.confidence * 100)}%</span>
                  <span>Depth: {selectedNode.depth}</span>
                  {selectedNode.childrenCount > 0 && (
                    <span className="text-gold">
                      {selectedNode.childrenCount} sub-patterns
                    </span>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
