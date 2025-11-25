import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useMediaQuery } from 'react-responsive'
import { Room } from './Room'
import HeroLights from './HeroLights'

const HeroExperience = () => {
  const isTablet = useMediaQuery({ query: '(max-width: 1024px)' })
  const isMobile = useMediaQuery({ query: '(max-width: 768px)' })
  
  return (
    <Canvas 
      camera={{ position: [0, 2, 8], fov: 50 }}
      style={{ width: '100%', height: '100%', display: 'block', touchAction: 'none' }}
      gl={{ antialias: true, alpha: false }}
      dpr={[1, 2]}
      onCreated={({ gl }) => {
        gl.domElement.style.pointerEvents = 'auto'
      }}
    >
        <HeroLights />
      {/* Additional point light for window area */}
      <pointLight position={[-3, 4, 2]} intensity={0.4} color="#ffffff" />
      <Suspense fallback={null}>
        <OrbitControls 
          enablePan={false}
          enableZoom={!isTablet}
          enableRotate={true}
          enableDamping={true}
          dampingFactor={0.05}
          maxDistance={20}
          minDistance={4}
          maxPolarAngle={Math.PI}
          minPolarAngle={0}
          autoRotate={false}
          target={[0, 0, 0]}
          rotateSpeed={1}
        />
        <group 
        scale={isMobile ? 0.7 : 1} 
        position={ [0, -3.5, 0] }
        rotation={ [0, -Math.PI / 4, 0] }
        > 

         
        <Room  />
         </group>
      </Suspense>
    </Canvas>
  )
}

export default HeroExperience
