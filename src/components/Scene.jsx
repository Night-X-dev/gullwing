import { useRef, useEffect, useLayoutEffect } from 'react'
import { useGLTF, Environment, ContactShadows, OrbitControls, Center } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import gsap from 'gsap'

function Scene({ isVisionOpen }) {
  const { scene } = useGLTF('/model/test2.glb')
  const { camera, size } = useThree()
  const controlsRef = useRef()
  const isMobile = size.width < 768
  const responsiveScale = isMobile ? 0.55 : 0.8

  // High-performance control updates
  useFrame(() => {
    if (controlsRef.current) {
      controlsRef.current.update()
    }
  })

  // Synchronize initial state BEFORE first render to prevent "jump"
  useLayoutEffect(() => {
    if (controlsRef.current) {
      // Force Hero View focus point immediately
      controlsRef.current.target.set(-1.52, 0.92, 1.01)
      controlsRef.current.update()
    }
    // Force initial camera position
    camera.position.set(10.08, 6.19, 14.37)
  }, [])

  useEffect(() => {
    // Traverse the model to apply scene-level enhancements
    scene.traverse((node) => {
      if (node.isMesh) {
        // Essential shadow properties for ContactShadows
        node.castShadow = true
        node.receiveShadow = true
        
        if (node.material) {
          node.material.flatShading = false
          // Moderate environment intensity for stability and smoothness
          node.material.envMapIntensity = 1.25
          
          // Apply anisotropy once to textures for sharp details at angles
          if (node.material.map) node.material.map.anisotropy = 8
          if (node.material.metalnessMap) node.material.metalnessMap.anisotropy = 8
        }
      }
    })
  }, [scene])

  useEffect(() => {
    if (isVisionOpen) {
      // Vision Open - Rear perspective (User chosen)
      gsap.to(camera.position, {
        x: -7.18,
        y: 7.27,
        z: -19.41,
        duration: 3,
        ease: 'expo.inOut'
      })
      gsap.to(controlsRef.current.target, {
        x: 1.46,
        y: 0.94,
        z: -0.53,
        duration: 3,
        ease: 'expo.inOut'
      })
    } else {
      // Hero View - Front perspective (User chosen)
      // Only animate if not already near the target to avoid initialization "jumps"
      const dist = camera.position.distanceTo({ x: 10.08, y: 6.19, z: 14.37 })
      if (dist > 0.5) {
        gsap.to(camera.position, {
          x: 10.08,
          y: 6.19,
          z: 14.37,
          duration: 3,
          ease: 'expo.inOut'
        })
        gsap.to(controlsRef.current.target, {
          x: -1.52,
          y: 0.92,
          z: 1.01,
          duration: 3,
          ease: 'expo.inOut'
        })
      }
    }
  }, [isVisionOpen, camera])

  return (
    <>
      <Environment preset="city" intensity={1.5} />
      <ambientLight intensity={0.15} />
      
      {/* Heavy real-time shadows disabled for stability. Using ContactShadows instead. */}
      <spotLight position={[20, 20, 20]} angle={0.15} penumbra={1} intensity={1.5} castShadow={false} />
      
      <OrbitControls 
        ref={controlsRef}
        makeDefault 
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2}
        enableDamping={true}
        dampingFactor={0.06}
      />

      <Center top>
        <primitive 
          object={scene} 
          scale={responsiveScale}
        />
      </Center>

      {/* Lightweight contact shadows for floor contact and realism */}
      <ContactShadows 
        position={[0, -0.01, 0]} 
        opacity={0.7} 
        scale={30} // Increased scale to prevent sharp cutoff on long car body
        blur={3.5} // Softer blur for more natural transitions
        far={4} 
        resolution={128} // Kept low for performance stability
      />
    </>
  )
}

useGLTF.preload('/model/test2.glb')

export default Scene
