import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import * as THREE from "three";
import { Controls } from "../App";
import { useNPCSystem } from "../lib/stores/useNPCSystem";

export default function Player() {
  const playerRef = useRef<THREE.Mesh>(null);
  const { camera } = useThree();
  const position = useRef(new THREE.Vector3(0, 1, 0));
  const velocity = useRef(new THREE.Vector3());
  const [, getKeys] = useKeyboardControls<Controls>();
  const { recordPlayerAction, getPlayerPosition, setPlayerPosition } = useNPCSystem();

  useEffect(() => {
    // Initialize player position in NPC system
    setPlayerPosition(position.current);
  }, [setPlayerPosition]);

  useFrame((state, delta) => {
    if (!playerRef.current) return;

    const keys = getKeys();
    const speed = 5;
    const cameraOffset = new THREE.Vector3(0, 8, 12);

    // Handle movement
    const moveVector = new THREE.Vector3();
    
    if (keys.forward) {
      moveVector.z -= 1;
      recordPlayerAction('move_forward');
    }
    if (keys.backward) {
      moveVector.z += 1;
      recordPlayerAction('move_backward');
    }
    if (keys.leftward) {
      moveVector.x -= 1;
      recordPlayerAction('move_left');
    }
    if (keys.rightward) {
      moveVector.x += 1;
      recordPlayerAction('move_right');
    }

    // Normalize movement vector and apply speed
    if (moveVector.length() > 0) {
      moveVector.normalize().multiplyScalar(speed * delta);
      position.current.add(moveVector);
      
      // Keep player above ground
      position.current.y = Math.max(position.current.y, 1);
      
      // Update player position
      playerRef.current.position.copy(position.current);
      setPlayerPosition(position.current);
      
      // Update camera to follow player
      const cameraPosition = position.current.clone().add(cameraOffset);
      camera.position.lerp(cameraPosition, 2 * delta);
      camera.lookAt(position.current);
    }
  });

  return (
    <mesh ref={playerRef} position={[0, 1, 0]} castShadow>
      <boxGeometry args={[1, 2, 1]} />
      <meshLambertMaterial color="#4169E1" />
    </mesh>
  );
}
