import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Grid, Html } from '@react-three/drei'
import * as THREE from 'three'
import { useAppStore } from '@/store/useAppStore'
import type { AccessibilityIssue } from '@/types'

function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
      <planeGeometry args={[20, 16]} />
      <meshStandardMaterial color="#F7F8FA" />
    </mesh>
  )
}

function Walls() {
  const wallMaterial = <meshStandardMaterial color="#E8EAF0" transparent opacity={0.6} />
  return (
    <group>
      {/* Outer walls */}
      <mesh position={[0, 1, -8]}><boxGeometry args={[20, 2, 0.15]} />{wallMaterial}</mesh>
      <mesh position={[0, 1, 8]}><boxGeometry args={[20, 2, 0.15]} />{wallMaterial}</mesh>
      <mesh position={[-10, 1, 0]}><boxGeometry args={[0.15, 2, 16]} />{wallMaterial}</mesh>
      <mesh position={[10, 1, 0]}><boxGeometry args={[0.15, 2, 16]} />{wallMaterial}</mesh>
      {/* Interior walls */}
      <mesh position={[2, 1, 2]}><boxGeometry args={[0.15, 2, 4]} />{wallMaterial}</mesh>
      <mesh position={[-3, 1, -2]}><boxGeometry args={[5, 2, 0.15]} />{wallMaterial}</mesh>
    </group>
  )
}

function Furniture() {
  const mat = <meshStandardMaterial color="#DDE1E9" />
  return (
    <group>
      {/* Ticket kiosk */}
      <mesh position={[2.1, 0.6, 0.5]}><boxGeometry args={[0.6, 1.2, 0.4]} /><meshStandardMaterial color="#C5CAD5" /></mesh>
      {/* Concession counter */}
      <mesh position={[-4, 0.5, 3]}><boxGeometry args={[4, 1, 0.8]} />{mat}</mesh>
      {/* Queue barriers */}
      <mesh position={[-2, 0.4, 4]}><boxGeometry args={[0.05, 0.8, 3]} />{mat}</mesh>
      <mesh position={[0, 0.4, 4]}><boxGeometry args={[0.05, 0.8, 3]} />{mat}</mesh>
      {/* Theater seats area (simplified) */}
      <mesh position={[-6, 0.3, -3]} receiveShadow><boxGeometry args={[5, 0.6, 4]} /><meshStandardMaterial color="#D1D5E0" /></mesh>
    </group>
  )
}

function HeatmapOverlay({ issues }: { issues: AccessibilityIssue[] }) {
  return (
    <group>
      {issues.map(issue => {
        const color = issue.severity === 'high' ? '#EF4444' : issue.severity === 'medium' ? '#F59E0B' : '#10B981'
        const opacity = issue.severity === 'high' ? 0.45 : issue.severity === 'medium' ? 0.3 : 0.2
        const radius = issue.severity === 'high' ? 1.4 : issue.severity === 'medium' ? 1.0 : 0.7
        return (
          <mesh
            key={issue.id}
            position={[issue.coordinates.x, 0.02, issue.coordinates.y ?? 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <circleGeometry args={[radius, 32]} />
            <meshStandardMaterial color={color} transparent opacity={opacity} depthWrite={false} />
          </mesh>
        )
      })}
    </group>
  )
}

function IssueMarker({ issue, onClick }: { issue: AccessibilityIssue; onClick: () => void }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const { selectedIssueId, highlightedIssueIds } = useAppStore()
  const isSelected = selectedIssueId === issue.id
  const isHighlighted = highlightedIssueIds.includes(issue.id)

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.position.y = 0.8 + Math.sin(clock.elapsedTime * 2 + issue.coordinates.x) * 0.08
    }
  })

  const color = issue.severity === 'high' ? '#EF4444' : issue.severity === 'medium' ? '#F59E0B' : '#10B981'

  return (
    <group position={[issue.coordinates.x, 0, issue.coordinates.y ?? 0]}>
      <mesh
        ref={meshRef}
        onClick={onClick}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        scale={hovered || isSelected || isHighlighted ? 1.3 : 1}
      >
        <coneGeometry args={[0.15, 0.35, 3]} />
        <meshStandardMaterial color={color} emissive={isSelected || isHighlighted ? color : '#000'} emissiveIntensity={isSelected ? 0.5 : 0.1} />
      </mesh>

      {/* Vertical pole */}
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.6, 8]} />
        <meshStandardMaterial color={color} transparent opacity={0.6} />
      </mesh>

      {/* Failure rate label */}
      {issue.failureRate && (isSelected || isHighlighted || hovered) && (
        <Html position={[0.3, 1.2, 0]} style={{ pointerEvents: 'none' }}>
          <div className="bg-white rounded-lg shadow-float px-2.5 py-1.5 text-xs whitespace-nowrap border border-gray-100">
            <div className="font-semibold text-gray-900">{issue.failureRate}% Failure Rate</div>
            <div className="text-gray-400 text-[11px] mt-0.5">{issue.title}</div>
          </div>
        </Html>
      )}
    </group>
  )
}

function RouteLines() {
  const { project, layerVisibility } = useAppStore()
  if (!layerVisibility.routes) return null

  return (
    <group>
      {project.routes.map(route => {
        const color = route.status === 'completed' ? '#2563EB' : route.status === 'failed' ? '#EF4444' : '#F59E0B'
        const points = route.path.map(p => new THREE.Vector3(p.x * 2 - 5, 0.05, p.y * 2 - 2))
        const geometry = new THREE.BufferGeometry().setFromPoints(points)
        const lineMat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.7 })
        const lineObj = new THREE.Line(geometry, lineMat)
        return <primitive key={route.id} object={lineObj} />
      })}
    </group>
  )
}

export function SpaceScene() {
  const { project, layerVisibility, selectIssue, activeTab } = useAppStore()

  return (
    <Canvas
      shadows
      camera={{ position: [8, 8, 8], fov: 50 }}
      style={{ background: '#F7F8FA' }}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 10, 5]} intensity={1} castShadow />
      <directionalLight position={[-5, 5, -5]} intensity={0.3} />

      <Floor />
      <Walls />
      <Furniture />

      {layerVisibility.heatmap && activeTab === 'heatmap' && (
        <HeatmapOverlay issues={project.issues} />
      )}

      {layerVisibility.markers && (
        project.issues.map(issue => (
          <IssueMarker
            key={issue.id}
            issue={issue}
            onClick={() => selectIssue(issue.id)}
          />
        ))
      )}

      <RouteLines />

      <Grid
        args={[20, 20]}
        cellSize={1}
        cellThickness={0.3}
        cellColor="#E5E7EB"
        sectionSize={4}
        sectionThickness={0.5}
        sectionColor="#D1D5DB"
        fadeDistance={25}
        fadeStrength={1}
        position={[0, 0, 0]}
      />

      <OrbitControls
        makeDefault
        maxPolarAngle={Math.PI / 2.2}
        minDistance={3}
        maxDistance={20}
        enablePan
        panSpeed={0.8}
      />
    </Canvas>
  )
}
