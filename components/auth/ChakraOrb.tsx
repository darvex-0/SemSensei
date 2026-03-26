"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, Float, Stars } from "@react-three/drei";
import * as THREE from "three";

function EnergyBall() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
            meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
        }
    });

    return (
        <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
            <mesh ref={meshRef} scale={2}>
                <sphereGeometry args={[1, 64, 64]} />
                <MeshDistortMaterial
                    color="#4299e1" // Chakra Blue
                    emissive="#2b6cb0"
                    emissiveIntensity={0.5}
                    roughness={0.1}
                    metalness={0.8}
                    distort={0.4} // Wobbly effect
                    speed={2}
                />
            </mesh>
        </Float>
    );
}

function Particles() {
    const pointsRef = useRef<THREE.Points>(null);

    useFrame((state) => {
        if (pointsRef.current) {
            pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
        }
    });

    return (
        <points ref={pointsRef}>
            <sphereGeometry args={[4, 100, 100]} />
            <pointsMaterial size={0.05} color="#63b3ed" transparent opacity={0.6} sizeAttenuation />
        </points>
    )
}

export default function ChakraOrb() {
    return (
        <div className="absolute inset-0 z-0">
            <Canvas camera={{ position: [0, 0, 5] }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1.5} color="#90cdf4" />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ed8936" />

                <EnergyBall />
                <Particles />
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            </Canvas>
        </div>
    );
}
