"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, useGLTF, Stage, Environment } from "@react-three/drei";
import { Suspense } from "react";
import { easing } from "maath";

function Model() {
  const { scene } = useGLTF("/models/portal/scene.gltf");
  return <primitive object={scene} scale={1.5} />;
}

function Rig() {
  return useFrame((state, delta) => {
    // Ubah angka 7 di bawah ini. Semakin besar angkanya, semakin jauh kameranya (zoom out).
    // Coba ganti dengan 15, jika masih kurang jauh, coba 20.
    const jarakKameraZ = 50; // Atur jarak di sini agar rapi

    easing.damp3(
      state.camera.position,
      [state.mouse.x * 0.5, state.mouse.y * 0.5, jarakKameraZ], 
      0.5, // Kehalusan pergerakan
      delta
    );
    state.camera.lookAt(0, 0, 0);
  });
}

export default function ExperienceCanvas() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} gl={{ toneMappingExposure: 1.5 }}>
        <Suspense fallback={null}>
          <Environment preset="night" />
          <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
            <Stage intensity={0.5} contactShadow={false} environment="night">
              <Model />
            </Stage>
          </Float>
          <Rig />
          <OrbitControls enableZoom={false} />
        </Suspense>
      </Canvas>
    </div>
  );
}