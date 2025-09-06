import Player from "./Player";

export default function Scene() {
  return (
    <>
      {/* Environment objects as 2D pixel art */}
      
      {/* Tree-like object */}
      <div style={{
        position: 'absolute',
        left: '60%',
        top: '35%',
        width: '32px',
        height: '32px',
        backgroundColor: '#8B4513',
        imageRendering: 'pixelated',
        borderRadius: '2px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
        zIndex: 10
      }}>
        {/* Tree crown */}
        <div style={{
          position: 'absolute',
          top: '-16px',
          left: '-8px',
          width: '48px',
          height: '32px',
          backgroundColor: '#228B22',
          borderRadius: '50%',
          imageRendering: 'pixelated'
        }} />
      </div>

      {/* Rock-like object */}
      <div style={{
        position: 'absolute',
        left: '25%',
        top: '60%',
        width: '24px',
        height: '16px',
        backgroundColor: '#696969',
        imageRendering: 'pixelated',
        borderRadius: '4px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.4)',
        zIndex: 10
      }} />

      {/* House-like structure */}
      <div style={{
        position: 'absolute',
        left: '50%',
        top: '15%',
        width: '48px',
        height: '32px',
        backgroundColor: '#8B4513',
        imageRendering: 'pixelated',
        borderRadius: '2px',
        boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
        zIndex: 10
      }}>
        {/* Roof */}
        <div style={{
          position: 'absolute',
          top: '-16px',
          left: '-4px',
          width: 0,
          height: 0,
          borderLeft: '28px solid transparent',
          borderRight: '28px solid transparent',
          borderBottom: '20px solid #654321'
        }} />
        {/* Door */}
        <div style={{
          position: 'absolute',
          bottom: '0px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '12px',
          height: '20px',
          backgroundColor: '#4a4a4a',
          borderRadius: '6px 6px 0 0'
        }} />
      </div>

      <Player />
    </>
  );
}
