'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePitWallStore } from '@/store/usePitWallStore';

const aeroChassisVertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;

  void main() {
    vLocalPos = position;
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xyz;
    vec4 mvPosition = viewMatrix * worldPosition;
    vViewPosition = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const aeroChassisFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uScanZ;
  uniform vec3 uPrimaryAccent;
  uniform vec3 uSecondaryAccent;
  uniform float uXrayMix;

  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);

    // Studio key + rim directional lighting on forged carbon
    vec3 keyLightDir = normalize(vec3(0.55, 0.85, 0.45));
    vec3 backLightDir = normalize(vec3(-0.6, 0.35, -0.75));
    float diffKey = max(dot(normal, keyLightDir), 0.0);
    float diffBack = max(dot(normal, backLightDir), 0.0);

    // Specular clearcoat highlight
    vec3 halfVec = normalize(keyLightDir + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 48.0);

    // Grazing-angle Fresnel aerodynamic rim glow
    float fresnel = pow(1.0 - abs(dot(normal, viewDir)), 2.8);

    // Base dark forged carbon weave micro-pattern
    float weave = sin(vLocalPos.x * 95.0) * sin(vLocalPos.z * 95.0) * 0.018;
    vec3 carbonBase = vec3(0.035, 0.045, 0.068) + weave;
    carbonBase += vec3(0.09, 0.11, 0.15) * diffKey + vec3(0.04, 0.07, 0.11) * diffBack;
    carbonBase += vec3(0.55, 0.62, 0.72) * spec * 0.45;

    // Longitudinal LiDAR laser scan wave sweeping from nose (+2.6) to diffuser (-2.6)
    float distToScan = abs(vLocalPos.z - uScanZ);
    float scanCore = smoothstep(0.07, 0.0, distToScan);
    float scanBand = smoothstep(0.58, 0.0, distToScan);

    // 3D CAD contour cross-section lines revealed inside the LiDAR scan band
    float cadGridX = smoothstep(0.92, 0.99, abs(sin(vLocalPos.x * 26.0)));
    float cadGridY = smoothstep(0.92, 0.99, abs(sin(vLocalPos.y * 26.0)));
    float cadGridZ = smoothstep(0.93, 0.995, abs(sin(vLocalPos.z * 18.0)));
    float cadMesh = max(max(cadGridX, cadGridY), cadGridZ);

    vec3 fresnelCol = mix(uPrimaryAccent, uSecondaryAccent, clamp(vLocalPos.y * 1.4 + 0.4, 0.0, 1.0));
    vec3 col = carbonBase + fresnelCol * fresnel * 0.95;

    // Add CAD wireframe & LiDAR laser slice
    col += uSecondaryAccent * cadMesh * (scanBand * 0.85 + uXrayMix * 0.28);
    col += mix(uSecondaryAccent, uPrimaryAccent, 0.35) * scanCore * 1.65;

    gl_FragColor = vec4(col, 0.96);
  }
`;

interface WheelProps {
  position: [number, number, number];
  radius: number;
  width: number;
  isLeft: boolean;
  spinRef: React.MutableRefObject<number>;
  brakeHeatRef: React.MutableRefObject<number>;
}

function CompetitionWheel({
  position,
  radius,
  width,
  isLeft,
  spinRef,
  brakeHeatRef,
}: WheelProps) {
  const rotatingGroupRef = useRef<THREE.Group>(null);
  const brakeMatRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(() => {
    if (rotatingGroupRef.current) {
      rotatingGroupRef.current.rotation.x = spinRef.current;
    }
    if (brakeMatRef.current) {
      const heat = brakeHeatRef.current;
      brakeMatRef.current.emissiveIntensity = 0.25 + heat * 2.8;
    }
  });

  const hubSign = isLeft ? -1 : 1;

  return (
    <group position={position}>
      {/* Rotating Tire + Multi-spoke Rim + Telemetry Sidewall Ring */}
      <group ref={rotatingGroupRef}>
        {/* Slick Tire Cylinder */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[radius, radius, width, 36, 1]} />
          <meshStandardMaterial color="#0b0e14" roughness={0.68} metalness={0.22} />
        </mesh>

        {/* Outer Sidewall Papaya/Cyan Telemetry Arc */}
        <mesh
          position={[hubSign * (width * 0.502), 0, 0]}
          rotation={[0, hubSign > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
        >
          <ringGeometry args={[radius * 0.66, radius * 0.72, 36]} />
          <meshBasicMaterial color="#FF5500" side={THREE.DoubleSide} />
        </mesh>

        {/* Forged Center-Lock Wheel Rim */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[radius * 0.58, radius * 0.58, width * 0.92, 24]} />
          <meshStandardMaterial color="#151c28" roughness={0.3} metalness={0.85} />
        </mesh>

        {/* 6 Aero Rim Spokes for visible rotation */}
        {[0, 1, 2].map((idx) => (
          <mesh
            key={idx}
            position={[hubSign * (width * 0.44), 0, 0]}
            rotation={[(idx * Math.PI) / 3, 0, 0]}
          >
            <boxGeometry args={[0.025, radius * 1.1, 0.032]} />
            <meshStandardMaterial color="#2a3548" metalness={0.9} roughness={0.25} />
          </mesh>
        ))}
      </group>

      {/* Non-rotating Carbon-Ceramic Brake Rotor + Thermal Glow */}
      <mesh
        position={[-hubSign * (width * 0.22), 0, 0]}
        rotation={[0, 0, Math.PI / 2]}
      >
        <cylinderGeometry args={[radius * 0.48, radius * 0.48, 0.045, 28]} />
        <meshStandardMaterial
          ref={brakeMatRef}
          color="#241414"
          emissive="#FF3B00"
          emissiveIntensity={0.35}
          roughness={0.4}
          metalness={0.7}
        />
      </mesh>
    </group>
  );
}

export function AeroPrototypeCar() {
  const carGroupRef = useRef<THREE.Group>(null);
  const rainLightRef = useRef<THREE.MeshBasicMaterial>(null);
  const wheelSpinRef = useRef(0);
  const brakeHeatRef = useRef(0.18);

  const chassisMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: aeroChassisVertexShader,
        fragmentShader: aeroChassisFragmentShader,
        uniforms: {
          uTime: { value: 0 },
          uScanZ: { value: 2.5 },
          uPrimaryAccent: { value: new THREE.Color('#FF5500') },
          uSecondaryAccent: { value: new THREE.Color('#00F0FF') },
          uXrayMix: { value: 0.25 },
        },
        transparent: true,
      }),
    []
  );

  // Sculpted Halo Titanium Safety Tube Curve
  const haloGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.26, 0.26, -0.18),
      new THREE.Vector3(-0.22, 0.42, 0.22),
      new THREE.Vector3(0.0, 0.44, 0.48),
      new THREE.Vector3(0.22, 0.42, 0.22),
      new THREE.Vector3(0.26, 0.26, -0.18),
    ]);
    return new THREE.TubeGeometry(curve, 32, 0.024, 12, false);
  }, []);

  // Tapered Nose & Monocoque Extrusion Profile
  const noseGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.26, -0.12);
    shape.lineTo(0.26, -0.12);
    shape.lineTo(0.21, 0.19);
    shape.lineTo(-0.21, 0.19);
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 2.55,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 16,
      bevelSize: 0.04,
      bevelThickness: 0.05,
    });

    // Taper nose cone forward along +Z for genuine Formula open-wheel silhouette
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const z = pos.getZ(i); // 0 .. 2.55
      const t = THREE.MathUtils.clamp(z / 2.55, 0, 1);
      const widthScale = THREE.MathUtils.lerp(1.05, 0.34, Math.pow(t, 0.85));
      const heightScale = THREE.MathUtils.lerp(1.05, 0.38, Math.pow(t, 0.9));
      const noseDrop = -Math.pow(t, 1.7) * 0.19;

      pos.setX(i, pos.getX(i) * widthScale);
      pos.setY(i, pos.getY(i) * heightScale + noseDrop);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const store = usePitWallStore.getState();
    const elapsed = state.clock.elapsedTime;

    // Spin wheels proportionally to wind-tunnel airspeed + scroll velocity
    const virtualSpeedMs = 14.0 + (store.scrollVelocityKmh / 3.6) * 0.65;
    wheelSpinRef.current += (virtualSpeedMs / 0.33) * dt;

    // Thermal brake disc glow spikes under negative G-force braking or Jarama F4 analysis
    const isBraking = store.scrollGForce < -0.08;
    const isJaramaFocus =
      store.activeSector === 'sim-to-real' && store.activeTrackId === 'jarama';
    const targetHeat = isJaramaFocus
      ? 1.0
      : isBraking
        ? Math.min(1.0, Math.abs(store.scrollGForce) * 0.85)
        : 0.14;
    brakeHeatRef.current = THREE.MathUtils.damp(brakeHeatRef.current, targetHeat, 5.5, dt);

    // Subtle aerodynamic heave & pitch under load transfer
    if (carGroupRef.current) {
      const targetPitch = store.scrollGForce * -0.018;
      const idleHover = Math.sin(elapsed * 2.4) * 0.005;
      carGroupRef.current.rotation.x = THREE.MathUtils.damp(
        carGroupRef.current.rotation.x,
        targetPitch,
        6,
        dt
      );
      carGroupRef.current.position.y = idleHover;
    }

    // Update shared Custom GLSL LiDAR Scan Shader across all chassis components
    chassisMaterial.uniforms.uTime.value = elapsed;
    const cycle = (elapsed % 4.8) / 4.8;
    chassisMaterial.uniforms.uScanZ.value = THREE.MathUtils.lerp(2.8, -2.8, cycle);

    const targetXray =
      store.activeSector === 'telemetry' || store.activeSector === 'stack' ? 0.65 : 0.22;
    chassisMaterial.uniforms.uXrayMix.value = THREE.MathUtils.damp(
      chassisMaterial.uniforms.uXrayMix.value,
      targetXray,
      3.5,
      dt
    );

    // FIA rear rain/ERS harvesting pulsing LED
    if (rainLightRef.current) {
      const blink = Math.sin(elapsed * 14.0) > 0.15 ? 1.0 : 0.25;
      rainLightRef.current.opacity = blink;
    }
  });

  return (
    <group ref={carGroupRef} position={[0, 0, 0]}>
      {/* 1. GROUND-EFFECT CARBON UNDERFLOOR & REAR DIFFUSER */}
      <mesh position={[0, -0.39, -0.15]} material={chassisMaterial}>
        <boxGeometry args={[1.38, 0.035, 3.45]} />
      </mesh>

      {/* Diffuser Upswept Rear Ramp + Venturi Strakes */}
      <mesh position={[0, -0.31, -1.98]} rotation={[0.24, 0, 0]} material={chassisMaterial}>
        <boxGeometry args={[1.18, 0.03, 0.58]} />
      </mesh>

      {/* 2. SCULPTED MONOCOQUE & TAPERED NOSE CONE */}
      <mesh geometry={noseGeometry} position={[0, -0.08, -0.15]} material={chassisMaterial} />

      {/* Rear Engine Cover & Coke-Bottle Packaging */}
      <mesh position={[0, 0.04, -1.05]} rotation={[-0.08, 0, 0]} material={chassisMaterial}>
        <cylinderGeometry args={[0.16, 0.34, 1.75, 20]} />
      </mesh>

      {/* Airbox Roll-Hoop & Dorsal Shark Fin */}
      <mesh position={[0, 0.38, -0.42]} rotation={[-0.12, 0, 0]} material={chassisMaterial}>
        <boxGeometry args={[0.22, 0.36, 0.58]} />
      </mesh>
      <mesh position={[0, 0.42, -1.18]} material={chassisMaterial}>
        <boxGeometry args={[0.022, 0.34, 1.15]} />
      </mesh>

      {/* 3. VENTURI SIDEPODS (LEFT & RIGHT) */}
      {[-1, 1].map((side) => (
        <group key={side} position={[side * 0.44, -0.14, -0.52]}>
          <mesh rotation={[0, side * -0.09, 0]} material={chassisMaterial}>
            <boxGeometry args={[0.42, 0.34, 1.68]} />
          </mesh>
          {/* Sidepod Leading-Edge LiDAR Accent Rim */}
          <mesh position={[0, 0.02, 0.85]}>
            <boxGeometry args={[0.38, 0.26, 0.02]} />
            <meshBasicMaterial color="#00F0FF" transparent opacity={0.75} />
          </mesh>
        </group>
      ))}

      {/* 4. COCKPIT HELMET & TITANIUM HALO SAFETY ARCH */}
      <mesh position={[0, 0.24, 0.05]}>
        <sphereGeometry args={[0.145, 24, 24]} />
        <meshStandardMaterial color="#FF5500" metalness={0.65} roughness={0.2} />
      </mesh>
      {/* Mirrored Iridium Helmet Visor */}
      <mesh position={[0, 0.25, 0.14]} rotation={[0.15, 0, 0]}>
        <cylinderGeometry args={[0.148, 0.148, 0.075, 20, 1, true, -0.9, 1.8]} />
        <meshBasicMaterial color="#00F0FF" side={THREE.DoubleSide} />
      </mesh>

      <mesh geometry={haloGeometry}>
        <meshStandardMaterial color="#1b2332" metalness={0.92} roughness={0.18} />
      </mesh>
      {/* Halo Central Front Pillar */}
      <mesh position={[0, 0.30, 0.46]} rotation={[0.45, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.024, 0.30, 12]} />
        <meshStandardMaterial color="#1b2332" metalness={0.92} roughness={0.18} />
      </mesh>

      {/* 5. MULTI-ELEMENT FRONT WING ASSEMBLY (+Z) */}
      <group position={[0, -0.37, 2.22]}>
        {/* Mainplane */}
        <mesh rotation={[0.06, 0, 0]} material={chassisMaterial}>
          <boxGeometry args={[1.82, 0.028, 0.34]} />
        </mesh>
        {/* Upper Cascade Flap */}
        <mesh position={[0, 0.055, -0.12]} rotation={[0.22, 0, 0]} material={chassisMaterial}>
          <boxGeometry args={[1.74, 0.02, 0.20]} />
        </mesh>
        {/* Glowing Papaya Leading Edge Laser Strip */}
        <mesh position={[0, -0.005, 0.175]}>
          <boxGeometry args={[1.80, 0.012, 0.015]} />
          <meshBasicMaterial color="#FF5500" />
        </mesh>
        {/* Curved Front Wing Endplates */}
        {[-1, 1].map((side) => (
          <mesh key={side} position={[side * 0.91, 0.08, -0.02]} material={chassisMaterial}>
            <boxGeometry args={[0.026, 0.24, 0.44]} />
          </mesh>
        ))}
      </group>

      {/* 6. SWAN-NECK DRS REAR WING ASSEMBLY (-Z) */}
      <group position={[0, 0.38, -2.12]}>
        {/* Mainplane */}
        <mesh rotation={[0.14, 0, 0]} material={chassisMaterial}>
          <boxGeometry args={[1.08, 0.028, 0.28]} />
        </mesh>
        {/* High-Angle DRS Flap */}
        <mesh position={[0, 0.11, -0.11]} rotation={[0.42, 0, 0]} material={chassisMaterial}>
          <boxGeometry args={[1.06, 0.022, 0.18]} />
        </mesh>
        {/* LiDAR Cyan Trailing Edge Strip */}
        <mesh position={[0, 0.15, -0.18]}>
          <boxGeometry args={[1.06, 0.012, 0.015]} />
          <meshBasicMaterial color="#00F0FF" />
        </mesh>
        {/* Rear Wing Endplates */}
        {[-1, 1].map((side) => (
          <mesh key={side} position={[side * 0.54, -0.08, -0.03]} material={chassisMaterial}>
            <boxGeometry args={[0.026, 0.56, 0.42]} />
          </mesh>
        ))}
        {/* Twin Swan-Neck Pylons */}
        {[-0.12, 0.12].map((px) => (
          <mesh key={px} position={[px, -0.26, 0.12]} rotation={[-0.22, 0, 0]}>
            <boxGeometry args={[0.02, 0.52, 0.09]} />
            <meshStandardMaterial color="#141a24" metalness={0.85} roughness={0.25} />
          </mesh>
        ))}
      </group>

      {/* FIA Rear Crash Structure + Pulsing Rain/ERS Telemetry Beacon */}
      <mesh position={[0, -0.22, -2.32]}>
        <boxGeometry args={[0.12, 0.15, 0.22]} />
        <meshStandardMaterial color="#0d1118" />
      </mesh>
      <mesh position={[0, -0.22, -2.44]}>
        <boxGeometry args={[0.065, 0.095, 0.02]} />
        <meshBasicMaterial
          ref={rainLightRef}
          color="#FF2A55"
          transparent
          opacity={0.95}
        />
      </mesh>

      {/* 7. DOUBLE-WISHBONE CARBON SUSPENSION ARMS */}
      {[-1, 1].map((side) => (
        <group key={`susp-${side}`}>
          {/* Front Upper & Lower Wishbones + Pushrod */}
          <mesh position={[side * 0.52, -0.12, 1.48]} rotation={[0, 0, side * -0.08]}>
            <boxGeometry args={[0.68, 0.018, 0.035]} />
            <meshStandardMaterial color="#18202c" metalness={0.85} roughness={0.3} />
          </mesh>
          <mesh position={[side * 0.52, -0.29, 1.48]} rotation={[0, 0, side * 0.04]}>
            <boxGeometry args={[0.68, 0.018, 0.04]} />
            <meshStandardMaterial color="#18202c" metalness={0.85} roughness={0.3} />
          </mesh>
          <mesh position={[side * 0.48, -0.08, 1.48]} rotation={[0, 0, side * -0.46]}>
            <cylinderGeometry args={[0.012, 0.012, 0.72, 8]} />
            <meshStandardMaterial color="#FF5500" metalness={0.7} roughness={0.3} />
          </mesh>

          {/* Rear Wishbones */}
          <mesh position={[side * 0.54, -0.11, -1.52]} rotation={[0, 0, side * -0.06]}>
            <boxGeometry args={[0.72, 0.02, 0.04]} />
            <meshStandardMaterial color="#18202c" metalness={0.85} roughness={0.3} />
          </mesh>
          <mesh position={[side * 0.54, -0.28, -1.52]} rotation={[0, 0, side * 0.03]}>
            <boxGeometry args={[0.72, 0.02, 0.045]} />
            <meshStandardMaterial color="#18202c" metalness={0.85} roughness={0.3} />
          </mesh>
        </group>
      ))}

      {/* 8. FOUR ROTATING COMPETITION WHEELS & THERMAL BRAKE ROTORS */}
      <CompetitionWheel
        position={[-0.88, -0.19, 1.48]}
        radius={0.33}
        width={0.30}
        isLeft={true}
        spinRef={wheelSpinRef}
        brakeHeatRef={brakeHeatRef}
      />
      <CompetitionWheel
        position={[0.88, -0.19, 1.48]}
        radius={0.33}
        width={0.30}
        isLeft={false}
        spinRef={wheelSpinRef}
        brakeHeatRef={brakeHeatRef}
      />
      <CompetitionWheel
        position={[-0.92, -0.18, -1.52]}
        radius={0.34}
        width={0.38}
        isLeft={true}
        spinRef={wheelSpinRef}
        brakeHeatRef={brakeHeatRef}
      />
      <CompetitionWheel
        position={[0.92, -0.18, -1.52]}
        radius={0.34}
        width={0.38}
        isLeft={false}
        spinRef={wheelSpinRef}
        brakeHeatRef={brakeHeatRef}
      />
    </group>
  );
}
