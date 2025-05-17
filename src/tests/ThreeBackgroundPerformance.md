# ThreeBackground Performance Testing

## WebGL Context Issues in Automated Testing

When testing ThreeBackground in automated environments like Playwright or other headless browsers, you may encounter WebGL context issues such as "Context Lost" errors. This is because:

1. Headless browsers might not have proper WebGL support
2. The Three.js renderer might not initialize correctly in certain environments
3. Resources may be limited in CI/CD environments

## Recommendations for Performance Testing

### 1. Create a Test-Friendly Version

For automated testing, consider creating a simplified version of the ThreeBackground component that doesn't rely on WebGL:

```tsx
// TestThreeBackground.tsx
import React from 'react';

interface ThreeBackgroundProps {
  color?: string;
}

const TestThreeBackground: React.FC<ThreeBackgroundProps> = ({ color = '#030314' }) => {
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
      <div className="text-white opacity-50">ThreeBackground Mock</div>
    </div>
  );
};

export default TestThreeBackground;
```

### 2. Manual Performance Metrics

For actual performance testing of ThreeBackground, use manual testing with browser tools:

1. **FPS Monitoring**:
   - Use Chrome DevTools Performance tab to monitor frame rate
   - Record metrics while interacting with the particles

2. **Memory Usage**:
   - Monitor memory consumption in Chrome DevTools Memory tab
   - Check for memory leaks by navigating away and back to the component

3. **CPU Usage**:
   - Use the Performance Monitor in Chrome DevTools
   - Check CPU usage during interaction with the component

### 3. Performance Benchmarks

Record these metrics under different conditions:

| Test Case | Target FPS | Actual FPS | Memory Usage | CPU Usage |
|-----------|------------|------------|--------------|-----------|
| Initial load | 60 | ? | ? | ? |
| Mouse interaction | 60 | ? | ? | ? |
| After 5 minutes | 60 | ? | ? | ? |
| Mobile device | 30+ | ? | ? | ? |

### 4. Optimization Techniques

If performance issues are detected, consider these optimizations:

1. **Reduce Particle Count**:
   - Lower the `count` variable in MovingParticles component
   - Dynamically adjust based on device capability

2. **Simplify Shaders**:
   - Use simpler material types
   - Reduce bloom effect intensity or remove entirely on low-end devices

3. **View Frustum**:
   - Ensure particles outside the view are not being rendered
   - Adjust camera settings for optimal performance

4. **Device Detection**:
   - Implement device capability detection
   - Serve a simplified version for lower-end devices

## Using Chrome DevTools for Performance Analysis

1. Open Chrome DevTools (F12)
2. Go to the Performance tab
3. Click Record
4. Interact with the ThreeBackground for 10-20 seconds
5. Stop recording
6. Analyze the results, looking for:
   - Frame rate drops
   - Long tasks
   - High memory consumption

Note that performance will vary significantly between devices, so test on multiple device types for comprehensive results. 