import { Suspense } from "react";
import Scene from "./Scene";
import GameUI from "./GameUI";
import NPCSystem from "./NPCSystem";

export default function Game() {
  return (
    <>
      {/* 2D Game Area */}
      <div style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        backgroundColor: '#2d5a27', // Dark green grass-like background
        overflow: 'hidden',
        imageRendering: 'pixelated' // Enable pixel-perfect rendering
      }}>
        {/* Pixel art background pattern */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: `
            radial-gradient(circle at 25% 25%, #3d6a32 0%, transparent 50%),
            radial-gradient(circle at 75% 75%, #4a7d3a 0%, transparent 50%),
            radial-gradient(circle at 50% 100%, #2d5a27 0%, transparent 50%)
          `,
          backgroundSize: '40px 40px',
          opacity: 0.6
        }} />

        <Suspense fallback={null}>
          <Scene />
          <NPCSystem />
        </Suspense>
      </div>
      
      <GameUI />
    </>
  );
}
