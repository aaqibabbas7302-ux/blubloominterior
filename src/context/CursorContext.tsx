import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';

interface CursorContextType {
  cursorType: string;
  setCursorType: (type: string) => void;
}

const CursorContext = createContext<CursorContextType>({
  cursorType: 'default',
  setCursorType: () => {},
});

interface CursorProviderProps {
  children: ReactNode;
}

export const CursorProvider: React.FC<CursorProviderProps> = ({ children }) => {
  const [cursorType, setCursorType] = useState('default');
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const onMouseEnter = () => setVisible(true);
    const onMouseLeave = () => setVisible(false);

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  // Only show custom cursor on desktop
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

  if (isMobile) {
    return <>{children}</>;
  }

  return (
    <CursorContext.Provider value={{ cursorType, setCursorType }}>
      {children}
      <div 
        className={`custom-cursor cursor-dot ${!visible && 'opacity-0'}`}
        style={{ 
          transform: `translate(${position.x}px, ${position.y}px)`,
          opacity: visible ? 1 : 0
        }}
      />
      <div 
        className={`custom-cursor cursor-border ${!visible && 'opacity-0'} ${cursorType}`}
        style={{ 
          transform: `translate(${position.x}px, ${position.y}px)`,
          opacity: visible ? 1 : 0
        }}
      />
    </CursorContext.Provider>
  );
};

export const useCursor = () => useContext(CursorContext);