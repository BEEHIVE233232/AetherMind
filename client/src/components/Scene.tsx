import { useTexture } from "@react-three/drei";
import Player from "./Player";
import * as THREE from "three";

export default function Scene() {
  const grassTexture = useTexture("/textures/grass.png");
  
  // Configure texture repeat
  grassTexture.wrapS = grassTexture.wrapT = THREE.RepeatWrapping;
  grassTexture.repeat.set(10, 10);

  return (
    <>
      {/* Ground plane */}
      <mesh receiveShadow position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshLambertMaterial map={grassTexture} />
      </mesh>

      {/* Some environment objects */}
      <mesh position={[10, 1, 5]} castShadow>
        <boxGeometry args={[2, 2, 2]} />
        <meshLambertMaterial color="#8B4513" />
      </mesh>

      <mesh position={[-8, 1, -3]} castShadow>
        <boxGeometry args={[1.5, 3, 1.5]} />
        <meshLambertMaterial color="#228B22" />
      </mesh>

      <mesh position={[0, 1, -15]} castShadow>
        <boxGeometry args={[4, 2, 1]} />
        <meshLambertMaterial color="#696969" />
      </mesh>

      <Player />
    </>
  );
}
