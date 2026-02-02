"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { Preload } from "@react-three/drei";
import { CalmFlowShader } from "./CalmFlowShader";

export default function Scene() {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
            <Canvas
                camera={{ position: [0, 0, 1] }}
                dpr={[1, 2]}
                gl={{ antialias: true, alpha: true }}
            >
                <Suspense fallback={null}>
                    <CalmFlowShader />
                    <Preload all />
                </Suspense>
            </Canvas>
        </div>
    );
}
