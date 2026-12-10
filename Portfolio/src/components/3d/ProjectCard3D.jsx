import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Html, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

export default function ProjectCard3D({ position, project, onClick }) {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);

  const color = project.color || '#7c3aed';

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = position[1] + Math.sin(t * 0.8 + position[0]) * 0.08;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      hovered ? 0.15 : 0,
      0.05
    );
    const scale = THREE.MathUtils.lerp(
      groupRef.current.scale.x,
      hovered ? 1.05 : 1,
      0.08
    );
    groupRef.current.scale.set(scale, scale, scale);
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      onClick={onClick}
    >
      {/* Card body */}
      <RoundedBox args={[2.4, 1.4, 0.08]} radius={0.12} smoothness={4}>
        <meshStandardMaterial
          color="#ffffff"
          transparent
          opacity={0.92}
          roughness={0.1}
          metalness={0}
        />
      </RoundedBox>

      {/* Accent stripe */}
      <RoundedBox args={[2.4, 0.08, 0.1]} radius={0.04} position={[0, 0.7, 0.01]}>
        <meshStandardMaterial color={color} />
      </RoundedBox>

      {/* Glow orb */}
      <mesh position={[0.85, 0.3, 0.1]}>
        <sphereGeometry args={[0.22, 32, 32]} />
        <MeshDistortMaterial
          color={color}
          distort={0.4}
          speed={3}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Project Info using native HTML/CSS DOM text */}
      <Html
        transform
        position={[-0.3, -0.02, 0.05]}
        style={{
          pointerEvents: 'none',
          userSelect: 'none',
          width: '200px',
          fontFamily: 'system-ui, -apple-system, sans-serif'
        }}
      >
        <div style={{ fontSize: '15px', fontWeight: 700, color: '#0b1c30', lineHeight: 1.25, marginBottom: '4px' }}>
          {project.title}
        </div>
        <div style={{ fontSize: '11px', color: '#4a4455', marginBottom: '8px' }}>
          {project.role}
        </div>
        {project.metrics?.[0] && (
          <div style={{ fontSize: '10px', fontWeight: 700, color: color }}>
            {project.metrics[0]}
          </div>
        )}
      </Html>
    </group>
  );
}
