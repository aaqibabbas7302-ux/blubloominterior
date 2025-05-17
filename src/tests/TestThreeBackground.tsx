import React from 'react';

/**
 * Test-friendly version of ThreeBackground that doesn't use WebGL
 * This can be used for automated testing where WebGL support might be limited
 */
interface ThreeBackgroundProps {
  color?: string;
}

const TestThreeBackground: React.FC<ThreeBackgroundProps> = ({ color = '#030314' }) => {
  return (
    <div 
      className="absolute inset-0 -z-10" 
      data-testid="three-background-mock"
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
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-accent opacity-30"
            style={{
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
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
      <div className="absolute bottom-40 w-full h-px bg-primary opacity-5" />

      {/* Label for testing purposes */}
      <div className="text-white text-xs opacity-30">ThreeBackground Mock</div>
    </div>
  );
};

export default TestThreeBackground; 