import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/useAuthStore'
import { GlowText } from '@/components/ui/GlowText'
import { ROUTES } from '@/config/routes'

export function OnboardingComplete() {
  const navigate = useNavigate()
  const { updateProfile } = useAuthStore()
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    let frame = 0
    const maxFrames = 120

    function drawFractal(cx: number, cy: number, size: number, depth: number, angle: number) {
      if (!ctx || depth <= 0 || size < 2) return

      const progress = Math.min(frame / maxFrames, 1)
      const visibleDepth = Math.floor(progress * 6)
      if (6 - depth > visibleDepth) return

      const alpha = progress * 0.6 * (depth / 6)
      ctx.strokeStyle = `rgba(201, 168, 76, ${alpha})`
      ctx.lineWidth = depth * 0.5

      const branches = 3
      for (let i = 0; i < branches; i++) {
        const branchAngle = angle + (i * Math.PI * 2) / branches + frame * 0.005
        const nx = cx + Math.cos(branchAngle) * size
        const ny = cy + Math.sin(branchAngle) * size

        ctx.beginPath()
        ctx.moveTo(cx, cy)
        ctx.lineTo(nx, ny)
        ctx.stroke()

        drawFractal(nx, ny, size * 0.6, depth - 1, branchAngle)
      }
    }

    function animate() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      frame++
      drawFractal(canvas.width / 2, canvas.height / 2, 80, 6, -Math.PI / 2)
      if (frame < maxFrames + 60) {
        requestAnimationFrame(animate)
      }
    }

    animate()
  }, [])

  useEffect(() => {
    const timer = setTimeout(async () => {
      try {
        await updateProfile({ onboardingCompleted: true })
      } catch {
        // Profile update failed but continue anyway
      }
      navigate(ROUTES.MIRROR, { replace: true })
    }, 4000)

    return () => clearTimeout(timer)
  }, [navigate, updateProfile])

  return (
    <div className="min-h-screen bg-deep-blue relative flex items-center justify-center">
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="relative z-10 text-center"
      >
        <GlowText as="h1" pulse className="text-4xl font-display">
          Let's begin.
        </GlowText>
      </motion.div>
    </div>
  )
}
