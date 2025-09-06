import { useState, useEffect, useRef } from "react";
import "@fontsource/inter";
import Game from "./components/Game";
import DeveloperInterface from "./components/DeveloperInterface";
import { useAudio } from "./lib/stores/useAudio";

export type Controls = "forward" | "backward" | "leftward" | "rightward" | "interact" | "openMenu";

// Create a global keyboard state
export const keyboardState = {
  forward: false,
  backward: false,
  leftward: false,
  rightward: false,
  interact: false,
  openMenu: false
};

function App() {
  const [showDeveloperInterface, setShowDeveloperInterface] = useState(false);
  const { toggleMute } = useAudio();
  const keyStateRef = useRef(keyboardState);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          keyStateRef.current.forward = true;
          break;
        case 'KeyS':
        case 'ArrowDown':
          keyStateRef.current.backward = true;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          keyStateRef.current.leftward = true;
          break;
        case 'KeyD':
        case 'ArrowRight':
          keyStateRef.current.rightward = true;
          break;
        case 'KeyE':
          keyStateRef.current.interact = true;
          break;
        case 'Tab':
          event.preventDefault();
          keyStateRef.current.openMenu = !keyStateRef.current.openMenu;
          break;
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          keyStateRef.current.forward = false;
          break;
        case 'KeyS':
        case 'ArrowDown':
          keyStateRef.current.backward = false;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          keyStateRef.current.leftward = false;
          break;
        case 'KeyD':
        case 'ArrowRight':
          keyStateRef.current.rightward = false;
          break;
        case 'KeyE':
          keyStateRef.current.interact = false;
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Make keyboard state globally accessible
  useEffect(() => {
    (window as any).getKeyboardState = () => keyStateRef.current;
  }, []);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      <Game />
      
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
