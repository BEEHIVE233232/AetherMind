import { Canvas } from "@react-three/fiber";
import { Suspense, useState } from "react";
import { KeyboardControls } from "@react-three/drei";
import "@fontsource/inter";
import Game from "./components/Game";
import DeveloperInterface from "./components/DeveloperInterface";
import { useAudio } from "./lib/stores/useAudio";

// Define control keys for the game
const controls = [
  { name: "forward", keys: ["KeyW", "ArrowUp"] },
  { name: "backward", keys: ["KeyS", "ArrowDown"] },
  { name: "leftward", keys: ["KeyA", "ArrowLeft"] },
  { name: "rightward", keys: ["KeyD", "ArrowRight"] },
  { name: "interact", keys: ["KeyE"] },
  { name: "openMenu", keys: ["Tab"] },
];

export type Controls = "forward" | "backward" | "leftward" | "rightward" | "interact" | "openMenu";

function App() {
  const [showDeveloperInterface, setShowDeveloperInterface] = useState(false);
  const { toggleMute } = useAudio();

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      <KeyboardControls map={controls}>
        <Game />
      </KeyboardControls>
      
      {/* Developer Interface Toggle */}
      <div style={{ 
        position: 'absolute', 
        top: '20px', 
        right: '20px', 
        zIndex: 1000,
        display: 'flex',
        gap: '10px'
      }}>
        <button
          onClick={() => setShowDeveloperInterface(!showDeveloperInterface)}
          style={{
            padding: '10px 20px',
            backgroundColor: '#4f46e5',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          {showDeveloperInterface ? 'Hide Dev Panel' : 'Show Dev Panel'}
        </button>
        
        <button
          onClick={toggleMute}
          style={{
            padding: '10px 20px',
            backgroundColor: '#059669',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          Toggle Sound
        </button>
      </div>

      {/* Developer Interface */}
      {showDeveloperInterface && (
        <DeveloperInterface onClose={() => setShowDeveloperInterface(false)} />
      )}
    </div>
  );
}

export default App;
