import { useState, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import Scene from './components/Scene'
import Overlay from './components/Overlay'

function App() {
  const [isVisionOpen, setIsVisionOpen] = useState(false)

  return (
    <div className="w-screen h-screen overflow-hidden relative bg-[#F7F7F6]">
      <Suspense fallback={
        <div className="absolute inset-0 flex items-center justify-center z-50 bg-[#F7F7F6] text-[#121212] font-light tracking-widest uppercase">
          Loading the Legend...
        </div>
      }>
        <Canvas
          dpr={[1, 2]} // Restored to stable standard
          gl={{ 
            antialias: true, 
            toneMappingExposure: 1.2,
            stencil: false,
            depth: true,
          }}
          camera={{ position: [10.08, 6.19, 14.37], fov: 35 }}
          className="absolute inset-0 z-0"
        >
          <Scene isVisionOpen={isVisionOpen} />
        </Canvas>
        
        <Overlay 
          isVisionOpen={isVisionOpen} 
          setIsVisionOpen={setIsVisionOpen} 
        />
      </Suspense>
    </div>
  )
}

export default App
