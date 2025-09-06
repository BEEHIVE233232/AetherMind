import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import Scene from "./Scene";
import GameUI from "./GameUI";
import NPCSystem from "./NPCSystem";

export default function Game() {
  return (
    <>
      <Canvas
        shadows
        camera={{
          position: [0, 8, 12],
          fov: 45,
          near: 0.1,
          far: 1000
        }}
        gl={{
          antialias: true,
          powerPreference: "default"
        }}
      >
        <color attach="background" args={["#87CEEB"]} />
        
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />

        <Suspense fallback={null}>
          <Scene />
          <NPCSystem />
        </Suspense>
      </Canvas>
      
      <GameUI />
    </>
  );
}
