import React, { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame, Canvas } from '@react-three/fiber';
import { useInView } from 'react-intersection-observer';

interface ThreeBackgroundProps {
  color?: string;
  enablePostProcessing?: boolean;
}

const MovingParticles: React.FC = () => {
  const particles = useRef<THREE.Points>(null);
  const count = 3000;
  const radius = 15;
  
  // Create particle positions in a circular grid with depth
  const particlePositions = new Float32Array(count * 3);
  const particleSizes = new Float32Array(count);
  const colors = new Float32Array(count * 3);
  
  for (let i = 0; i < count; i++) {
    // Create a grid with some randomness
    const i3 = i * 3;
    const angle = Math.random() * Math.PI * 2;
    const distance = (0.2 + Math.random() * 0.8) * radius;
    
    particlePositions[i3] = Math.cos(angle) * distance;
    particlePositions[i3 + 1] = (Math.random() - 0.5) * 10;
    particlePositions[i3 + 2] = Math.sin(angle) * distance - 5; // Move particles back
    
    // Random particle sizes between 0.01 and 0.07
    particleSizes[i] = 0.01 + Math.random() * 0.06;
    
    // Gradient colors between blue and teal
    const mixFactor = Math.random();
    // Blue color (R, G, B)
    const color1 = [0.2, 0.4, 1.0]; 
    // Teal color (R, G, B)
    const color2 = [0.0, 0.8, 0.7]; 
    
    colors[i3] = color1[0] * (1 - mixFactor) + color2[0] * mixFactor;
    colors[i3 + 1] = color1[1] * (1 - mixFactor) + color2[1] * mixFactor;
    colors[i3 + 2] = color1[2] * (1 - mixFactor) + color2[2] * mixFactor;
  }

  useFrame(({ clock, mouse }) => {
    if (!particles.current) return;
    
    const elapsedTime = clock.getElapsedTime();
    
    // Animate particles
    const positions = particles.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      
      // Create wave-like movement
      positions[i3 + 1] = particlePositions[i3 + 1] + Math.sin(elapsedTime * 0.2 + particlePositions[i3] * 0.5) * 0.3;
      
      // Subtle rotation around y-axis
      const x = positions[i3];
      const z = positions[i3 + 2];
      const angle = elapsedTime * 0.05;
      
      positions[i3] = x * Math.cos(angle) - z * Math.sin(angle);
      positions[i3 + 2] = x * Math.sin(angle) + z * Math.cos(angle);
      
      // Mouse interaction - subtle attraction to mouse position
      const mouseX = (mouse.x * 0.5 + 0.5) * 10 - 5;
      const mouseY = (mouse.y * 0.5 + 0.5) * 10 - 5;
      
      positions[i3] += (mouseX - positions[i3]) * 0.002;
      positions[i3 + 1] += (mouseY - positions[i3 + 1]) * 0.002;
    }
    
    particles.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={particles}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          itemSize={3}
          array={particlePositions}
        />
        <bufferAttribute 
          attach="attributes-color"
          count={count}
          itemSize={3}
          array={colors}
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.04}
        sizeAttenuation={true}
        transparent={true}
        opacity={0.7}
        depthWrite={false}
        vertexColors={true}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// Grid lines to create a tech/grid effect
const GridLines: React.FC = () => {
  const gridSize = 20;
  const gridDivisions = 20;
  const gridColor = new THREE.Color(0x1a3c7c);
  
  return (
    <group position={[0, -4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <gridHelper 
        args={[gridSize, gridDivisions, gridColor, gridColor]} 
        position={[0, 0, 0]}
        rotation={[0, 0, 0]}
      />
    </group>
  );
};

// Scene content
const SceneContent: React.FC = () => {
  // We need to disable post-processing completely to avoid errors
  // Post-processing is causing WebGL context loss
  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={0.2} />
      <MovingParticles />
      <GridLines />
      
      {/* Post-processing disabled to prevent WebGL context errors */}
    </>
  );
};

// Fallback component for when WebGL fails
const FallbackBackground: React.FC<{color: string}> = ({ color }) => {
  return (
    <div 
      className="absolute inset-0 -z-10" 
      style={{ 
        background: color,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      {/* Mock particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-primary opacity-30"
            style={{
              width: `${Math.random() * 8 + 2}px`,
              height: `${Math.random() * 8 + 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: `translate(-50%, -50%)`,
            }}
          />
        ))}
      </div>

      {/* Mock grid lines */}
      <div className="absolute bottom-0 w-full h-px bg-primary opacity-20" />
      <div className="absolute bottom-20 w-full h-px bg-primary opacity-10" />
    </div>
  );
};

const ThreeBackground: React.FC<ThreeBackgroundProps> = ({ 
  color = '#030314',
  // enablePostProcessing parameter is intentionally not destructured as it's no longer used
}) => {
  const { ref, inView } = useInView({
    threshold: 0,
    triggerOnce: false
  });
  
  const [hasWebGLError, setHasWebGLError] = useState(false);
  
  // Check for WebGL support
  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const hasWebGL = !!(
        window.WebGLRenderingContext && 
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
      );
      setHasWebGLError(!hasWebGL);
    } catch (e) {
      console.error("WebGL initialization error:", e);
      setHasWebGLError(true);
    }
  }, []);
  
  // If WebGL is not supported or there was an error, render the fallback
  if (hasWebGLError) {
    return <FallbackBackground color={color} />;
  }
  
  return (
    <div ref={ref} className="absolute inset-0 -z-10">
      {inView && (
        <Canvas
          camera={{ position: [0, 0, 10], fov: 45 }}
          dpr={[1, 2]} // Optimize performance with device pixel ratio
          style={{ background: color }}
          onCreated={({ gl }) => {
            // Add context lost handler
            gl.domElement.addEventListener('webglcontextlost', (event) => {
              event.preventDefault(); // Prevent default to allow WebGL context restoration
              console.warn('WebGL context lost, switching to fallback');
              setHasWebGLError(true);
            });
            
            // Add context restored handler
            gl.domElement.addEventListener('webglcontextrestored', () => {
              console.log('WebGL context restored');
              setHasWebGLError(false);
            });
          }}
        >
          <fogExp2 color={new THREE.Color(color)} density={0.03} />
          <SceneContent />
        </Canvas>
      )}
    </div>
  );
};

export default ThreeBackground;