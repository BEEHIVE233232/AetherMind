import { useRef, useEffect, useState } from "react";
import { useNPCSystem } from "../lib/stores/useNPCSystem";

export default function Player() {
  const [position, setPosition] = useState({ x: 400, y: 300 }); // Screen coordinates
  const { recordPlayerAction, setPlayerPosition } = useNPCSystem();
  const animationRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    // Initialize player position in NPC system (convert to game world coordinates)
    const worldPos = { x: (position.x - 400) / 50, y: 1, z: (position.y - 300) / 50 };
    setPlayerPosition(worldPos as any);
  }, [position, setPlayerPosition]);

  useEffect(() => {
    const animate = (currentTime: number) => {
      const deltaTime = (currentTime - lastTimeRef.current) / 1000;
      lastTimeRef.current = currentTime;

      // Get keyboard state from global
      const keys = (window as any).getKeyboardState?.() || {};
      const speed = 150; // pixels per second

      let newX = position.x;
      let newY = position.y;
      let moved = false;
      
      if (keys.forward) {
        newY -= speed * deltaTime;
        recordPlayerAction('move_forward');
        moved = true;
      }
      if (keys.backward) {
        newY += speed * deltaTime;
        recordPlayerAction('move_backward');
        moved = true;
      }
      if (keys.leftward) {
        newX -= speed * deltaTime;
        recordPlayerAction('move_left');
        moved = true;
      }
      if (keys.rightward) {
        newX += speed * deltaTime;
        recordPlayerAction('move_right');
        moved = true;
      }

      // Keep player within bounds
      const bounds = { left: 20, right: window.innerWidth - 20, top: 20, bottom: window.innerHeight - 20 };
      newX = Math.max(bounds.left, Math.min(bounds.right, newX));
      newY = Math.max(bounds.top, Math.min(bounds.bottom, newY));

      if (moved && (newX !== position.x || newY !== position.y)) {
        setPosition({ x: newX, y: newY });
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [position, recordPlayerAction]);

  return (
    <div style={{
      position: 'absolute',
      left: `${position.x}px`,
      top: `${position.y}px`,
      width: '24px',
      height: '24px',
      transform: 'translate(-50%, -50%)',
      zIndex: 100
    }}>
      {/* Player sprite - pixel art character */}
      <div style={{
        width: '24px',
        height: '24px',
        backgroundColor: '#4169E1',
        imageRendering: 'pixelated',
        borderRadius: '2px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
        position: 'relative'
      }}>
        {/* Simple face */}
        <div style={{
          position: 'absolute',
          top: '4px',
          left: '6px',
          width: '3px',
          height: '3px',
          backgroundColor: 'white',
          borderRadius: '50%'
        }} />
        <div style={{
          position: 'absolute',
          top: '4px',
          right: '6px',
          width: '3px',
          height: '3px',
          backgroundColor: 'white',
          borderRadius: '50%'
        }} />
        {/* Body accent */}
        <div style={{
          position: 'absolute',
          top: '12px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '8px',
          height: '4px',
          backgroundColor: '#1e40af',
          borderRadius: '1px'
        }} />
      </div>
    </div>
  );
}
