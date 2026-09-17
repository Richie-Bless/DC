import { useRef, useMemo, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Environment, RoundedBox, ContactShadows, useTexture } from '@react-three/drei';
import * as THREE from 'three';

/* ─── Premium Aluminum Finish: Dark Architectural Bronze (Reference Photo Match) ─── */

const DARK_ARCHITECTURAL_BRONZE = {
  id: 'bronze',
  name: 'Dark Architectural Bronze',
  color: '#33312e',
  metalness: 0.56,
  roughness: 0.45,
  accent: '#e5c46b',
  specular: '#8a857e',
};

/* ─── Scenic Panoramic Vista (Visible through & outside the glass wall) ─── */

function PanoramicBackdrop() {
  const texture = useTexture('/images/outdoor_villa_view.jpg');
  texture.colorSpace = THREE.SRGBColorSpace;

  return (
    <group position={[0, 0, -1.5]}>
      {/* Expansive outdoor villa vista plane */}
      <mesh position={[0, 0.1, 0]}>
        <planeGeometry args={[14, 7.8]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>
      {/* Soft warm horizon glow */}
      <pointLight position={[0, 0.5, 0.6]} intensity={0.8} color="#ffaa55" distance={7} />
    </group>
  );
}

/* ─── Reusable Primitives ─── */

function FrameProfile({ position, scale, rotation, material }) {
  return (
    <RoundedBox
      position={position}
      scale={scale}
      rotation={rotation}
      args={[1, 1, 1]}
      radius={0.012}
      smoothness={4}
      material={material}
    />
  );
}

function RubberSeal({ position, scale, material }) {
  return (
    <mesh position={position} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

function GlassPane({ position, scale, glassMaterial }) {
  return (
    <mesh position={position} scale={scale}>
      <boxGeometry args={[1, 1, 0.03]} />
      <primitive object={glassMaterial} attach="material" />
    </mesh>
  );
}

/* ─── Structural Spider Fittings (Point-Fixed Architectural Glazing) ─── */

function SpiderFitting({ position, material }) {
  return (
    <group position={position}>
      {/* Center hub */}
      <mesh position={[0, 0, 0.03]}>
        <cylinderGeometry args={[0.03, 0.03, 0.02, 16]} />
        <primitive object={material} attach="material" />
      </mesh>
      {/* 4 radial bracket arms */}
      {[-45, 45, 135, 225].map((angle, i) => {
        const rad = (angle * Math.PI) / 180;
        const x = Math.cos(rad) * 0.07;
        const y = Math.sin(rad) * 0.07;
        return (
          <group key={i} position={[x, y, 0.025]}>
            <mesh rotation={[0, 0, rad]}>
              <boxGeometry args={[0.08, 0.016, 0.012]} />
              <primitive object={material} attach="material" />
            </mesh>
            <mesh position={[x * 0.5, y * 0.5, 0.01]}>
              <cylinderGeometry args={[0.015, 0.015, 0.016, 12]} />
              <primitive object={material} attach="material" />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/* ─── Structural Glass Wall System (Matching DC Aluminum Glazing Theme) ─── */

function StructuralGlassWall({
  mullionMaterial,
  structuralGlassMaterial,
  accentMaterial,
  floorCeilingMaterial,
}) {
  return (
    <group position={[0, 0, 0]}>
      {/* ─── Floor & Ceiling Architectural Structural Beams ─── */}
      {/* Ceiling Soffit Beam */}
      <FrameProfile
        position={[0, 2.35, 0]}
        scale={[12, 0.22, 0.38]}
        material={floorCeilingMaterial}
      />
      {/* Warm LED Strip recessed into ceiling beam */}
      <mesh position={[0, 2.23, 0.05]}>
        <boxGeometry args={[11.8, 0.02, 0.04]} />
        <meshBasicMaterial color="#ffe8aa" />
      </mesh>
      <pointLight position={[0, 2.15, 0.2]} intensity={1.2} color="#ffe299" distance={5} />

      {/* Floor Base Spandrel Beam */}
      <FrameProfile
        position={[0, -2.35, 0]}
        scale={[12, 0.22, 0.38]}
        material={floorCeilingMaterial}
      />
      {/* Floor Gold Trim Runner */}
      <mesh position={[0, -2.23, 0.05]}>
        <boxGeometry args={[11.8, 0.02, 0.04]} />
        <primitive object={accentMaterial} attach="material" />
      </mesh>

      {/* ─── Outer Structural Glass Curtain Wall Panels ─── */}
      {/* Upper Clerestory Glass Transom (Above window header) */}
      <GlassPane
        position={[0, 1.66, -0.02]}
        scale={[8.8, 1.05, 1]}
        glassMaterial={structuralGlassMaterial}
      />
      {/* Upper Transom Mullions */}
      <FrameProfile position={[-2.95, 1.66, 0]} scale={[0.06, 1.05, 0.12]} material={mullionMaterial} />
      <FrameProfile position={[2.95, 1.66, 0]} scale={[0.06, 1.05, 0.12]} material={mullionMaterial} />
      <FrameProfile position={[0, 1.66, 0]} scale={[0.06, 1.05, 0.12]} material={mullionMaterial} />

      {/* Lower Spandrel Glass Transom (Below window sill) */}
      <GlassPane
        position={[0, -1.66, -0.02]}
        scale={[8.8, 1.05, 1]}
        glassMaterial={structuralGlassMaterial}
      />
      {/* Lower Transom Mullions */}
      <FrameProfile position={[-2.95, -1.66, 0]} scale={[0.06, 1.05, 0.12]} material={mullionMaterial} />
      <FrameProfile position={[2.95, -1.66, 0]} scale={[0.06, 1.05, 0.12]} material={mullionMaterial} />
      <FrameProfile position={[0, -1.66, 0]} scale={[0.06, 1.05, 0.12]} material={mullionMaterial} />

      {/* Left Glass Wall Flank (Flanking the window) */}
      <GlassPane
        position={[-3.1, 0, -0.02]}
        scale={[2.6, 2.16, 1]}
        glassMaterial={structuralGlassMaterial}
      />
      {/* Right Glass Wall Flank (Flanking the window) */}
      <GlassPane
        position={[3.1, 0, -0.02]}
        scale={[2.6, 2.16, 1]}
        glassMaterial={structuralGlassMaterial}
      />

      {/* ─── Main Structural Vertical Mullions ─── */}
      <FrameProfile position={[-4.42, 0, 0]} scale={[0.08, 4.48, 0.16]} material={mullionMaterial} />
      <FrameProfile position={[-1.76, 0, 0]} scale={[0.08, 4.48, 0.16]} material={mullionMaterial} />
      <FrameProfile position={[1.76, 0, 0]} scale={[0.08, 4.48, 0.16]} material={mullionMaterial} />
      <FrameProfile position={[4.42, 0, 0]} scale={[0.08, 4.48, 0.16]} material={mullionMaterial} />

      {/* ─── Main Structural Horizontal Transoms ─── */}
      <FrameProfile position={[0, 1.12, 0]} scale={[8.88, 0.07, 0.16]} material={mullionMaterial} />
      <FrameProfile position={[0, -1.12, 0]} scale={[8.88, 0.07, 0.16]} material={mullionMaterial} />

      {/* ─── Spider Fittings (Point-Fixed Glass Accents) ─── */}
      <SpiderFitting position={[-1.76, 1.12, 0.08]} material={accentMaterial} />
      <SpiderFitting position={[1.76, 1.12, 0.08]} material={accentMaterial} />
      <SpiderFitting position={[-1.76, -1.12, 0.08]} material={accentMaterial} />
      <SpiderFitting position={[1.76, -1.12, 0.08]} material={accentMaterial} />
      <SpiderFitting position={[-4.42, 1.12, 0.08]} material={accentMaterial} />
      <SpiderFitting position={[4.42, 1.12, 0.08]} material={accentMaterial} />
      <SpiderFitting position={[-4.42, -1.12, 0.08]} material={accentMaterial} />
      <SpiderFitting position={[4.42, -1.12, 0.08]} material={accentMaterial} />
    </group>
  );
}

/* ─── Ornate Snowflake Medallion with Emerald Gem Center (Reference Photo Exact) ─── */

function SnowflakeRosette({ position, goldMaterial, emeraldMaterial }) {
  // 8 ornate snowflake starburst arms
  const armAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <group position={position}>
      {/* 8 Radial Snowflake Rays with Decorative Floral Notches */}
      {armAngles.map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <group key={i} rotation={[0, 0, rad]}>
            {/* Main radial arm stem */}
            <mesh position={[0, 0.062, 0]}>
              <boxGeometry args={[0.009, 0.058, 0.010]} />
              <primitive object={goldMaterial} attach="material" />
            </mesh>
            {/* Outer decorative notched fork tip */}
            <mesh position={[0, 0.095, 0]}>
              <boxGeometry args={[0.024, 0.008, 0.010]} />
              <primitive object={goldMaterial} attach="material" />
            </mesh>
            {/* Angled snowflake chevron branchlets */}
            <mesh position={[-0.011, 0.076, 0]} rotation={[0, 0, Math.PI / 4]}>
              <boxGeometry args={[0.007, 0.018, 0.009]} />
              <primitive object={goldMaterial} attach="material" />
            </mesh>
            <mesh position={[0.011, 0.076, 0]} rotation={[0, 0, -Math.PI / 4]}>
              <boxGeometry args={[0.007, 0.018, 0.009]} />
              <primitive object={goldMaterial} attach="material" />
            </mesh>
          </group>
        );
      })}

      {/* Gold Medallion Outer Bezel Collar */}
      <mesh position={[0, 0, 0.008]}>
        <cylinderGeometry args={[0.046, 0.046, 0.015, 24]} />
        <primitive object={goldMaterial} attach="material" />
      </mesh>
      {/* Raised Gold Stepped Inner Rim */}
      <mesh position={[0, 0, 0.015]}>
        <cylinderGeometry args={[0.036, 0.036, 0.008, 24]} />
        <primitive object={goldMaterial} attach="material" />
      </mesh>

      {/* Center Radiant Emerald Green Faceted Jewel (Reference Photo Match) */}
      <mesh position={[0, 0, 0.018]}>
        <cylinderGeometry args={[0.028, 0.024, 0.014, 20]} />
        <primitive object={emeraldMaterial} attach="material" />
      </mesh>
      {/* Luminous internal emerald jewel crystal facet */}
      <mesh position={[0, 0, 0.024]}>
        <sphereGeometry args={[0.012, 16, 16]} />
        <meshBasicMaterial color="#a7f3d0" />
      </mesh>
    </group>
  );
}

/* ─── Architectural Security & Decorative Gold Grille System ─── */

function DecorativeGrilleBars({ goldMaterial, emeraldMaterial }) {
  const upperY = 0.35;
  const lowerY = -0.35;

  return (
    <group position={[0, 0, 0.02]}>
      {/* Central Vertical Gold Fluted Bar */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 1.82, 16]} />
        <primitive object={goldMaterial} attach="material" />
      </mesh>
      {/* Upper Horizontal Gold Bar */}
      <mesh position={[0, upperY, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.010, 0.010, 1.46, 16]} />
        <primitive object={goldMaterial} attach="material" />
      </mesh>
      {/* Lower Horizontal Gold Bar */}
      <mesh position={[0, lowerY, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.010, 0.010, 1.46, 16]} />
        <primitive object={goldMaterial} attach="material" />
      </mesh>

      {/* Turned Decorative Sleeves on Vertical Bar (Above and Below Rosettes) */}
      {[
        upperY + 0.13, upperY - 0.13,
        lowerY + 0.13, lowerY - 0.13,
      ].map((y, idx) => (
        <group key={idx} position={[0, y, 0]}>
          <mesh>
            <cylinderGeometry args={[0.016, 0.016, 0.032, 16]} />
            <primitive object={goldMaterial} attach="material" />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <torusGeometry args={[0.016, 0.003, 8, 16]} />
            <primitive object={goldMaterial} attach="material" />
          </mesh>
        </group>
      ))}

      {/* Ornate Snowflake Rosette at Upper Intersection */}
      <SnowflakeRosette
        position={[0, upperY, 0.01]}
        goldMaterial={goldMaterial}
        emeraldMaterial={emeraldMaterial}
      />

      {/* Ornate Snowflake Rosette at Lower Intersection */}
      <SnowflakeRosette
        position={[0, lowerY, 0.01]}
        goldMaterial={goldMaterial}
        emeraldMaterial={emeraldMaterial}
      />
    </group>
  );
}

/* ─── Fixed Sash (Left Panel with Ghanaian Heritage Gold & Emerald Grille) ─── */

function FixedSash({ position, frameMaterial, accentMaterial, sealMaterial, glassMaterial, emeraldMaterial }) {
  return (
    <group position={position}>
      {/* Outer Sash Frame (Dark Architectural Bronze) */}
      <FrameProfile position={[0, 0.98, 0]} scale={[1.62, 0.065, 0.065]} material={frameMaterial} />
      <FrameProfile position={[0, -0.98, 0]} scale={[1.62, 0.065, 0.065]} material={frameMaterial} />
      <FrameProfile position={[-0.78, 0, 0]} scale={[0.065, 1.9, 0.065]} material={frameMaterial} />
      {/* Central Interlock Stile */}
      <FrameProfile position={[0.78, 0, 0]} scale={[0.05, 1.9, 0.075]} material={frameMaterial} />

      {/* ── Unique Architectural Gold Pinstripe Inlay Trim ── */}
      <mesh position={[0, 0.945, 0.025]}>
        <boxGeometry args={[1.50, 0.006, 0.02]} />
        <primitive object={accentMaterial} attach="material" />
      </mesh>
      <mesh position={[0, -0.945, 0.025]}>
        <boxGeometry args={[1.50, 0.006, 0.02]} />
        <primitive object={accentMaterial} attach="material" />
      </mesh>
      <mesh position={[-0.745, 0, 0.025]}>
        <boxGeometry args={[0.006, 1.88, 0.02]} />
        <primitive object={accentMaterial} attach="material" />
      </mesh>
      <mesh position={[0.755, 0, 0.025]}>
        <boxGeometry args={[0.006, 1.88, 0.02]} />
        <primitive object={accentMaterial} attach="material" />
      </mesh>

      {/* Inner Glazing Beads */}
      <FrameProfile position={[0, 0.93, 0.015]} scale={[1.48, 0.018, 0.045]} material={frameMaterial} />
      <FrameProfile position={[0, -0.93, 0.015]} scale={[1.48, 0.018, 0.045]} material={frameMaterial} />
      <FrameProfile position={[-0.73, 0, 0.015]} scale={[0.018, 1.84, 0.045]} material={frameMaterial} />
      <FrameProfile position={[0.73, 0, 0.015]} scale={[0.018, 1.84, 0.045]} material={frameMaterial} />

      {/* Rubber Weather Seals */}
      <RubberSeal position={[0, 0.92, 0.03]} scale={[1.48, 0.01, 0.016]} material={sealMaterial} />
      <RubberSeal position={[0, -0.92, 0.03]} scale={[1.48, 0.01, 0.016]} material={sealMaterial} />
      <RubberSeal position={[-0.72, 0, 0.03]} scale={[0.01, 1.82, 0.016]} material={sealMaterial} />
      <RubberSeal position={[0.72, 0, 0.03]} scale={[0.01, 1.82, 0.016]} material={sealMaterial} />

      {/* Smoked Bronze Reflective Double Glazed Panel (Reference Photo Match) */}
      <GlassPane position={[0, 0, 0]} scale={[1.47, 1.83, 1]} glassMaterial={glassMaterial} />

      {/* Heritage Gold Bars & Emerald Snowflake Rosettes */}
      <DecorativeGrilleBars goldMaterial={accentMaterial} emeraldMaterial={emeraldMaterial} />
    </group>
  );
}

/* ─── Sliding Sash (Right Panel with Ghanaian Heritage Gold & Emerald Grille) ─── */

function SlidingSash({
  position,
  slideOffset,
  onToggleSlide,
  frameMaterial,
  accentMaterial,
  sealMaterial,
  glassMaterial,
  emeraldMaterial,
  handleMaterial,
}) {
  const sashRef = useRef();

  useFrame(() => {
    if (!sashRef.current) return;
    const targetX = position[0] - slideOffset.current * 1.44;
    sashRef.current.position.x = THREE.MathUtils.lerp(sashRef.current.position.x, targetX, 0.08);
  });

  return (
    <group ref={sashRef} position={position}>
      {/* Outer Sash Frame */}
      <FrameProfile position={[0, 0.98, 0]} scale={[1.62, 0.065, 0.065]} material={frameMaterial} />
      <FrameProfile position={[0, -0.98, 0]} scale={[1.62, 0.065, 0.065]} material={frameMaterial} />
      {/* Central Interlock Stile */}
      <FrameProfile position={[-0.78, 0, 0]} scale={[0.05, 1.9, 0.075]} material={frameMaterial} />
      {/* Meeting Jamb Stile */}
      <FrameProfile position={[0.78, 0, 0]} scale={[0.065, 1.9, 0.065]} material={frameMaterial} />

      {/* ── Unique Architectural Gold Pinstripe Inlay Trim ── */}
      <mesh position={[0, 0.945, 0.025]}>
        <boxGeometry args={[1.50, 0.006, 0.02]} />
        <primitive object={accentMaterial} attach="material" />
      </mesh>
      <mesh position={[0, -0.945, 0.025]}>
        <boxGeometry args={[1.50, 0.006, 0.02]} />
        <primitive object={accentMaterial} attach="material" />
      </mesh>
      <mesh position={[-0.755, 0, 0.025]}>
        <boxGeometry args={[0.006, 1.88, 0.02]} />
        <primitive object={accentMaterial} attach="material" />
      </mesh>
      <mesh position={[0.745, 0, 0.025]}>
        <boxGeometry args={[0.006, 1.88, 0.02]} />
        <primitive object={accentMaterial} attach="material" />
      </mesh>

      {/* Inner Glazing Beads */}
      <FrameProfile position={[0, 0.93, 0.015]} scale={[1.48, 0.018, 0.045]} material={frameMaterial} />
      <FrameProfile position={[0, -0.93, 0.015]} scale={[1.48, 0.018, 0.045]} material={frameMaterial} />
      <FrameProfile position={[-0.73, 0, 0.015]} scale={[0.018, 1.84, 0.045]} material={frameMaterial} />
      <FrameProfile position={[0.73, 0, 0.015]} scale={[0.018, 1.84, 0.045]} material={frameMaterial} />

      {/* Rubber Weather Seals */}
      <RubberSeal position={[0, 0.92, 0.03]} scale={[1.48, 0.01, 0.016]} material={sealMaterial} />
      <RubberSeal position={[0, -0.92, 0.03]} scale={[1.48, 0.01, 0.016]} material={sealMaterial} />
      <RubberSeal position={[-0.72, 0, 0.03]} scale={[0.01, 1.82, 0.016]} material={sealMaterial} />
      <RubberSeal position={[0.72, 0, 0.03]} scale={[0.01, 1.82, 0.016]} material={sealMaterial} />

      {/* Smoked Bronze Reflective Double Glazed Panel (Reference Photo Match) */}
      <GlassPane position={[0, 0, 0]} scale={[1.47, 1.83, 1]} glassMaterial={glassMaterial} />

      {/* Heritage Gold Bars & Emerald Snowflake Rosettes */}
      <DecorativeGrilleBars goldMaterial={accentMaterial} emeraldMaterial={emeraldMaterial} />

      {/* ─── Sculpted Bespoke Architectural Handle ─── */}
      <group
        position={[0.66, 0, 0.05]}
        onClick={(e) => {
          e.stopPropagation();
          onToggleSlide();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Main sculpted grip bar */}
        <RoundedBox
          position={[0, 0, 0.03]}
          args={[0.034, 0.48, 0.026]}
          radius={0.008}
          smoothness={4}
          material={handleMaterial}
        />
        {/* Top Gold Cap */}
        <mesh position={[0, 0.24, 0.03]}>
          <boxGeometry args={[0.036, 0.02, 0.028]} />
          <primitive object={accentMaterial} attach="material" />
        </mesh>
        {/* Bottom Gold Cap */}
        <mesh position={[0, -0.24, 0.03]}>
          <boxGeometry args={[0.036, 0.02, 0.028]} />
          <primitive object={accentMaterial} attach="material" />
        </mesh>
        {/* Center Gold Accent Ring */}
        <mesh position={[0, 0, 0.03]}>
          <boxGeometry args={[0.036, 0.024, 0.028]} />
          <primitive object={accentMaterial} attach="material" />
        </mesh>
        {/* Upper Gold Standoff Post */}
        <mesh position={[0, 0.17, 0.01]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.028, 16]} />
          <primitive object={accentMaterial} attach="material" />
        </mesh>
        {/* Lower Gold Standoff Post */}
        <mesh position={[0, -0.17, 0.01]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.028, 16]} />
          <primitive object={accentMaterial} attach="material" />
        </mesh>
        {/* Gold Flush Backing Escutcheon on Sash */}
        <RoundedBox
          position={[0, 0, -0.01]}
          args={[0.044, 0.54, 0.006]}
          radius={0.008}
          smoothness={3}
          material={accentMaterial}
        />
      </group>
    </group>
  );
}

/* ─── Complete Sliding Window System Embedded in Glass Wall ─── */

function CompleteArchitecturalShowcase({
  activeFinish,
  slideOffset,
  onToggleSlide,
}) {
  const materials = useMemo(() => {
    const frameMat = new THREE.MeshStandardMaterial({
      color: activeFinish.color,
      metalness: activeFinish.metalness,
      roughness: activeFinish.roughness,
    });

    const handleMat = new THREE.MeshStandardMaterial({
      color: activeFinish.color,
      metalness: Math.min(1.0, activeFinish.metalness + 0.1),
      roughness: Math.max(0.12, activeFinish.roughness - 0.08),
    });

    // Rich architectural polished gold for Georgian bars & snowflake rosettes
    const accentMat = new THREE.MeshStandardMaterial({
      color: '#e5c46b',
      metalness: 0.94,
      roughness: 0.16,
    });

    // Radiant emerald green gemstone material for snowflake medallion centers
    const emeraldMat = new THREE.MeshPhysicalMaterial({
      color: '#10b981',
      emissive: '#047857',
      emissiveIntensity: 0.5,
      roughness: 0.12,
      metalness: 0.15,
      transmission: 0.72,
      ior: 1.58,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });

    const beamMat = new THREE.MeshStandardMaterial({
      color: '#181716',
      roughness: 0.45,
      metalness: 0.55,
    });

    const trackMat = new THREE.MeshStandardMaterial({
      color: '#282726',
      metalness: 0.85,
      roughness: 0.25,
    });

    const sealMat = new THREE.MeshStandardMaterial({
      color: '#08080a',
      roughness: 0.95,
      metalness: 0.05,
    });

    // Smoked bronze solar reflective glass matching reference photograph
    const windowGlassMat = new THREE.MeshPhysicalMaterial({
      color: '#342b22',          // Smoked architectural bronze solar tint
      transparent: true,
      opacity: 0.72,
      roughness: 0.03,
      metalness: 0.24,           // Subtle exterior solar reflection
      transmission: 0.78,
      ior: 1.56,
      reflectivity: 0.96,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
    });

    // Darker, blurred / frosted architectural privacy glass for surrounding curtain wall
    const structuralGlassMat = new THREE.MeshPhysicalMaterial({
      color: '#030406', // Deep dark obsidian smoke
      transparent: true,
      opacity: 0.82, // Darkened privacy shade
      roughness: 0.70, // Frosted surface scatter to blur outdoor backdrop
      metalness: 0.28,
      transmission: 0.22, // Subtle diffused light penetration
      ior: 1.55,
      reflectivity: 0.94,
      clearcoat: 0.85,
      clearcoatRoughness: 0.22,
    });

    return {
      frame: frameMat,
      handle: handleMat,
      accent: accentMat,
      emerald: emeraldMat,
      beam: beamMat,
      track: trackMat,
      seal: sealMat,
      windowGlass: windowGlassMat,
      structuralGlass: structuralGlassMat,
    };
  }, [activeFinish]);

  return (
    <group position={[0, 0, 0]}>
      {/* Panoramic Outdoor Sunset Terrace Backdrop */}
      <Suspense fallback={null}>
        <PanoramicBackdrop />
      </Suspense>

      {/* Structural Glass Wall / Curtain Wall Facade with Dark Blurred Frosted Glass */}
      <StructuralGlassWall
        mullionMaterial={materials.frame}
        structuralGlassMaterial={materials.structuralGlass}
        accentMaterial={materials.accent}
        floorCeilingMaterial={materials.beam}
      />

      {/* ─── Architectural Golden Frame Perimeter Casing ─── */}
      <mesh position={[0, 1.105, 0.015]}>
        <boxGeometry args={[3.55, 0.026, 0.15]} />
        <primitive object={materials.accent} attach="material" />
      </mesh>
      <mesh position={[0, -1.105, 0.015]}>
        <boxGeometry args={[3.55, 0.026, 0.15]} />
        <primitive object={materials.accent} attach="material" />
      </mesh>
      <mesh position={[-1.745, 0, 0.015]}>
        <boxGeometry args={[0.026, 2.236, 0.15]} />
        <primitive object={materials.accent} attach="material" />
      </mesh>
      <mesh position={[1.745, 0, 0.015]}>
        <boxGeometry args={[0.026, 2.236, 0.15]} />
        <primitive object={materials.accent} attach="material" />
      </mesh>

      {/* ─── Integrated Stepped Window Frame Profiles with Gold Reveal Lines ─── */}
      {/* Top Header Track */}
      <FrameProfile position={[0, 1.06, 0]} scale={[3.46, 0.065, 0.14]} material={materials.frame} />
      <mesh position={[0, 1.03, 0.068]}>
        <boxGeometry args={[3.38, 0.006, 0.01]} />
        <primitive object={materials.accent} attach="material" />
      </mesh>

      {/* Bottom Sill Track */}
      <FrameProfile position={[0, -1.06, 0]} scale={[3.46, 0.065, 0.14]} material={materials.frame} />
      <mesh position={[0, -1.03, 0.068]}>
        <boxGeometry args={[3.38, 0.006, 0.01]} />
        <primitive object={materials.accent} attach="material" />
      </mesh>

      {/* Left Outer Jamb */}
      <FrameProfile position={[-1.70, 0, 0]} scale={[0.065, 2.06, 0.14]} material={materials.frame} />
      <mesh position={[-1.67, 0, 0.068]}>
        <boxGeometry args={[0.006, 2.05, 0.01]} />
        <primitive object={materials.accent} attach="material" />
      </mesh>

      {/* Right Outer Jamb */}
      <FrameProfile position={[1.70, 0, 0]} scale={[0.065, 2.06, 0.14]} material={materials.frame} />
      <mesh position={[1.67, 0, 0.068]}>
        <boxGeometry args={[0.006, 2.05, 0.01]} />
        <primitive object={materials.accent} attach="material" />
      </mesh>

      {/* Corner Gusset Accent Plates */}
      {[-1.68, 1.68].map((cx) =>
        [-1.04, 1.04].map((cy) => (
          <mesh key={`${cx}-${cy}`} position={[cx, cy, 0.076]}>
            <boxGeometry args={[0.035, 0.035, 0.008]} />
            <primitive object={materials.accent} attach="material" />
          </mesh>
        ))
      )}

      {/* Sliding Rails */}
      <mesh position={[0, -1.04, -0.035]}>
        <boxGeometry args={[3.36, 0.012, 0.016]} />
        <primitive object={materials.track} attach="material" />
      </mesh>
      <mesh position={[0, -1.04, 0.035]}>
        <boxGeometry args={[3.36, 0.012, 0.016]} />
        <primitive object={materials.track} attach="material" />
      </mesh>

      {/* Left Fixed Sash (Rear Track - Heritage Gold & Emerald Grille) */}
      <FixedSash
        position={[-0.82, 0, -0.035]}
        frameMaterial={materials.frame}
        accentMaterial={materials.accent}
        sealMaterial={materials.seal}
        glassMaterial={materials.windowGlass}
        emeraldMaterial={materials.emerald}
      />

      {/* Right Sliding Sash (Front Track - Heritage Gold & Emerald Grille) */}
      <SlidingSash
        position={[0.82, 0, 0.035]}
        slideOffset={slideOffset}
        onToggleSlide={onToggleSlide}
        frameMaterial={materials.frame}
        accentMaterial={materials.accent}
        sealMaterial={materials.seal}
        glassMaterial={materials.windowGlass}
        emeraldMaterial={materials.emerald}
        handleMaterial={materials.handle}
      />

      <ContactShadows
        position={[0, -2.25, 0.1]}
        opacity={0.65}
        scale={10}
        blur={2}
        far={3}
        color="#000000"
      />
    </group>
  );
}

/* ─── 3D Camera Rig with Responsive Dynamic Zoom ─── */

function CameraRig({ progressRef }) {
  const { camera, size } = useThree();

  useFrame(() => {
    const p = progressRef.current; // 0.0 (top) to 1.0 (bottom)
    const aspect = size.width / Math.max(1, size.height);
    const isMobile = aspect < 1.0;

    // Wide establishing perspective at start of scroll
    const wideZ = aspect < 1.1 ? 6.5 : aspect < 1.4 ? 5.6 : 4.85;
    // Immersive close-up zoom into the window aperture as you scroll down
    const zoomedZ = aspect < 1.1 ? 3.6 : aspect < 1.4 ? 2.9 : 2.35;

    // Smoothstep curve for natural, cinematic zoom acceleration and deceleration
    const zoomProgress = p * p * (3 - 2 * p);
    const targetZ = THREE.MathUtils.lerp(wideZ, zoomedZ, zoomProgress);

    // On desktop, smoothly transition from right-biased framing towards centered window view as we zoom in
    const wideX = isMobile ? 0 : 0.65;
    const zoomedX = isMobile ? 0 : 0.38;
    const targetX = THREE.MathUtils.lerp(wideX, zoomedX, zoomProgress);

    // Vertical parallax subtly tracking the center of the opening window sash
    const targetY = THREE.MathUtils.lerp(0.08, -0.04, zoomProgress);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetX, 0.07);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.07);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.07);

    // Look target smoothly tracks the central aperture of the sliding window
    const lookTargetX = THREE.MathUtils.lerp(wideX * 0.6, targetX * 0.75, zoomProgress);
    camera.lookAt(lookTargetX, targetY * 0.4, 0);
  });

  return null;
}

/* ─── Scene Setup ─── */

function Scene({ activeFinish, slideOffset, onToggleSlide, progressRef }) {
  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 5, -4]} intensity={2.6} color="#ffecd2" />
      <directionalLight position={[-4, -1, -3]} intensity={1.1} color="#ffaa66" />
      <pointLight position={[0, 2.3, 1.2]} intensity={1.5} color="#fff6e8" distance={5} />
      <pointLight
        position={[0, 0, 3]}
        intensity={1.2}
        color={activeFinish.specular || '#ffffff'}
        distance={6}
      />

      <CameraRig progressRef={progressRef} />

      <Float speed={0.6} rotationIntensity={0.01} floatIntensity={0.03}>
        <CompleteArchitecturalShowcase
          activeFinish={activeFinish}
          slideOffset={slideOffset}
          onToggleSlide={onToggleSlide}
        />
      </Float>

      <Suspense fallback={null}>
        <Environment preset="city" environmentIntensity={1.0} />
      </Suspense>
    </>
  );
}

/* ─── Story Step Definitions ─── */

const storySteps = [
  {
    stepNum: '01',
    phase: 'Dream → Design',
    title: 'Architectural Vision',
    text: 'Every masterpiece begins with structural clarity. Since 2016, DC Aluminum Ventures translates architectural blueprints into bold structural glass and aluminum realities across Ghana.',
    highlight: 'Curtain Walls & Glass Facades',
  },
  {
    stepNum: '02',
    phase: 'Material → Mastery',
    title: 'Precision Profiles',
    text: 'Engineered with structural-grade, thermal-break aluminum and heavy-gauge architectural extrusions. Designed to withstand coastal humidity and harsh equatorial sun.',
    highlight: 'Weather-Tested Durability',
  },
  {
    stepNum: '03',
    phase: 'Engineering → Glide',
    title: 'Flawless Operation',
    text: 'Precision stainless steel carriage rollers on dual-recessed tracks guarantee an effortless, whisper-quiet glide that transforms indoor luxury into open-air living.',
    highlight: 'Whisper-Quiet Glide',
  },
  {
    stepNum: '04',
    phase: 'Craft → Legacy',
    title: 'The Ghanaian Legacy',
    text: 'Over 16 years of craftsmanship led by founder Charles Donkor Kwame. Trusted by prestigious homeowners, luxury estates, and commercial architects nationwide.',
    highlight: '16+ Years of Excellence',
  },
];

/* ─── Architectural Engineering Specifications (Lower Right Display) ─── */

const engineeringSpecs = [
  {
    category: 'Architectural Profiles',
    metric: 'Certified Maxwell & Alumax Profiles',
    detail: 'Heavy-gauge structural aluminum framing engineered with high wind-load resistance and coastal weather durability.',
    badge: 'Certified Heavy-Gauge Aluminum',
  },
  {
    category: 'Glazing & Security',
    metric: 'Reflective Glass & Security Grilles',
    detail: 'Solar-control bronze reflective glass paired with internal decorative gold burglar-proof grids for elegance and protection.',
    badge: 'Solar Reflective & Burglar Proof',
  },
  {
    category: 'Gliding Dynamics',
    metric: 'Effortless Whisper-Quiet Glide',
    detail: 'Heavy-duty dual stainless steel tandem carriage rollers riding precision-extruded recessed sill rails for smooth sliding.',
    badge: 'Precision Glide Track',
  },
  {
    category: 'Craftsmanship Guarantee',
    metric: '16+ Years Ghanaian Excellence',
    detail: 'Expertly fabricated and installed across Ghana by Charles Donkor Kwame and the DC Aluminum Ventures team with full warranty.',
    badge: 'Nationwide Warranty & Service',
  },
];

/* ─── Main Story3D Component with Full-Screen Sticky Pinning ─── */

export default function Story3D() {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [manualOverride, setManualOverride] = useState(null); // null = auto scroll, true = force open, false = force closed

  const progressRef = useRef(0);
  const slideOffset = useRef(0);
  const lastScrollProgress = useRef(0);

  const activeFinish = DARK_ARCHITECTURAL_BRONZE;

  // Track page scroll to ensure the section is in 100% full-screen mode before animation starts
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;

      // When rect.top > 0, the section hasn't locked full-screen yet: progress = 0
      if (rect.top > 0) {
        progressRef.current = 0;
        setScrollProgress(0);
      } else {
        const p = Math.min(1, Math.max(0, -rect.top / totalScrollable));
        progressRef.current = p;
        setScrollProgress(p);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update slide offset: progressively glides open as the user scrolls down through the storytelling section
  useEffect(() => {
    // Reset manual override if user scrolls noticeably
    if (manualOverride !== null && Math.abs(scrollProgress - lastScrollProgress.current) > 0.08) {
      setManualOverride(null);
    }
    lastScrollProgress.current = scrollProgress;

    let target = 0;
    if (manualOverride === true) {
      target = 1.0;
    } else if (manualOverride === false) {
      target = 0.0;
    } else {
      // Smoothly opens starting early at 0.06 and gracefully reaches full glide by 0.78
      const p = Math.min(1.0, Math.max(0, (scrollProgress - 0.06) / 0.72));
      // Smoothstep curve for realistic mechanical glide momentum
      target = p * p * (3 - 2 * p);
    }
    slideOffset.current = target;
  }, [scrollProgress, manualOverride]);

  const handleToggleSlide = () => {
    const isCurrentlyOpen = manualOverride !== null ? manualOverride : slideOffset.current > 0.4;
    setManualOverride(!isCurrentlyOpen);
  };

  const handleStepClick = (stepIndex) => {
    if (containerRef.current) {
      const containerTop = containerRef.current.getBoundingClientRect().top + window.pageYOffset;
      const totalScrollable = containerRef.current.offsetHeight - window.innerHeight;
      const stepTargetProgress = (stepIndex + 0.15) / 4;
      const targetY = containerTop + stepTargetProgress * totalScrollable;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  // Determine current active story step based on scroll progress
  // Step 0: 0.00 - 0.25
  // Step 1: 0.25 - 0.50
  // Step 2: 0.50 - 0.75
  // Step 3: 0.75 - 1.00
  const activeIndex = Math.min(3, Math.floor(scrollProgress * 4));
  const activeStep = storySteps[activeIndex];

  return (
    <section
      id="story-3d"
      ref={containerRef}
      style={{
        height: '400vh', // 400vh provides ample smooth scroll distance for full narrative immersion
        position: 'relative',
        background: '#07070a',
      }}
    >
      {/* ─── Sticky Viewport Container: Locks 100% Full Screen ─── */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {/* ─── 3D WebGL Canvas (Structural Glass Wall & Window) ─── */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 10 }}>
          <Canvas
            camera={{ position: [0.65, 0, 4.8], fov: 45 }}
            style={{ width: '100%', height: '100%', background: '#07070a' }}
            gl={{
              antialias: true,
              alpha: false,
              powerPreference: 'high-performance',
            }}
          >
            <Scene
              activeFinish={activeFinish}
              slideOffset={slideOffset}
              onToggleSlide={handleToggleSlide}
              progressRef={progressRef}
            />
          </Canvas>
        </div>

        {/* ─── Fixed Left Narrative Dock (Consistent Orientation & No Jumping) ─── */}
        <div
          style={{
            position: 'absolute',
            left: 'clamp(1.5rem, 5vw, 4.5rem)',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 30,
            maxWidth: '420px',
            width: '90%',
            pointerEvents: 'auto',
          }}
        >
          {/* Glassmorphism Narrative Card */}
          <div
            style={{
              padding: '2.4rem 2.6rem',
              borderRadius: '24px',
              background: 'rgba(12, 12, 18, 0.92)',
              backdropFilter: 'blur(30px)',
              WebkitBackdropFilter: 'blur(30px)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderLeft: '3px solid #d4b86a',
              boxShadow: '0 30px 60px rgba(0,0,0,0.85), 0 0 60px rgba(212,184,106,0.1)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Top gold ambient shimmer */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: '2rem',
                right: '2rem',
                height: '1px',
                background: 'linear-gradient(90deg, transparent, rgba(212,184,106,0.6), transparent)',
              }}
            />

            {/* Stepper Pipeline: 01, 02, 03, 04 (Clickable Tabs) */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.8rem',
                marginBottom: '1.5rem',
              }}
            >
              {storySteps.map((step, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={step.stepNum}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleStepClick(idx)}
                      title={`Step ${step.stepNum}: ${step.title}`}
                      aria-label={`Jump to step ${step.stepNum}: ${step.title}`}
                      style={{
                        width: isActive ? '34px' : '26px',
                        height: isActive ? '34px' : '26px',
                        borderRadius: '8px',
                        background: isActive
                          ? 'linear-gradient(135deg, #d4b86a, #f3e5ab)'
                          : 'rgba(255,255,255,0.06)',
                        color: isActive ? '#050505' : '#888888',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                        boxShadow: isActive ? '0 4px 14px rgba(212,184,106,0.45)' : 'none',
                        cursor: 'pointer',
                        border: isActive ? '1px solid #f3e5ab' : '1px solid rgba(255,255,255,0.1)',
                        transform: isActive ? 'scale(1.05)' : 'scale(1)',
                      }}
                    >
                      {step.stepNum}
                    </button>
                    {idx < 3 && (
                      <div
                        style={{
                          width: '16px',
                          height: '2px',
                          background: idx < activeIndex
                            ? '#d4b86a'
                            : 'rgba(255,255,255,0.12)',
                          transition: 'background 0.3s ease',
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Phase Sub-heading */}
            <div
              style={{
                fontSize: '0.72rem',
                textTransform: 'uppercase',
                letterSpacing: '0.2em',
                color: '#d4b86a',
                marginBottom: '0.6rem',
                fontWeight: 600,
              }}
            >
              {activeStep.phase}
            </div>

            {/* Main Step Title */}
            <h3
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.85rem',
                color: '#ffffff',
                fontWeight: 700,
                lineHeight: 1.2,
                marginBottom: '1rem',
              }}
            >
              {activeStep.title}
            </h3>

            {/* Step Narrative Description */}
            <p
              style={{
                color: 'rgba(255, 255, 255, 0.72)',
                fontSize: '0.98rem',
                lineHeight: 1.7,
                marginBottom: '1.6rem',
              }}
            >
              {activeStep.text}
            </p>

            {/* Step Highlight Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.4rem 0.9rem',
                borderRadius: '100px',
                background: 'rgba(212,184,106,0.1)',
                border: '1px solid rgba(212,184,106,0.25)',
                fontSize: '0.75rem',
                fontWeight: 600,
                color: '#d4b86a',
              }}
            >
              <div
                style={{
                  width: '5px',
                  height: '5px',
                  borderRadius: '50%',
                  background: '#d4b86a',
                }}
              />
              {activeStep.highlight}
            </div>

            {/* Phase Navigation Tabs / Buttons */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: '1.25rem',
                paddingTop: '1rem',
                borderTop: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <button
                type="button"
                onClick={() => handleStepClick(Math.max(0, activeIndex - 1))}
                disabled={activeIndex === 0}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: activeIndex === 0 ? 'rgba(255,255,255,0.2)' : '#d4b86a',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: activeIndex === 0 ? 'default' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.3rem 0.6rem',
                  borderRadius: '6px',
                  transition: 'all 0.2s ease',
                }}
              >
                ← Prev Phase
              </button>

              <button
                type="button"
                onClick={() => handleStepClick(Math.min(3, activeIndex + 1))}
                disabled={activeIndex === 3}
                style={{
                  background: activeIndex === 3 ? 'transparent' : 'rgba(212,184,106,0.12)',
                  border: '1px solid',
                  borderColor: activeIndex === 3 ? 'transparent' : 'rgba(212,184,106,0.3)',
                  color: activeIndex === 3 ? 'rgba(255,255,255,0.2)' : '#d4b86a',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: activeIndex === 3 ? 'default' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.3rem 0.85rem',
                  borderRadius: '100px',
                  transition: 'all 0.2s ease',
                }}
              >
                Next Phase →
              </button>
            </div>
          </div>
        </div>

        {/* ─── Floating Manual Slide Control (Bottom Center) ─── */}
        <div
          style={{
            position: 'absolute',
            bottom: '26px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 40,
            pointerEvents: 'auto',
          }}
        >
          <button
            onClick={handleToggleSlide}
            style={{
              background: manualOverride === true || (manualOverride === null && scrollProgress > 0.12)
                ? 'linear-gradient(135deg, #d4b86a, #f3e5ab)'
                : 'rgba(12, 12, 18, 0.88)',
              color: manualOverride === true || (manualOverride === null && scrollProgress > 0.12) ? '#050505' : '#ffffff',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: manualOverride === true || (manualOverride === null && scrollProgress > 0.12)
                ? 'none'
                : '1px solid rgba(255, 255, 255, 0.16)',
              padding: '0.6rem 1.4rem',
              borderRadius: '9999px',
              fontSize: '0.82rem',
              fontWeight: 600,
              letterSpacing: '0.04em',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              boxShadow: manualOverride === true || (manualOverride === null && scrollProgress > 0.12)
                ? '0 6px 20px rgba(212,184,106,0.35)'
                : '0 10px 25px rgba(0,0,0,0.6)',
              transition: 'all 0.25s ease',
            }}
          >
            <span style={{ fontSize: '0.95rem' }}>
              {manualOverride === true || (manualOverride === null && scrollProgress > 0.12) ? '⟵' : '⟶'}
            </span>
            {manualOverride === true || (manualOverride === null && scrollProgress > 0.12) ? 'Slide Closed' : 'Slide Open'}
          </button>
        </div>

        {/* ─── Lower Right Architectural Engineering Detail Card ─── */}
        <div
          style={{
            position: 'absolute',
            right: 'clamp(1.5rem, 5vw, 4.5rem)',
            bottom: '26px',
            zIndex: 35,
            pointerEvents: 'auto',
            maxWidth: '380px',
            width: '90%',
          }}
        >
          <div
            style={{
              padding: '1.3rem 1.6rem',
              borderRadius: '20px',
              background: 'rgba(12, 12, 18, 0.92)',
              backdropFilter: 'blur(30px)',
              WebkitBackdropFilter: 'blur(30px)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderLeft: '3px solid #d4b86a',
              boxShadow: '0 20px 40px rgba(0,0,0,0.85), 0 0 40px rgba(212,184,106,0.1)',
              transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
              textAlign: 'left',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Top gold subtle line */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: '1.5rem',
                right: '1.5rem',
                height: '1px',
                background: 'linear-gradient(90deg, transparent, rgba(212,184,106,0.5), transparent)',
              }}
            />

            {/* Header / Category with Step Counter Pill */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.45rem',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.7rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#d4b86a',
                  fontWeight: 700,
                }}
              >
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: '#d4b86a',
                    display: 'inline-block',
                  }}
                />
                {engineeringSpecs[activeIndex].category}
              </div>

              <span
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  color: 'rgba(212,184,106,0.85)',
                  background: 'rgba(212,184,106,0.1)',
                  padding: '0.15rem 0.55rem',
                  borderRadius: '100px',
                  border: '1px solid rgba(212,184,106,0.25)',
                }}
              >
                SPEC 0{activeIndex + 1}/04
              </span>
            </div>

            {/* Main Metric Title */}
            <div
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.18rem',
                fontWeight: 700,
                color: '#ffffff',
                lineHeight: 1.25,
                marginBottom: '0.4rem',
              }}
            >
              {engineeringSpecs[activeIndex].metric}
            </div>

            {/* Detail sentence */}
            <p
              style={{
                fontSize: '0.84rem',
                color: 'rgba(255, 255, 255, 0.75)',
                lineHeight: 1.6,
                margin: '0 0 0.75rem 0',
              }}
            >
              {engineeringSpecs[activeIndex].detail}
            </p>

            {/* Badge */}
            <div
              style={{
                display: 'inline-block',
                fontSize: '0.72rem',
                color: '#d4b86a',
                background: 'rgba(212, 184, 106, 0.12)',
                padding: '0.25rem 0.75rem',
                borderRadius: '100px',
                border: '1px solid rgba(212, 184, 106, 0.3)',
                fontWeight: 600,
                letterSpacing: '0.03em',
              }}
            >
              ✓ {engineeringSpecs[activeIndex].badge}
            </div>
          </div>
        </div>

        {/* ─── Scroll Progress Bar at top of full-screen view ─── */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '3px',
            zIndex: 50,
            background: 'rgba(255,255,255,0.06)',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${(scrollProgress * 100).toFixed(1)}%`,
              background: 'linear-gradient(90deg, #d4b86a, #f3e5ab)',
              transition: 'width 0.1s linear',
            }}
          />
        </div>
      </div>
    </section>
  );
}
