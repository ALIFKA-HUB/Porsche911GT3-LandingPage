"use client";

import { Canvas } from "@react-three/fiber";
import { useGLTF, Environment, ContactShadows, PerspectiveCamera } from "@react-three/drei";
import { Suspense, useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";

function Model({ url }: { url: string }) {
  try {
    const { scene } = useGLTF(url);
    
    useEffect(() => {
      scene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.castShadow = true;
          mesh.receiveShadow = true;
        }
      });
    }, [scene]);

    return <primitive object={scene} scale={1.5} position={[0, -0.5, 0]} />;
  } catch (e) {
    return (
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2, 1, 4]} />
        <meshStandardMaterial color="#333" />
      </mesh>
    );
  }
}

function CameraRig() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  
  useEffect(() => {
    if (!cameraRef.current) return;

    // Camera Waypoints synchronized with sections in page.tsx
    // These will be controlled via GSAP in the parent or here
    const waypoints = [
      { pos: [3, 1, 5], look: [0, 0, 0] },     // Hero
      { pos: [-2, 0.5, 3], look: [0, 0.5, 0] }, // Engine
      { pos: [0, 2, -4], look: [0, 0, 0] },    // Aero
      { pos: [0.5, 0.5, 0.2], look: [0, 0.5, -1] } // Cockpit
    ];

    // Scroll-based camera movement setup
    // This will be triggered by ScrollTrigger in page.tsx
    window.addEventListener("camera-move", (e: Event) => {
      const customEvent = e as CustomEvent;
      if (!customEvent.detail) return;
      const { index } = customEvent.detail;
      const target = waypoints[index];
      
      gsap.to(cameraRef.current!.position, {
        x: target.pos[0],
        y: target.pos[1],
        z: target.pos[2],
        duration: 2,
        ease: "power3.inOut"
      });
      
      // LookAt handling would be more complex, but simplified here
    });
  }, []);

  return <PerspectiveCamera ref={cameraRef} makeDefault position={[5, 2, 8]} fov={35} />;
}

export default function Scene3D() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas shadows dpr={[1, 2]}>
        <Suspense fallback={null}>
          <CameraRig />
          <ambientLight intensity={0.2} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          
          <Model url="/models/911-gt3.glb" />
          
          <ContactShadows 
            position={[0, -0.5, 0]} 
            opacity={0.4} 
            scale={10} 
            blur={2.5} 
            far={1} 
          />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
