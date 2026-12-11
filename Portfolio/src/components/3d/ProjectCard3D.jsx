import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function wrapCanvasLines(ctx, text, maxWidth, maxLines) {
  if (!text) return [];
  const words = String(text).trim().split(/\s+/);
  const lines = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) {
        lines.push(current);
        current = word;
      } else {
        lines.push(word);
        current = '';
      }
      if (lines.length === maxLines) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  if (lines.length === maxLines && words.join(' ').length > lines.join(' ').length) {
    let last = lines[maxLines - 1];
    while (last.length > 3 && ctx.measureText(`${last}…`).width > maxWidth) {
      last = last.slice(0, -1);
    }
    lines[maxLines - 1] = `${last}…`;
  }
  return lines;
}

function createProjectCardTexture(project, accentColor) {
  const width = 640;
  const height = 340;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, width, height);

  const paddingX = 36;
  // Leave room on the top-right for the 3D floating accent orb
  const titleMaxWidth = 395;

  // Role eyebrow
  if (project.role) {
    ctx.font = '700 21px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = accentColor;
    ctx.textBaseline = 'top';
    ctx.fillText(String(project.role).toUpperCase().slice(0, 28), paddingX, 28);
  }

  // Project Title directly on the 3D card face
  ctx.font = '700 36px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = '#0b1c30';
  ctx.textBaseline = 'top';
  const titleLines = wrapCanvasLines(ctx, project.title || 'Untitled Project', titleMaxWidth, 3);
  let y = project.role ? 66 : 36;
  for (const line of titleLines) {
    ctx.fillText(line, paddingX, y);
    y += 44;
  }

  // Primary tech / metric badge near the bottom
  const topTech = project.metrics?.[0] || project.tech?.[0];
  if (topTech) {
    const label = String(topTech).slice(0, 24);
    ctx.font = '700 20px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    const textWidth = ctx.measureText(label).width;
    const pillW = textWidth + 32;
    const pillH = 38;
    const pillY = height - pillH - 26;

    ctx.fillStyle = 'rgba(124, 58, 237, 0.09)';
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(paddingX, pillY, pillW, pillH, 19);
    } else {
      ctx.rect(paddingX, pillY, pillW, pillH);
    }
    ctx.fill();

    ctx.fillStyle = accentColor;
    ctx.textBaseline = 'middle';
    ctx.fillText(label, paddingX + 16, pillY + pillH / 2 + 1);
  }

  // Subtle "Click to view" hint bottom-right
  ctx.font = '600 18px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'right';
  ctx.fillText('View details →', width - paddingX, height - 45);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

export default function ProjectCard3D({ position, project, onClick }) {
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  const color = project.color || '#7c3aed';
  const active = hovered || pressed;

  const cardTexture = useMemo(
    () => createProjectCardTexture(project, color),
    [project.title, project.role, project.metrics, project.tech, color]
  );

  useEffect(() => {
    return () => cardTexture.dispose();
  }, [cardTexture]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = position[1] + Math.sin(t * 0.8 + position[0]) * 0.08;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      active ? 0.16 : 0,
      0.08
    );
    const scale = THREE.MathUtils.lerp(
      groupRef.current.scale.x,
      pressed ? 0.96 : hovered ? 1.05 : 1,
      0.12
    );
    groupRef.current.scale.set(scale, scale, scale);
  });

  return (
    <group
      ref={groupRef}
      position={position}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => { setHovered(false); setPressed(false); }}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onClick={onClick}
    >
      {/* Card body (opaque so opposite-face orb never shows behind text) */}
      <RoundedBox args={[2.4, 1.4, 0.08]} radius={0.12} smoothness={4}>
        <meshStandardMaterial
          color="#ffffff"
          roughness={0.15}
          metalness={0}
        />
      </RoundedBox>

      {/* Accent stripe */}
      <RoundedBox args={[2.4, 0.08, 0.1]} radius={0.04} position={[0, 0.68, 0]}>
        <meshStandardMaterial color={color} />
      </RoundedBox>

      {/* Project Title & Info mapped onto front face of the 3D card */}
      <mesh position={[0, -0.04, 0.044]}>
        <planeGeometry args={[2.26, 1.2]} />
        <meshBasicMaterial map={cardTexture} transparent toneMapped={false} />
      </mesh>

      {/* Project Title & Info mapped onto back face of the 3D card for orbit */}
      <mesh position={[0, -0.04, -0.044]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[2.26, 1.2]} />
        <meshBasicMaterial map={cardTexture} transparent toneMapped={false} />
      </mesh>

      {/* Front glow orb (viewer's right from front) */}
      <mesh position={[0.85, 0.3, 0.2]}>
        <sphereGeometry args={[0.18, 32, 32]} />
        <MeshDistortMaterial
          color={color}
          distort={0.4}
          speed={3}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Back glow orb (viewer's right when rotated 180 deg) */}
      <mesh position={[-0.85, 0.3, -0.2]}>
        <sphereGeometry args={[0.18, 32, 32]} />
        <MeshDistortMaterial
          color={color}
          distort={0.4}
          speed={3}
          transparent
          opacity={0.8}
        />
      </mesh>
    </group>
  );
}
