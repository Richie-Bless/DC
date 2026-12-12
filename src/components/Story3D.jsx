import { useRef, useMemo, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, RoundedBox, ContactShadows, useTexture } from '@react-three/drei';
import { AnimatePresence, motion } from 'framer-motion';
import * as THREE from 'three';

/* ─── Premium Aluminum Finish: Dark Architectural Bronze ─── */

const DARK_ARCHITECTURAL_BRONZE = {
  id: 'bronze',
  name: 'Dark Architectural Bronze',
  color: '#33312e',
  metalness: 0.58,
  roughness: 0.42,
  accent: '#d4b86a',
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
      <pointLight position={[0, 0.5, 0.6]} intensity={0.9} color="#ffd08a" distance={7} />
    </group>
  );
}

/* ─── Atmospheric Golden Sunbeam Dust Motes ─── */

function GoldenDustMotes() {
  const pointsRef = useRef();
  const count = 48;

  const { positions, phases, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const ph = new Float32Array(count);
    const sp = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random distribution across the window aperture
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 24634.6345;
      const seed3 = Math.sin(i * 39.425) * 19372.8123;
      const r1 = seed1 - Math.floor(seed1);
      const r2 = seed2 - Math.floor(seed2);
      const r3 = seed3 - Math.floor(seed3);

      pos[i * 3] = (r1 - 0.5) * 4.2;
      pos[i * 3 + 1] = (r2 - 0.5) * 2.6;
      pos[i * 3 + 2] = 0.15 + r3 * 1.4;
      ph[i] = r1 * Math.PI * 2;
      sp[i] = 0.25 + r2 * 0.45;
    }
    return { positions: pos, phases: ph, speeds: sp };
  }, []);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const t = clock.getElapsedTime();
    const attr = pointsRef.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      const baseY = positions[i * 3 + 1];
      const baseX = positions[i * 3];
      attr.setY(i, baseY + Math.sin(t * speeds[i] + phases[i]) * 0.09);
      attr.setX(i, baseX + Math.cos(t * speeds[i] * 0.7 + phases[i]) * 0.05);
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#f3e5ab"
        size={0.024}
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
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

/* ─── Structural Glass Wall System ─── */

function StructuralGlassWall({
  mullionMaterial,
  structuralGlassMaterial,
  accentMaterial,
  floorCeilingMaterial,
}) {
  return (
    <group position={[0, 0, 0]}>
      {/* Ceiling Soffit Beam */}
      <FrameProfile
        position={[0, 2.35, 0]}
        scale={[12, 0.22, 0.38]}
        material={floorCeilingMaterial}
      />
      {/* Warm LED Strip recessed into ceiling beam */}
      <mesh position={[0, 2.23, 0.05]}>
        <boxGeometry args={[11.8, 0.02, 0.04]} />
        <meshBasicMaterial color="#f3e5ab" />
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

      {/* Upper Clerestory Glass Transom */}
      <GlassPane
        position={[0, 1.66, -0.02]}
        scale={[8.8, 1.05, 1]}
        glassMaterial={structuralGlassMaterial}
      />
      <FrameProfile position={[-2.95, 1.66, 0]} scale={[0.06, 1.05, 0.12]} material={mullionMaterial} />
      <FrameProfile position={[2.95, 1.66, 0]} scale={[0.06, 1.05, 0.12]} material={mullionMaterial} />
      <FrameProfile position={[0, 1.66, 0]} scale={[0.06, 1.05, 0.12]} material={mullionMaterial} />

      {/* Lower Spandrel Glass Transom */}
      <GlassPane
        position={[0, -1.66, -0.02]}
        scale={[8.8, 1.05, 1]}
        glassMaterial={structuralGlassMaterial}
      />
      <FrameProfile position={[-2.95, -1.66, 0]} scale={[0.06, 1.05, 0.12]} material={mullionMaterial} />
      <FrameProfile position={[2.95, -1.66, 0]} scale={[0.06, 1.05, 0.12]} material={mullionMaterial} />
      <FrameProfile position={[0, -1.66, 0]} scale={[0.06, 1.05, 0.12]} material={mullionMaterial} />

      {/* Left & Right Glass Wall Flanks */}
      <GlassPane
        position={[-3.1, 0, -0.02]}
        scale={[2.6, 2.16, 1]}
        glassMaterial={structuralGlassMaterial}
      />
      <GlassPane
        position={[3.1, 0, -0.02]}
        scale={[2.6, 2.16, 1]}
        glassMaterial={structuralGlassMaterial}
      />

      {/* Main Structural Vertical Mullions */}
      <FrameProfile position={[-4.42, 0, 0]} scale={[0.08, 4.48, 0.16]} material={mullionMaterial} />
      <FrameProfile position={[-1.76, 0, 0]} scale={[0.08, 4.48, 0.16]} material={mullionMaterial} />
      <FrameProfile position={[1.76, 0, 0]} scale={[0.08, 4.48, 0.16]} material={mullionMaterial} />
      <FrameProfile position={[4.42, 0, 0]} scale={[0.08, 4.48, 0.16]} material={mullionMaterial} />

      {/* Main Structural Horizontal Transoms */}
      <FrameProfile position={[0, 1.12, 0]} scale={[8.88, 0.07, 0.16]} material={mullionMaterial} />
      <FrameProfile position={[0, -1.12, 0]} scale={[8.88, 0.07, 0.16]} material={mullionMaterial} />

      {/* Spider Fittings */}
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

/* ─── Ornate Snowflake Medallion with Imperial Gold Gem Center ─── */

function SnowflakeRosette({ position, goldMaterial, gemMaterial }) {
  const armAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <group position={position}>
      {armAngles.map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <group key={i} rotation={[0, 0, rad]}>
            <mesh position={[0, 0.062, 0]}>
              <boxGeometry args={[0.009, 0.058, 0.010]} />
              <primitive object={goldMaterial} attach="material" />
            </mesh>
            <mesh position={[0, 0.095, 0]}>
              <boxGeometry args={[0.024, 0.008, 0.010]} />
              <primitive object={goldMaterial} attach="material" />
            </mesh>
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

      {/* Center Radiant Imperial Topaz Gold Jewel (Theme Matched) */}
      <mesh position={[0, 0, 0.018]}>
        <cylinderGeometry args={[0.028, 0.024, 0.014, 20]} />
        <primitive object={gemMaterial} attach="material" />
      </mesh>
      <mesh position={[0, 0, 0.024]}>
        <sphereGeometry args={[0.012, 16, 16]} />
        <meshBasicMaterial color="#fff3c4" />
      </mesh>
    </group>
  );
}

/* ─── Architectural Security & Decorative Gold Grille System ─── */

function DecorativeGrilleBars({ goldMaterial, gemMaterial }) {
  const upperY = 0.35;
  const lowerY = -0.35;

  return (
    <group position={[0, 0, 0.02]}>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 1.82, 16]} />
        <primitive object={goldMaterial} attach="material" />
      </mesh>
      <mesh position={[0, upperY, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.010, 0.010, 1.46, 16]} />
        <primitive object={goldMaterial} attach="material" />
      </mesh>
      <mesh position={[0, lowerY, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.010, 0.010, 1.46, 16]} />
        <primitive object={goldMaterial} attach="material" />
      </mesh>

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

      <SnowflakeRosette
        position={[0, upperY, 0.01]}
        goldMaterial={goldMaterial}
        gemMaterial={gemMaterial}
      />
      <SnowflakeRosette
        position={[0, lowerY, 0.01]}
        goldMaterial={goldMaterial}
        gemMaterial={gemMaterial}
      />
    </group>
  );
}

/* ─── Fixed Sash (Left Panel with Heritage Gold Grille) ─── */

function FixedSash({ position, frameMaterial, accentMaterial, sealMaterial, glassMaterial, gemMaterial }) {
  return (
    <group position={position}>
      <FrameProfile position={[0, 0.98, 0]} scale={[1.62, 0.065, 0.065]} material={frameMaterial} />
      <FrameProfile position={[0, -0.98, 0]} scale={[1.62, 0.065, 0.065]} material={frameMaterial} />
      <FrameProfile position={[-0.78, 0, 0]} scale={[0.065, 1.9, 0.065]} material={frameMaterial} />
      <FrameProfile position={[0.78, 0, 0]} scale={[0.05, 1.9, 0.075]} material={frameMaterial} />

      {/* Architectural Gold Pinstripe Inlay Trim */}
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

      {/* Smoked Bronze Reflective Double Glazed Panel */}
      <GlassPane position={[0, 0, 0]} scale={[1.47, 1.83, 1]} glassMaterial={glassMaterial} />

      <DecorativeGrilleBars goldMaterial={accentMaterial} gemMaterial={gemMaterial} />
    </group>
  );
}

/* ─── Sliding Sash (Right Panel with Spinning Tandem Rollers & Interactive Handle) ─── */

function SlidingSash({
  position,
  slideOffsetRef,
  onToggleSlide,
  frameMaterial,
  accentMaterial,
  sealMaterial,
  glassMaterial,
  gemMaterial,
  handleMaterial,
  trackMaterial,
}) {
  const sashRef = useRef();
  const handleGroupRef = useRef();
  const rollerRefs = useRef([]);
  const [hovered, setHovered] = useState(false);

  const rollerPositions = [-0.56, -0.44, 0.44, 0.56];
  const wheelRadius = 0.022;

  useFrame((_, rawDelta) => {
    if (!sashRef.current) return;
    const delta = Math.min(rawDelta, 0.05);
    const targetX = position[0] - slideOffsetRef.current * 1.44;
    const nextX = THREE.MathUtils.damp(sashRef.current.position.x, targetX, 6.0, delta);
    const velocity = Math.abs(nextX - sashRef.current.position.x);
    sashRef.current.position.x = nextX;

    // Spin tandem stainless steel carriage rollers proportionally to horizontal travel
    const travel = nextX - position[0];
    const wheelRot = -travel / wheelRadius;
    for (let i = 0; i < rollerRefs.current.length; i++) {
      if (rollerRefs.current[i]) {
        rollerRefs.current[i].rotation.z = wheelRot;
      }
    }

    // Subtle tactile tilt & scale response on sculpted handle when hovered or gliding
    if (handleGroupRef.current) {
      const targetScale = hovered ? 1.07 : 1.0;
      const s = THREE.MathUtils.damp(handleGroupRef.current.scale.x, targetScale, 10, delta);
      handleGroupRef.current.scale.set(s, s, s);
      const targetRotY = hovered ? -0.14 : velocity > 0.002 ? -0.06 : 0;
      handleGroupRef.current.rotation.y = THREE.MathUtils.damp(handleGroupRef.current.rotation.y, targetRotY, 10, delta);
    }
  });

  return (
    <group ref={sashRef} position={position}>
      {/* Outer Sash Frame */}
      <FrameProfile position={[0, 0.98, 0]} scale={[1.62, 0.065, 0.065]} material={frameMaterial} />
      <FrameProfile position={[0, -0.98, 0]} scale={[1.62, 0.065, 0.065]} material={frameMaterial} />
      <FrameProfile position={[-0.78, 0, 0]} scale={[0.05, 1.9, 0.075]} material={frameMaterial} />
      <FrameProfile position={[0.78, 0, 0]} scale={[0.065, 1.9, 0.065]} material={frameMaterial} />

      {/* Dual Tandem Stainless Steel Carriage Rollers */}
      {rollerPositions.map((rx, idx) => (
        <group key={rx} position={[rx, -1.022, 0]}>
          <mesh
            ref={(el) => {
              rollerRefs.current[idx] = el;
            }}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <cylinderGeometry args={[wheelRadius, wheelRadius, 0.016, 16]} />
            <primitive object={trackMaterial} attach="material" />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.022, 10]} />
            <primitive object={accentMaterial} attach="material" />
          </mesh>
        </group>
      ))}

      {/* Architectural Gold Pinstripe Inlay Trim */}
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

      {/* Smoked Bronze Reflective Double Glazed Panel */}
      <GlassPane position={[0, 0, 0]} scale={[1.47, 1.83, 1]} glassMaterial={glassMaterial} />

      <DecorativeGrilleBars goldMaterial={accentMaterial} gemMaterial={gemMaterial} />

      {/* Sculpted Bespoke Architectural Handle */}
      <group
        ref={handleGroupRef}
        position={[0.66, 0, 0.05]}
        onClick={(e) => {
          e.stopPropagation();
          onToggleSlide();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <RoundedBox
          position={[0, 0, 0.03]}
          args={[0.034, 0.48, 0.026]}
          radius={0.008}
          smoothness={4}
          material={handleMaterial}
        />
        <mesh position={[0, 0.24, 0.03]}>
          <boxGeometry args={[0.036, 0.02, 0.028]} />
          <primitive object={accentMaterial} attach="material" />
        </mesh>
        <mesh position={[0, -0.24, 0.03]}>
          <boxGeometry args={[0.036, 0.02, 0.028]} />
          <primitive object={accentMaterial} attach="material" />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <boxGeometry args={[0.036, 0.024, 0.028]} />
          <primitive object={accentMaterial} attach="material" />
        </mesh>
        <mesh position={[0, 0.17, 0.01]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.028, 16]} />
          <primitive object={accentMaterial} attach="material" />
        </mesh>
        <mesh position={[0, -0.17, 0.01]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.028, 16]} />
          <primitive object={accentMaterial} attach="material" />
        </mesh>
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
  slideOffsetRef,
  onToggleSlide,
  progressRef,
}) {
  const showcaseRef = useRef();

  const materials = useMemo(() => {
    const frameMat = new THREE.MeshStandardMaterial({
      color: activeFinish.color,
      metalness: activeFinish.metalness,
      roughness: activeFinish.roughness,
    });

    const handleMat = new THREE.MeshStandardMaterial({
      color: activeFinish.color,
      metalness: Math.min(1.0, activeFinish.metalness + 0.12),
      roughness: Math.max(0.12, activeFinish.roughness - 0.1),
    });

    const accentMat = new THREE.MeshStandardMaterial({
      color: '#d4b86a',
      metalness: 0.94,
      roughness: 0.16,
    });

    // Radiant Imperial Topaz Gold gemstone material matching the main site theme
    const gemMat = new THREE.MeshPhysicalMaterial({
      color: '#d4b86a',
      emissive: '#9e7f34',
      emissiveIntensity: 0.48,
      roughness: 0.12,
      metalness: 0.18,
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
      color: '#8c8a85',
      metalness: 0.9,
      roughness: 0.2,
    });

    const sealMat = new THREE.MeshStandardMaterial({
      color: '#08080a',
      roughness: 0.95,
      metalness: 0.05,
    });

    const windowGlassMat = new THREE.MeshPhysicalMaterial({
      color: '#342b22',
      transparent: true,
      opacity: 0.72,
      roughness: 0.03,
      metalness: 0.24,
      transmission: 0.78,
      ior: 1.56,
      reflectivity: 0.96,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
    });

    const structuralGlassMat = new THREE.MeshPhysicalMaterial({
      color: '#040405',
      transparent: true,
      opacity: 0.84,
      roughness: 0.7,
      metalness: 0.28,
      transmission: 0.22,
      ior: 1.55,
      reflectivity: 0.94,
      clearcoat: 0.85,
      clearcoatRoughness: 0.22,
    });

    return {
      frame: frameMat,
      handle: handleMat,
      accent: accentMat,
      gem: gemMat,
      beam: beamMat,
      track: trackMat,
      seal: sealMat,
      windowGlass: windowGlassMat,
      structuralGlass: structuralGlassMat,
    };
  }, [activeFinish]);

  // Subtle architectural breathing & gentle scroll-reactive yaw
  useFrame(({ clock }, rawDelta) => {
    if (!showcaseRef.current) return;
    const delta = Math.min(rawDelta, 0.05);
    const t = clock.getElapsedTime();
    const p = progressRef.current;

    const targetY = Math.sin(t * 0.65) * 0.015;
    const targetRotY = Math.sin(p * Math.PI) * -0.055;
    showcaseRef.current.position.y = THREE.MathUtils.damp(showcaseRef.current.position.y, targetY, 4, delta);
    showcaseRef.current.rotation.y = THREE.MathUtils.damp(showcaseRef.current.rotation.y, targetRotY, 4, delta);
  });

  return (
    <group ref={showcaseRef} position={[0, 0, 0]}>
      <Suspense fallback={null}>
        <PanoramicBackdrop />
      </Suspense>

      <GoldenDustMotes />

      <StructuralGlassWall
        mullionMaterial={materials.frame}
        structuralGlassMaterial={materials.structuralGlass}
        accentMaterial={materials.accent}
        floorCeilingMaterial={materials.beam}
      />

      {/* Architectural Golden Frame Perimeter Casing */}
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

      {/* Integrated Stepped Window Frame Profiles with Gold Reveal Lines */}
      <FrameProfile position={[0, 1.06, 0]} scale={[3.46, 0.065, 0.14]} material={materials.frame} />
      <mesh position={[0, 1.03, 0.068]}>
        <boxGeometry args={[3.38, 0.006, 0.01]} />
        <primitive object={materials.accent} attach="material" />
      </mesh>

      <FrameProfile position={[0, -1.06, 0]} scale={[3.46, 0.065, 0.14]} material={materials.frame} />
      <mesh position={[0, -1.03, 0.068]}>
        <boxGeometry args={[3.38, 0.006, 0.01]} />
        <primitive object={materials.accent} attach="material" />
      </mesh>

      <FrameProfile position={[-1.70, 0, 0]} scale={[0.065, 2.06, 0.14]} material={materials.frame} />
      <mesh position={[-1.67, 0, 0.068]}>
        <boxGeometry args={[0.006, 2.05, 0.01]} />
        <primitive object={materials.accent} attach="material" />
      </mesh>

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

      {/* Dual Precision Sliding Rails */}
      <mesh position={[0, -1.04, -0.035]}>
        <boxGeometry args={[3.36, 0.012, 0.016]} />
        <primitive object={materials.track} attach="material" />
      </mesh>
      <mesh position={[0, -1.04, 0.035]}>
        <boxGeometry args={[3.36, 0.012, 0.016]} />
        <primitive object={materials.track} attach="material" />
      </mesh>

      {/* Left Fixed Sash */}
      <FixedSash
        position={[-0.82, 0, -0.035]}
        frameMaterial={materials.frame}
        accentMaterial={materials.accent}
        sealMaterial={materials.seal}
        glassMaterial={materials.windowGlass}
        gemMaterial={materials.gem}
      />

      {/* Right Sliding Sash */}
      <SlidingSash
        position={[0.82, 0, 0.035]}
        slideOffsetRef={slideOffsetRef}
        onToggleSlide={onToggleSlide}
        frameMaterial={materials.frame}
        accentMaterial={materials.accent}
        sealMaterial={materials.seal}
        glassMaterial={materials.windowGlass}
        gemMaterial={materials.gem}
        handleMaterial={materials.handle}
        trackMaterial={materials.track}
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

/* ─── Choreographed Multi-Phase Camera Rig + Pointer Parallax ─── */

function CameraRig({ progressRef }) {
  const { camera, size, pointer } = useThree();
  const lookAtVec = useRef(new THREE.Vector3(0.4, 0, 0));

  useFrame(({ clock }, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const p = progressRef.current;
    const aspect = size.width / Math.max(1, size.height);
    const isMobile = aspect < 1.0;
    const t = clock.getElapsedTime();

    // Smoothstep easing across overall scroll
    const s = p * p * (3 - 2 * p);

    // Architectural curve: subtle 3/4 sweep during phase 1-2, settling into clean frontal frame for phase 3-4
    const arcSweep = Math.sin(p * Math.PI);

    const wideZ = aspect < 1.1 ? 6.6 : aspect < 1.4 ? 5.65 : 5.05;
    const zoomedZ = aspect < 1.1 ? 3.55 : aspect < 1.4 ? 2.85 : 2.3;
    const baseZ = THREE.MathUtils.lerp(wideZ, zoomedZ, s);

    const wideX = isMobile ? 0 : 1.05;
    const zoomedX = isMobile ? 0 : 0.36;
    const baseX = THREE.MathUtils.lerp(wideX, zoomedX, s) - (isMobile ? 0 : arcSweep * 0.28);

    const baseY = (isMobile ? 0.32 : THREE.MathUtils.lerp(0.14, -0.03, s)) + arcSweep * 0.1;

    // Gentle pointer parallax + ambient breathing so scene stays tactile when stationary
    const parallaxX = isMobile ? 0 : pointer.x * 0.18;
    const parallaxY = isMobile ? 0 : pointer.y * 0.1;
    const driftX = Math.sin(t * 0.45) * 0.035;
    const driftY = Math.cos(t * 0.38) * 0.02;

    const targetX = baseX + parallaxX + driftX;
    const targetY = baseY + parallaxY + driftY;
    const targetZ = baseZ;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 4.2, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 4.2, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 4.2, delta);

    const targetLookX = isMobile ? 0 : THREE.MathUtils.lerp(0.32, 0.25, s);
    const targetLookY = isMobile ? 0.28 : THREE.MathUtils.lerp(0.04, -0.02, s);
    lookAtVec.current.x = THREE.MathUtils.damp(lookAtVec.current.x, targetLookX, 4.5, delta);
    lookAtVec.current.y = THREE.MathUtils.damp(lookAtVec.current.y, targetLookY, 4.5, delta);

    camera.lookAt(lookAtVec.current);
  });

  return null;
}

/* ─── Dynamic Specular Glint Light + Scene Setup ─── */

function DynamicGlintLight({ progressRef }) {
  const lightRef = useRef();

  useFrame(({ clock }) => {
    if (!lightRef.current) return;
    const t = clock.getElapsedTime();
    const p = progressRef.current;
    // Sweeps across bronze & gold surfaces with scroll + gentle idle shimmer
    lightRef.current.position.x = Math.sin(p * Math.PI * 1.5 + t * 0.35) * 3.4;
    lightRef.current.position.y = 1.6 + Math.cos(t * 0.4) * 0.45;
  });

  return (
    <pointLight
      ref={lightRef}
      position={[2, 1.8, 2.6]}
      intensity={1.6}
      color="#f3e5ab"
      distance={8}
    />
  );
}

function Scene({ activeFinish, slideOffsetRef, onToggleSlide, progressRef }) {
  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 5, -4]} intensity={2.6} color="#ffecd2" />
      <directionalLight position={[-4, -1, -3]} intensity={1.1} color="#ffbe73" />
      <pointLight position={[0, 2.3, 1.2]} intensity={1.5} color="#fff6e8" distance={5} />
      <pointLight
        position={[0, 0, 3]}
        intensity={1.1}
        color={activeFinish.specular || '#ffffff'}
        distance={6}
      />

      <DynamicGlintLight progressRef={progressRef} />
      <CameraRig progressRef={progressRef} />

      <CompleteArchitecturalShowcase
        activeFinish={activeFinish}
        slideOffsetRef={slideOffsetRef}
        onToggleSlide={onToggleSlide}
        progressRef={progressRef}
      />

      {/* Procedural Studio & Warm Architectural Reflections (zero external HDR network fetch) */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#fff4db"
          scale={[10, 3, 1]}
          position={[0, 5, 3]}
          rotation={[Math.PI / 3, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#e5c46b"
          scale={[4, 8, 1]}
          position={[5, 1, 2]}
          rotation={[0, -Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color="#d8d4cc"
          scale={[4, 8, 1]}
          position={[-5, 1, 2]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.5}
          color="#f3e5ab"
          scale={5}
          position={[0, 0, -5]}
        />
      </Environment>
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
  const progressBarRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [manualOverride, setManualOverride] = useState(null); // null = auto scroll, true = force open, false = force closed
  const [isSlideOpen, setIsSlideOpen] = useState(false);

  const progressRef = useRef(0);
  const slideOffsetRef = useRef(0);
  const lastScrollProgress = useRef(0);
  const manualOverrideRef = useRef(null);
  const activeIndexRef = useRef(0);
  const isSlideOpenRef = useRef(false);

  const activeFinish = DARK_ARCHITECTURAL_BRONZE;

  useEffect(() => {
    manualOverrideRef.current = manualOverride;
  }, [manualOverride]);

  // Compute slide offset and discrete UI states without per-pixel React re-renders
  const syncAnimationTargets = (p, overrideVal) => {
    let target = 0;
    if (overrideVal === true) {
      target = 1.0;
    } else if (overrideVal === false) {
      target = 0.0;
    } else {
      const norm = Math.min(1.0, Math.max(0, (p - 0.06) / 0.72));
      target = norm * norm * (3 - 2 * norm);
    }
    slideOffsetRef.current = target;

    const openNow = overrideVal === true || (overrideVal === null && p > 0.12);
    if (openNow !== isSlideOpenRef.current) {
      isSlideOpenRef.current = openNow;
      setIsSlideOpen(openNow);
    }
  };

  useEffect(() => {
    syncAnimationTargets(progressRef.current, manualOverride);
  }, [manualOverride]);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;

      const p = rect.top > 0 ? 0 : Math.min(1, Math.max(0, -rect.top / totalScrollable));
      progressRef.current = p;

      // Update progress bar directly in DOM for 60/120fps butter-smooth feedback
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${(p * 100).toFixed(2)}%`;
      }

      // Clear manual override when user scrolls meaningfully
      let currentOverride = manualOverrideRef.current;
      if (currentOverride !== null && Math.abs(p - lastScrollProgress.current) > 0.08) {
        currentOverride = null;
        manualOverrideRef.current = null;
        setManualOverride(null);
      }
      lastScrollProgress.current = p;

      syncAnimationTargets(p, currentOverride);

      const nextIndex = Math.min(3, Math.floor(p * 4));
      if (nextIndex !== activeIndexRef.current) {
        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleSlide = () => {
    const currentlyOpen = manualOverride !== null ? manualOverride : slideOffsetRef.current > 0.4;
    setManualOverride(!currentlyOpen);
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

  const activeStep = storySteps[activeIndex];
  const activeSpec = engineeringSpecs[activeIndex];

  return (
    <section
      id="story-3d"
      ref={containerRef}
      style={{
        height: '400vh',
        position: 'relative',
        background: '#050505',
      }}
    >
      {/* Sticky Viewport Container */}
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
        {/* 3D WebGL Canvas */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 10 }}>
          <Canvas
            camera={{ position: [1.05, 0.14, 5.05], fov: 45 }}
            dpr={[1, 1.75]}
            style={{ width: '100%', height: '100%', background: '#050505' }}
            gl={{
              antialias: true,
              alpha: false,
              powerPreference: 'high-performance',
            }}
          >
            <Scene
              activeFinish={activeFinish}
              slideOffsetRef={slideOffsetRef}
              onToggleSlide={handleToggleSlide}
              progressRef={progressRef}
            />
          </Canvas>
        </div>

        {/* Left Narrative Dock */}
        <div className="story-narrative-dock">
          <div
            className="story-narrative-card"
            style={{
              padding: '2.4rem 2.6rem',
              borderRadius: '24px',
              background: 'rgba(10, 10, 12, 0.92)',
              backdropFilter: 'blur(30px)',
              WebkitBackdropFilter: 'blur(30px)',
              border: '1.5px solid rgba(212, 184, 106, 0.55)',
              borderLeft: '3px solid #d4b86a',
              boxShadow: '0 30px 60px rgba(0,0,0,0.85), 0 0 60px rgba(212,184,106,0.1)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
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

            {/* Stepper Pipeline: 01, 02, 03, 04 (Single Unified Phase Navigation) */}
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

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep.stepNum}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
              >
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
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Manual Slide Control (Bottom Center) */}
        <div className="story-controls-dock" style={{ zIndex: 40 }}>
          <button
            type="button"
            onClick={handleToggleSlide}
            style={{
              background: isSlideOpen
                ? 'linear-gradient(135deg, #d4b86a, #f3e5ab)'
                : 'rgba(10, 10, 12, 0.88)',
              color: isSlideOpen ? '#050505' : '#ffffff',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: isSlideOpen
                ? '1px solid #f3e5ab'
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
              boxShadow: isSlideOpen
                ? '0 6px 20px rgba(212,184,106,0.35)'
                : '0 10px 25px rgba(0,0,0,0.6)',
              transition: 'all 0.25s ease',
            }}
          >
            <span style={{ fontSize: '0.95rem' }}>
              {isSlideOpen ? '⟵' : '⟶'}
            </span>
            {isSlideOpen ? 'Slide Closed' : 'Slide Open'}
          </button>
        </div>

        {/* Lower Right Architectural Engineering Detail Card */}
        <div className="story-specs-dock">
          <div
            style={{
              padding: '1.3rem 1.6rem',
              borderRadius: '20px',
              background: 'rgba(10, 10, 12, 0.92)',
              backdropFilter: 'blur(30px)',
              WebkitBackdropFilter: 'blur(30px)',
              border: '1.5px solid rgba(212, 184, 106, 0.55)',
              borderLeft: '3px solid #d4b86a',
              boxShadow: '0 20px 40px rgba(0,0,0,0.85), 0 0 40px rgba(212,184,106,0.1)',
              transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
              textAlign: 'left',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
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

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
              >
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
                    {activeSpec.category}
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
                  {activeSpec.metric}
                </div>

                <p
                  style={{
                    fontSize: '0.84rem',
                    color: 'rgba(255, 255, 255, 0.75)',
                    lineHeight: 1.6,
                    margin: '0 0 0.75rem 0',
                  }}
                >
                  {activeSpec.detail}
                </p>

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
                  ✓ {activeSpec.badge}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Scroll Progress Bar at top of full-screen view */}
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
            ref={progressBarRef}
            style={{
              height: '100%',
              width: '0%',
              background: 'linear-gradient(90deg, #d4b86a, #f3e5ab)',
            }}
          />
        </div>
      </div>
    </section>
  );
}
