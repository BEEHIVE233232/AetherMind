import { useRef, useEffect, useState } from "react";
import { useNPCSystem } from "../lib/stores/useNPCSystem";

export default function Player() {
  const [position, setPosition] = useState({ x: 400, y: 300 }); // Screen coordinates
  const [direction, setDirection] = useState('down'); // down, up, left, right
  const [isMoving, setIsMoving] = useState(false);
  const [animationFrame, setAnimationFrame] = useState(0);
  const { recordPlayerAction, setPlayerPosition } = useNPCSystem();
  const animationRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);
  const frameTimeRef = useRef<number>(0);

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
      let newDirection = direction;
      
      if (keys.forward) {
        newY -= speed * deltaTime;
        newDirection = 'up';
        recordPlayerAction('move_forward');
        moved = true;
      }
      if (keys.backward) {
        newY += speed * deltaTime;
        newDirection = 'down';
        recordPlayerAction('move_backward');
        moved = true;
      }
      if (keys.leftward) {
        newX -= speed * deltaTime;
        newDirection = 'left';
        recordPlayerAction('move_left');
        moved = true;
      }
      if (keys.rightward) {
        newX += speed * deltaTime;
        newDirection = 'right';
        recordPlayerAction('move_right');
        moved = true;
      }

      // Update animation
      if (moved) {
        setDirection(newDirection);
        setIsMoving(true);
        
        // Update animation frame every 200ms
        frameTimeRef.current += deltaTime * 1000;
        if (frameTimeRef.current > 200) {
          setAnimationFrame(prev => (prev + 1) % 3); // 3 walking frames
          frameTimeRef.current = 0;
        }
      } else {
        setIsMoving(false);
        setAnimationFrame(0); // Idle frame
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

  // Calculate sprite position based on direction and animation frame
  const getSpritePosition = () => {
    const spriteSize = 32; // Each sprite is roughly 32x32 pixels
    const spritesPerRow = 7;
    
    let row = 0;
    let col = animationFrame;
    
    switch (direction) {
      case 'down':
        row = 0; // First row for downward facing
        break;
      case 'left': 
        row = 1; // Second row for leftward facing
        break;
      case 'right':
        row = 2; // Third row for rightward facing  
        break;
      case 'up':
        row = 3; // Fourth row for upward facing
        break;
    }
    
    return {
      backgroundPosition: `-${col * spriteSize}px -${row * spriteSize}px`
    };
  };

  return (
    <div style={{
      position: 'absolute',
      left: `${position.x}px`,
      top: `${position.y}px`,
      width: '32px',
      height: '32px',
      transform: 'translate(-50%, -50%)',
      zIndex: 100
    }}>
      {/* Player sprite using sprite sheet */}
      <div style={{
        width: '32px',
        height: '32px',
        backgroundImage: 'url(/sprites/player-spritesheet.jpg)',
        backgroundSize: '224px 128px', // 7 sprites * 32px width, 4 sprites * 32px height
        imageRendering: 'pixelated',
        ...getSpritePosition(),
        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))'
      }} />
    </div>
  );
}
