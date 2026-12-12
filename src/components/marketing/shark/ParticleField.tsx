'use client'

import { useEffect, useRef } from 'react'
import { buildSharkPoints } from './buildSharkPoints'

type ParticleFieldProps = {
  onReady: () => void
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

export default function ParticleField({ onReady }: ParticleFieldProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const onReadyRef = useRef(onReady)
  onReadyRef.current = onReady

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    let disposed = false
    let stop = () => {}

    const start = async () => {
      const THREE = await import('three')
      if (disposed || !host.isConnected) return

      let renderer: import('three').WebGLRenderer
      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: false,
          powerPreference: 'high-performance',
          failIfMajorPerformanceCaveat: false,
        })
      } catch {
        return
      }

      const gl = renderer.getContext()
      if (!gl) {
        renderer.dispose()
        return
      }

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const mobile = window.matchMedia('(max-width: 767px)').matches
      const count = mobile ? 2100 : 5200
      const cloud = buildSharkPoints(count)
      const base = cloud.positions.slice()

      const geometry = new THREE.BufferGeometry()
      geometry.setAttribute('position', new THREE.BufferAttribute(cloud.positions, 3))
      geometry.setAttribute('color', new THREE.BufferAttribute(cloud.colors, 3))

      const sprite = document.createElement('canvas')
      sprite.width = 64
      sprite.height = 64
      const paintSprite = sprite.getContext('2d')
      if (paintSprite) {
        const glow = paintSprite.createRadialGradient(32, 32, 0, 32, 32, 32)
        glow.addColorStop(0, 'rgba(255,255,255,0.95)')
        glow.addColorStop(0.22, 'rgba(255,255,255,0.4)')
        glow.addColorStop(1, 'rgba(255,255,255,0)')
        paintSprite.fillStyle = glow
        paintSprite.fillRect(0, 0, 64, 64)
      }
      const map = new THREE.CanvasTexture(sprite)

      const material = new THREE.PointsMaterial({
        size: mobile ? 0.046 : 0.03,
        map,
        vertexColors: true,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      })

      const points = new THREE.Points(geometry, material)
      const group = new THREE.Group()
      group.add(points)
      group.position.x = mobile ? -0.06 : -0.04
      group.position.y = mobile ? 0.26 : -0.06

      const scene = new THREE.Scene()
      scene.add(group)

      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 30)
      camera.position.set(0, 0.02, mobile ? 4.75 : 4.35)

      renderer.setClearColor(0x000000, 0)
      renderer.domElement.style.width = '100%'
      renderer.domElement.style.height = '100%'
      renderer.domElement.style.display = 'block'
      host.appendChild(renderer.domElement)

      const pointer = { x: 0, y: 0 }
      let yaw = 0.18
      let pitch = 0
      let running = false
      let frame = 0
      const clock = new THREE.Clock()

      const resize = () => {
        const width = host.clientWidth
        const height = host.clientHeight
        if (width < 2 || height < 2) return
        const ratio = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5)
        renderer.setPixelRatio(ratio)
        renderer.setSize(width, height, false)
        camera.aspect = width / height
        camera.updateProjectionMatrix()
      }

      const paint = (time: number) => {
        const section = host.closest('section')
        const rect = (section ?? host).getBoundingClientRect()
        const progress = section ? clamp(-rect.top / (rect.height * 0.8), 0, 1) : 0
        const position = geometry.getAttribute('position') as import('three').BufferAttribute
        const array = position.array as Float32Array
        for (let i = 0; i < count; i += 1) {
          const bx = base[i * 3]
          const by = base[i * 3 + 1]
          const bz = base[i * 3 + 2]
          const length = Math.hypot(bx, by, bz) || 1
          const spread = progress * 0.85
          const wave = reduced ? 0 : Math.sin(bx * 2.6 + time * 0.85) * 0.03 * (1 - progress)
          array[i * 3] = bx + (bx / length) * spread * 0.28
          array[i * 3 + 1] = by + (by / length) * spread + wave
          array[i * 3 + 2] = bz + (bz / length) * spread * 0.45
        }
        position.needsUpdate = true

        const idleYaw = reduced ? 0.2 : Math.sin(time * 0.28) * 0.2
        const idlePitch = reduced ? 0 : Math.sin(time * 0.17) * 0.035
        const targetYaw = clamp(idleYaw + pointer.x * 0.34, -0.58, 0.58)
        const targetPitch = clamp(idlePitch + pointer.y * -0.14, -0.2, 0.2)
        yaw += (targetYaw - yaw) * (reduced ? 1 : 0.06)
        pitch += (targetPitch - pitch) * (reduced ? 1 : 0.06)
        group.rotation.y = yaw
        group.rotation.x = pitch
        group.rotation.z = reduced ? 0 : Math.sin(time * 0.36) * 0.025
        const bob = reduced ? 0 : Math.sin(time * 0.42) * 0.035
        group.position.y = (mobile ? 0.26 : -0.06) + bob
        renderer.render(scene, camera)
      }

      const tick = () => {
        if (!running) {
          frame = 0
          return
        }
        paint(clock.getElapsedTime())
        frame = window.requestAnimationFrame(tick)
      }

      const onPointer = (event: PointerEvent) => {
        const bounds = host.getBoundingClientRect()
        if (bounds.width < 2 || bounds.height < 2) return
        pointer.x = (event.clientX - bounds.left) / bounds.width - 0.5
        pointer.y = (event.clientY - bounds.top) / bounds.height - 0.5
      }

      let visible = true
      const syncRunning = () => {
        running = !reduced && !document.hidden && visible
        if (!running && frame) {
          window.cancelAnimationFrame(frame)
          frame = 0
          return
        }
        if (running && !frame) frame = window.requestAnimationFrame(tick)
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          visible = Boolean(entry?.isIntersecting)
          syncRunning()
        },
        { rootMargin: '80px 0px' }
      )
      observer.observe(host)

      resize()
      paint(0)
      if (disposed) {
        geometry.dispose()
        material.dispose()
        map.dispose()
        renderer.dispose()
        renderer.domElement.remove()
        observer.disconnect()
        return
      }
      onReadyRef.current()
      if (!reduced) window.addEventListener('pointermove', onPointer, { passive: true })

      const onResize = () => resize()
      window.addEventListener('resize', onResize)
      document.addEventListener('visibilitychange', syncRunning)
      syncRunning()

      stop = () => {
        running = false
        if (frame) window.cancelAnimationFrame(frame)
        frame = 0
        observer.disconnect()
        window.removeEventListener('pointermove', onPointer)
        window.removeEventListener('resize', onResize)
        document.removeEventListener('visibilitychange', syncRunning)
        geometry.dispose()
        material.dispose()
        map.dispose()
        renderer.dispose()
        if (renderer.domElement.parentElement) renderer.domElement.remove()
      }
    }

    start()

    return () => {
      disposed = true
      stop()
    }
  }, [])

  return <div ref={hostRef} className="absolute inset-0" />
}
