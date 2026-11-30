import { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Leva } from 'leva';
import { Experience } from '../components/property/Experience';
import { Overlay } from '../components/property/Overlay';

function Property3D() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-ink-950">
      {loading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-ink-950">
          <p className="font-display text-lg font-medium tracking-wide text-accent sm:text-xl">
            Loading property…
          </p>
        </div>
      )}
      <Leva hidden />
      <Overlay />
      <Canvas shadows camera={{ position: [0, 0, 5], fov: 30 }}>
        <color attach="background" args={['#050810']} />
        <Experience />
      </Canvas>
    </div>
  );
}

export default Property3D;
