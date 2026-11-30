'use client';

import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { usePitWallStore } from '@/store/usePitWallStore';

/**
 * 8-Station Catmull-Rom 3D Camera Spline synchronized to Pit-Wall chapters:
 * 0.00 -> Act 01 Hero (Front-right 3/4 Aero Wind-Tunnel showcase, car framed right of copy)
 * 0.16 -> Act 02 About (Sweeping cockpit/monocoque side inspection)
 * 0.34 -> Act 03 Sim-to-Real (Elevated 3/4 aero & brake-disc thermal angle)
 * 0.50 -> Act 04 Telemetry Lab (Low rear-quarter diffuser & vortex wake chase)
 * 0.66 -> Act 05 Experience (Isometric telemetry-to-pipeline perspective)
 * 0.80 -> Act 06 Tech Stack (High CAD technical blueprint angle)
 * 0.90 -> Act 07 Achievements (Dramatic low endurance night-stint silhouette)
 * 1.00 -> Act 08 Contact (Calm Pit-Wall garage stance)
 */
export function SplineCameraRig() {
  const { size } = useThree();
  const smoothScrollRef = useRef(0);
  const smoothLookRef = useRef(new THREE.Vector3(0, 0.1, 0));
  const targetVec = useMemo(() => new THREE.Vector3(), []);
  const posVec = useMemo(() => new THREE.Vector3(), []);

  const { positionCurve, targetCurve } = useMemo(() => {
    const isNarrow = size.width < 960;
    // On desktop, offset target slightly left so the 3D car sits majestically on the right-center stage
    const xBias = isNarrow ? 0.0 : -1.15;

    const posPoints = [
      new THREE.Vector3(3.85, 1.28, 4.85),   // 0.00 Hero: dramatic 3/4 nose & front wing
      new THREE.Vector3(4.55, 1.05, 0.65),   // 0.16 About: side profile monocoque & halo
      new THREE.Vector3(3.25, 2.55, 2.95),   // 0.34 Sim-to-Real: overhead aero & front-left brake
      new THREE.Vector3(2.55, 1.12, -4.65),  // 0.50 Telemetry Lab: rear wing & diffuser wake chase
      new THREE.Vector3(-3.65, 2.35, -2.45), // 0.66 Experience: left-rear isometric data view
      new THREE.Vector3(0.25, 5.35, 1.85),   // 0.80 Stack: top-down CAD engineering blueprint
      new THREE.Vector3(-3.35, 0.72, 4.35),  // 0.90 Achievements: low Daytona night-stint hero
      new THREE.Vector3(3.15, 1.45, 4.95),   // 1.00 Contact: Pit-Wall comms stance
    ];

    const lookPoints = [
      new THREE.Vector3(xBias, 0.08, 0.35),        // Hero
      new THREE.Vector3(xBias * 0.6, 0.15, -0.1),  // About
      new THREE.Vector3(xBias * 0.35, -0.05, 0.5), // Sim-to-Real
      new THREE.Vector3(xBias * 0.4, 0.22, -0.8),  // Telemetry Lab
      new THREE.Vector3(0.35, 0.25, 0.0),          // Experience
      new THREE.Vector3(0.0, 0.0, 0.0),            // Stack
      new THREE.Vector3(0.25, 0.12, 0.45),         // Achievements
      new THREE.Vector3(xBias * 0.5, 0.1, 0.2),    // Contact
    ];

    return {
      positionCurve: new THREE.CatmullRomCurve3(posPoints, false, 'catmullrom', 0.5),
      targetCurve: new THREE.CatmullRomCurve3(lookPoints, false, 'catmullrom', 0.5),
    };
  }, [size.width]);

  useFrame((state, delta) => {
    const store = usePitWallStore.getState();
    const clampedDelta = Math.min(delta, 0.05);

    // Smoothly damp scroll progress along the 3D spline
    smoothScrollRef.current = THREE.MathUtils.damp(
      smoothScrollRef.current,
      store.scrollProgress,
      4.2,
      clampedDelta
    );

    const t = THREE.MathUtils.clamp(smoothScrollRef.current, 0, 1);

    positionCurve.getPointAt(t, posVec);
    targetCurve.getPointAt(t, targetVec);

    // Subtle physical mouse parallax in camera space
    const px = state.pointer.x * 0.38;
    const py = state.pointer.y * 0.22;

    posVec.x += px;
    posVec.y += py;

    state.camera.position.lerp(posVec, 1 - Math.exp(-6.5 * clampedDelta));
    smoothLookRef.current.lerp(targetVec, 1 - Math.exp(-7.5 * clampedDelta));
    state.camera.lookAt(smoothLookRef.current);

    // Dynamic aerodynamic speed-warp FOV (42 deg idle -> up to 49 deg at 300+ km/h scroll)
    if (state.camera instanceof THREE.PerspectiveCamera) {
      const speedRatio = THREE.MathUtils.clamp(store.scrollVelocityKmh / 320, 0, 1);
      const targetFov = 42 + speedRatio * 7.0;
      if (Math.abs(state.camera.fov - targetFov) > 0.02) {
        state.camera.fov = THREE.MathUtils.damp(
          state.camera.fov,
          targetFov,
          5.0,
          clampedDelta
        );
        state.camera.updateProjectionMatrix();
      }
    }
  });

  return null;
}
