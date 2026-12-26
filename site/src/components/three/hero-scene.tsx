'use client'

import { Component, useEffect, useState, type ReactNode } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Grid, Lightformer, OrbitControls, RoundedBox } from '@react-three/drei'

type Vec3 = [number, number, number]

function Glossy({ color, flat = false }: { color: string; flat?: boolean }) {
  return (
    <meshPhysicalMaterial
      color={color}
      roughness={flat ? 0.55 : 0.18}
      metalness={0}
      clearcoat={flat ? 0 : 1}
      clearcoatRoughness={0.12}
      flatShading={flat}
    />
  )
}

function Shape({ position, rotation = [0, 0, 0], speed, children }: { position: Vec3; rotation?: Vec3; speed: number; children: ReactNode }) {
  return (
    <Float speed={speed} rotationIntensity={0.6} floatIntensity={0.9} floatingRange={[-0.15, 0.15]}>
      <group position={position} rotation={rotation}>
        {children}
      </group>
    </Float>
  )
}

function Fit({ children }: { children: ReactNode }) {
  const aspect = useThree((state) => state.size.width / state.size.height)
  const k = Math.min(1, Math.max(0.42, aspect / 1.6))
  return <group scale={k}>{children}</group>
}

function Scene({ motion }: { motion: boolean }) {
  const s = motion ? 1 : 0
  return (
    <>
      <color attach="background" args={['#0a0a0a']} />
      <fog attach="fog" args={['#0a0a0a', 12, 26]} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 8, 6]} intensity={1.4} />

      <Fit>
      <Shape position={[-4.7, 1.5, -1]} rotation={[0.4, 0.5, -0.5]} speed={1.4 * s}>
        <RoundedBox args={[2, 1.3, 1.1]} radius={0.42} smoothness={6}>
          <Glossy color="#e447b5" />
        </RoundedBox>
      </Shape>

      <Shape position={[-5.4, -0.9, 0.6]} rotation={[0.2, -0.4, 0.3]} speed={2 * s}>
        <RoundedBox args={[0.85, 0.7, 0.7]} radius={0.22} smoothness={5}>
          <Glossy color="#f5b414" />
        </RoundedBox>
      </Shape>

      <Shape position={[4.9, 1.6, -1.4]} rotation={[1.1, 0.3, 0]} speed={1.2 * s}>
        <mesh>
          <torusGeometry args={[0.85, 0.36, 48, 96]} />
          <Glossy color="#3b5bff" />
        </mesh>
      </Shape>

      <Shape position={[4.3, -1.5, 0.8]} rotation={[0.3, 0, -0.6]} speed={1.6 * s}>
        <mesh>
          <coneGeometry args={[0.9, 1.5, 64]} />
          <Glossy color="#12c26b" />
        </mesh>
      </Shape>

      <Shape position={[-3.2, -2.1, 1.4]} speed={1.8 * s}>
        <mesh>
          <sphereGeometry args={[0.62, 64, 64]} />
          <Glossy color="#ff5a1f" />
        </mesh>
      </Shape>

      <Shape position={[6.2, 0.1, -3]} rotation={[0.5, 0.2, 1.2]} speed={1.3 * s}>
        <mesh>
          <capsuleGeometry args={[0.38, 0.9, 16, 32]} />
          <Glossy color="#f5b414" />
        </mesh>
      </Shape>

      <Shape position={[3.6, 3, -3.2]} rotation={[0.3, 0.6, 0]} speed={1.1 * s}>
        <mesh>
          <icosahedronGeometry args={[0.6, 0]} />
          <Glossy color="#d9d9d9" flat />
        </mesh>
      </Shape>

      <Shape position={[-3.4, 3.1, -4]} rotation={[0.6, 0.6, 0]} speed={1.5 * s}>
        <RoundedBox args={[0.8, 0.8, 0.8]} radius={0.16} smoothness={4}>
          <Glossy color="#3b5bff" />
        </RoundedBox>
      </Shape>
      </Fit>

      <ContactShadows position={[0, -2.99, 0]} opacity={0.5} scale={20} blur={2.6} far={6} />
      <Grid
        position={[0, -3, 0]}
        args={[40, 40]}
        cellSize={0.75}
        cellThickness={0.6}
        cellColor="#262626"
        sectionSize={3}
        sectionThickness={1.1}
        sectionColor="#3a3a3a"
        fadeDistance={28}
        fadeStrength={1.6}
        infiniteGrid
      />

      <Environment resolution={256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer form="circle" intensity={4} rotation-x={Math.PI / 2} position={[0, 5, -9]} scale={2} />
          <Lightformer form="circle" intensity={2} rotation-y={Math.PI / 2} position={[-5, 1, -1]} scale={2} />
          <Lightformer form="ring" intensity={1.5} color="#ff5a1f" rotation-y={Math.PI / 2} position={[-5, -1, -1]} scale={3} />
          <Lightformer form="rect" intensity={3} rotation-y={-Math.PI / 2} position={[10, 1, 0]} scale={[20, 2, 1]} />
        </group>
      </Environment>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate={motion}
        autoRotateSpeed={0.35}
        minPolarAngle={Math.PI / 2.6}
        maxPolarAngle={Math.PI / 1.9}
        rotateSpeed={0.5}
        enableDamping
      />
    </>
  )
}

class WebGLBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default function HeroScene() {
  const [motion, setMotion] = useState(true)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setMotion(!mq.matches)
    const onChange = () => setMotion(!mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <WebGLBoundary>
      <Canvas camera={{ position: [0, 0.9, 12], fov: 40 }} dpr={[1, 1.75]} gl={{ antialias: true, powerPreference: 'high-performance' }}>
        <Scene motion={motion} />
      </Canvas>
    </WebGLBoundary>
  )
}
