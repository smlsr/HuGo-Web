import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

interface NeuralCore3DProps {
  activeMode?: 'local' | 'companion' | 'mobile' | 'teams'
  className?: string
}

const MODE_PARAMS = {
  local: { wireColor: 0x00dfc4, accent: 0x00c85e, speed: 0.9, knotScale: 1.0 },
  companion: { wireColor: 0x00c85e, accent: 0x2366ee, speed: 1.25, knotScale: 1.06 },
  mobile: { wireColor: 0xf4f4ef, accent: 0x00dfc4, speed: 1.45, knotScale: 0.96 },
  teams: { wireColor: 0x2366ee, accent: 0x00c85e, speed: 1.65, knotScale: 1.1 },
}

/**
 * Architectural 3D WebGL Spatial Sculpture.
 * A precision-faceted obsidian & wireframe Torus-Knot topology with fine orbital telemetry arcs —
 * engineered to feel like industrial spatial hardware rather than a generic glowing orb.
 */
export function NeuralCore3D({ activeMode = 'companion', className = '' }: NeuralCore3DProps) {
  const hostRef = useRef<HTMLDivElement | null>(null)
  const modeRef = useRef(activeMode)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    modeRef.current = activeMode
  }, [activeMode])

  useEffect(() => {
    const el = hostRef.current
    if (!el) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      setFallback(true)
      return
    }

    const scene = new THREE.Scene()
    const w = el.clientWidth || 720
    const h = el.clientHeight || 560
    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 100)
    camera.position.set(0, 0.15, 7.6)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(w, h)
    renderer.setClearColor(0x000000, 0)
    el.innerHTML = ''
    el.appendChild(renderer.domElement)

    const rig = new THREE.Group()
    scene.add(rig)

    // Architectural studio lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.55))

    const keyLight = new THREE.DirectionalLight(0xf4f4ef, 2.2)
    keyLight.position.set(4, 6, 6)
    scene.add(keyLight)

    const rimEmerald = new THREE.PointLight(0x00c85e, 5.5, 22)
    rimEmerald.position.set(-4.5, -2.5, 3.5)
    scene.add(rimEmerald)

    const rimCobalt = new THREE.PointLight(0x2366ee, 4.5, 22)
    rimCobalt.position.set(4.5, 2.2, -2.5)
    scene.add(rimCobalt)

    // 1. Sculptural Obsidian Metallic Torus-Knot Core
    const knotGeo = new THREE.TorusKnotGeometry(1.42, 0.34, 180, 28, 2, 3)
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0x0e1017,
      metalness: 0.88,
      roughness: 0.22,
    })
    const knotMesh = new THREE.Mesh(knotGeo, knotMat)
    rig.add(knotMesh)

    // 2. Razor-Fine Precision Wireframe Overlay
    const wireGeo = new THREE.TorusKnotGeometry(1.435, 0.348, 72, 12, 2, 3)
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x00c85e,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    })
    const wireMesh = new THREE.Mesh(wireGeo, wireMat)
    rig.add(wireMesh)

    // 3. Precision Machined Calibration Rings (thin architectural arcs)
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.65, 0.008, 12, 160),
      new THREE.MeshBasicMaterial({ color: 0xf4f4ef, transparent: true, opacity: 0.22 }),
    )
    ring1.rotation.set(1.15, 0.3, 0)
    rig.add(ring1)

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.05, 0.007, 12, 160),
      new THREE.MeshBasicMaterial({ color: 0x00dfc4, transparent: true, opacity: 0.3 }),
    )
    ring2.rotation.set(-0.68, 0.72, 0.2)
    rig.add(ring2)

    // 4. Precision Orbiting Waypoint Cubes (representing host + companions + devices)
    interface Satellite {
      mesh: THREE.Mesh
      radius: number
      angle: number
      speed: number
      tilt: number
    }
    const satellites: Satellite[] = []
    const satColors = [0xf4f4ef, 0x00c85e, 0x00dfc4, 0x2366ee]
    for (let i = 0; i < 4; i++) {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.14, 0.14),
        new THREE.MeshStandardMaterial({
          color: satColors[i],
          emissive: satColors[i],
          emissiveIntensity: 0.45,
          metalness: 0.4,
          roughness: 0.25,
        }),
      )
      rig.add(mesh)
      satellites.push({
        mesh,
        radius: 2.65 + (i % 2) * 0.42,
        angle: (i / 4) * Math.PI * 2,
        speed: 0.34 + i * 0.08,
        tilt: (i % 2 === 0 ? 1 : -1) * 0.65,
      })
    }

    // 5. Sparse Architectural Coordinate Grid Particles
    const ptCount = 220
    const pts = new Float32Array(ptCount * 3)
    for (let i = 0; i < ptCount; i++) {
      const r = 2.4 + Math.random() * 3.4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pts[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      pts[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      pts[i * 3 + 2] = r * Math.cos(phi)
    }
    const ptGeo = new THREE.BufferGeometry()
    ptGeo.setAttribute('position', new THREE.BufferAttribute(pts, 3))
    const ptMat = new THREE.PointsMaterial({
      color: 0xf4f4ef,
      size: 0.028,
      transparent: true,
      opacity: 0.42,
    })
    const cloud = new THREE.Points(ptGeo, ptMat)
    rig.add(cloud)

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1
      pointer.ty = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onPointer, { passive: true })

    const ro = new ResizeObserver(() => {
      const nw = el.clientWidth || 720
      const nh = el.clientHeight || 560
      camera.aspect = nw / nh
      camera.updateProjectionMatrix()
      renderer.setSize(nw, nh)
    })
    ro.observe(el)

    const clock = new THREE.Clock()
    let rafId = 0
    const targetWire = new THREE.Color()
    const targetRim = new THREE.Color()
    let currentScale = 1

    const tick = () => {
      rafId = requestAnimationFrame(tick)
      const dt = Math.min(clock.getDelta(), 0.05)
      const t = clock.getElapsedTime()
      const cfg = MODE_PARAMS[modeRef.current]

      targetWire.setHex(cfg.wireColor)
      targetRim.setHex(cfg.accent)
      wireMat.color.lerp(targetWire, dt * 3)
      rimEmerald.color.lerp(targetRim, dt * 3)

      currentScale += (cfg.knotScale - currentScale) * dt * 3
      knotMesh.scale.setScalar(currentScale)
      wireMesh.scale.setScalar(currentScale)

      pointer.x += (pointer.tx - pointer.x) * 0.045
      pointer.y += (pointer.ty - pointer.y) * 0.045

      rig.rotation.y = pointer.x * 0.42 + t * 0.11 * cfg.speed
      rig.rotation.x = -pointer.y * 0.26 + Math.sin(t * 0.4) * 0.06

      knotMesh.rotation.z += dt * 0.14 * cfg.speed
      wireMesh.rotation.z = knotMesh.rotation.z
      ring1.rotation.z += dt * 0.18 * cfg.speed
      ring2.rotation.z -= dt * 0.22 * cfg.speed
      cloud.rotation.y -= dt * 0.04

      for (const s of satellites) {
        s.angle += dt * s.speed * cfg.speed
        s.mesh.position.set(
          Math.cos(s.angle) * s.radius,
          Math.sin(s.angle * 1.2) * Math.sin(s.tilt) * 1.45,
          Math.sin(s.angle) * s.radius,
        )
        s.mesh.rotation.x += dt * 1.4
        s.mesh.rotation.y += dt * 1.1
      }

      renderer.render(scene, camera)
    }

    tick()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointer)
      ro.disconnect()
      renderer.dispose()
      knotGeo.dispose()
      knotMat.dispose()
      wireGeo.dispose()
      wireMat.dispose()
      ptGeo.dispose()
      ptMat.dispose()
    }
  }, [])

  if (fallback) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <img src="/brand/hugo-mark.svg" alt="HuGo" className="h-40 w-40 opacity-80" />
      </div>
    )
  }

  return <div ref={hostRef} className={`relative h-full w-full ${className}`} />
}
