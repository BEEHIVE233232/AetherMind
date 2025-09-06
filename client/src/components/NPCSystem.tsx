import { useEffect } from "react";
import NPC from "./NPC";
import { useNPCSystem } from "../lib/stores/useNPCSystem";
import { npcConfigs } from "../data/npcConfigs";

export default function NPCSystem() {
  const { initializeNPCs, npcs } = useNPCSystem();

  useEffect(() => {
    initializeNPCs(npcConfigs);
  }, [initializeNPCs]);

  return (
    <>
      {npcs.map((npcData) => (
        <NPC
          key={npcData.id}
          config={npcData.config}
          position={npcData.position}
          id={npcData.id}
        />
      ))}
    </>
  );
}
