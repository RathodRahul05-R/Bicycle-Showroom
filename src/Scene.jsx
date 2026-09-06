import { Component, Suspense, useRef, useEffect, useMemo, forwardRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { useScrollCamera } from './useScrollCamera';
import DebugCameraPanel from './DebugCameraPanel';

const isDebugMode = () =>
  typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('debug') === 'true';

const TARGET_HEIGHT = 1.1;
const MODEL_OFFSET = [0, 0, 0];
const MODEL_SCALE = 1;

function ProceduralBike({ color = '#ef4444' }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.015;
    }
  });

  const frameMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(color),
        metalness: 0.85,
        roughness: 0.25,
      }),
    [color]
  );

  const darkMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#18181b',
        metalness: 0.6,
        roughness: 0.4,
      }),
    []
  );

  const tireMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#09090b',
        roughness: 0.9,
      }),
    []
  );

  const glowRimMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(color),
        emissive: new THREE.Color(color),
        emissiveIntensity: 0.7,
        metalness: 0.5,
        roughness: 0.3,
      }),
    [color]
  );

  return (
    <group ref={groupRef} position={[0, 0.42, 0]}>
      {/* Front Wheel */}
      <group position={[0.72, 0, 0]}>
        <mesh rotation={[0, Math.PI / 2, 0]} material={tireMat} castShadow>
          <torusGeometry args={[0.38, 0.04, 16, 48]} />
        </mesh>
        <mesh rotation={[0, Math.PI / 2, 0]} material={glowRimMat}>
          <torusGeometry args={[0.33, 0.015, 12, 36]} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} material={darkMat}>
          <cylinderGeometry args={[0.04, 0.04, 0.08, 16]} />
        </mesh>
      </group>

      {/* Rear Wheel */}
      <group position={[-0.72, 0, 0]}>
        <mesh rotation={[0, Math.PI / 2, 0]} material={tireMat} castShadow>
          <torusGeometry args={[0.38, 0.04, 16, 48]} />
        </mesh>
        <mesh rotation={[0, Math.PI / 2, 0]} material={glowRimMat}>
          <torusGeometry args={[0.33, 0.015, 12, 36]} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]} material={darkMat}>
          <cylinderGeometry args={[0.04, 0.04, 0.08, 16]} />
        </mesh>
      </group>

      {/* Down Tube */}
      <mesh
        position={[0.26, 0.22, 0]}
        rotation={[0, 0, -Math.atan2(0.44, 0.52)]}
        material={frameMat}
        castShadow
      >
        <cylinderGeometry args={[0.035, 0.04, 0.68, 16]} />
      </mesh>

      {/* Top Tube */}
      <mesh
        position={[0.14, 0.43, 0]}
        rotation={[0, 0, -Math.atan2(0.02, 0.78)]}
        material={frameMat}
        castShadow
      >
        <cylinderGeometry args={[0.028, 0.03, 0.78, 16]} />
      </mesh>

      {/* Seat Tube */}
      <mesh
        position={[-0.12, 0.21, 0]}
        rotation={[0, 0, Math.atan2(0.42, 0.24)]}
        material={frameMat}
        castShadow
      >
        <cylinderGeometry args={[0.03, 0.03, 0.48, 16]} />
      </mesh>

      {/* Chain Stays */}
      <mesh
        position={[-0.36, 0, 0]}
        rotation={[0, 0, Math.PI / 2]}
        material={frameMat}
        castShadow
      >
        <cylinderGeometry args={[0.02, 0.02, 0.72, 16]} />
      </mesh>

      {/* Seat Stays */}
      <mesh
        position={[-0.48, 0.21, 0]}
        rotation={[0, 0, -Math.atan2(0.42, 0.48)]}
        material={frameMat}
        castShadow
      >
        <cylinderGeometry args={[0.018, 0.018, 0.64, 16]} />
      </mesh>

      {/* Front Fork */}
      <mesh
        position={[0.63, 0.22, 0]}
        rotation={[0, 0, -Math.atan2(0.44, 0.18)]}
        material={darkMat}
        castShadow
      >
        <cylinderGeometry args={[0.025, 0.02, 0.48, 16]} />
      </mesh>

      {/* Handlebars */}
      <group position={[0.54, 0.47, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={darkMat} castShadow>
          <cylinderGeometry args={[0.018, 0.018, 0.5, 16]} />
        </mesh>
        <mesh position={[0, 0, 0.22]} rotation={[Math.PI / 2, 0, 0]} material={frameMat}>
          <cylinderGeometry args={[0.022, 0.022, 0.08, 16]} />
        </mesh>
        <mesh position={[0, 0, -0.22]} rotation={[Math.PI / 2, 0, 0]} material={frameMat}>
          <cylinderGeometry args={[0.022, 0.022, 0.08, 16]} />
        </mesh>
      </group>

      {/* Saddle */}
      <group position={[-0.24, 0.46, 0]}>
        <mesh material={darkMat} castShadow>
          <boxGeometry args={[0.22, 0.03, 0.1]} />
        </mesh>
      </group>

      {/* Bottom Bracket Hub */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]} material={darkMat}>
        <cylinderGeometry args={[0.045, 0.045, 0.12, 16]} />
      </mesh>
    </group>
  );
}

class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.warn("GLB model failed to load, displaying fast procedural 3D bike fallback:", error);
  }

  componentDidUpdate(prevProps) {
    if (prevProps.modelPath !== this.props.modelPath && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return <ProceduralBike color={this.props.color} />;
    }
    return this.props.children;
  }
}

const ALL_MODELS = [
  '/models/bike.glb',
  '/models/bike-vortex.glb',
  '/models/bike-spectra.glb',
];

// Eagerly preload all GLB models in parallel
ALL_MODELS.forEach((path) => {
  try {
    useGLTF.preload(path, true);
  } catch (err) {
    // Ignore preloader exceptions
  }
});

function SingleBikeModel({ modelPath, visible }) {
  const { scene } = useGLTF(modelPath, true);

  const preparedScene = useMemo(() => {
    const clone = scene.clone(true);
    clone.scale.set(1, 1, 1);
    clone.position.set(0, 0, 0);
    clone.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const height = size.y || 1;
    const scale = (TARGET_HEIGHT / height) * MODEL_SCALE;

    clone.scale.setScalar(scale);
    clone.position.set(
      -center.x * scale + MODEL_OFFSET[0],
      -box.min.y * scale + MODEL_OFFSET[1],
      -center.z * scale + MODEL_OFFSET[2]
    );

    clone.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });

    return clone;
  }, [scene]);

  return <primitive object={preparedScene} visible={visible} />;
}

function Bike({ modelPath }) {
  // If modelPath is custom, include it dynamically alongside ALL_MODELS
  const modelsToRender = useMemo(() => {
    return ALL_MODELS.includes(modelPath) ? ALL_MODELS : [...ALL_MODELS, modelPath];
  }, [modelPath]);

  return (
    <group>
      {modelsToRender.map((path) => (
        <SingleBikeModel
          key={path}
          modelPath={path}
          visible={path === modelPath}
        />
      ))}
    </group>
  );
}

function useRadialShadowTexture() {
  return useMemo(() => {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, 'rgba(0,0,0,0.85)');
    gradient.addColorStop(0.5, 'rgba(0,0,0,0.4)');
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    return new THREE.CanvasTexture(canvas);
  }, []);
}

function GroundShadow() {
  const texture = useRadialShadowTexture();
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
      <circleGeometry args={[1.5, 64]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

function CameraRig({ cameraState, debugMode }) {
  const camRef = useRef();
  const targetVec = useRef(new THREE.Vector3());

  useFrame(() => {
    if (!camRef.current) return;
    const { position, target, fov } = cameraState.current;

    const lerpFactor = debugMode ? 1 : 0.08;

    camRef.current.position.lerp(new THREE.Vector3(position[0], position[1], position[2]), lerpFactor);
    targetVec.current.lerp(new THREE.Vector3(...target), lerpFactor);
    camRef.current.lookAt(targetVec.current);

    if (Math.abs(camRef.current.fov - fov) > 0.01) {
      camRef.current.fov = THREE.MathUtils.lerp(camRef.current.fov, fov, lerpFactor);
      camRef.current.updateProjectionMatrix();
    }
  });

  return (
    <PerspectiveCamera
      ref={camRef}
      makeDefault
      position={cameraState.current.position}
      fov={cameraState.current.fov}
      near={0.1}
      far={100}
    />
  );
}

const Scene = forwardRef(function Scene({ modelPath = '/models/bike.glb', color = '#ef4444' }, ref) {
  const debugMode = isDebugMode();
  const cameraState = useScrollCamera(debugMode);

  return (
    <div ref={ref} style={{ position: 'fixed', inset: 0, zIndex: 2 }}>
      <Canvas
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 0.75,
        }}
        shadows
        style={{ width: '100%', height: '100%', background: 'transparent' }}
      >
        <fog attach="fog" args={['#000000', 9, 22]} />

        <CameraRig cameraState={cameraState} debugMode={debugMode} />
        {debugMode && <DebugCameraPanel cameraState={cameraState} />}

        <ambientLight intensity={0.3} />
        <directionalLight
          position={[4, 6, 4]}
          intensity={1.3}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-bias={-0.0005}
        />
        <directionalLight position={[-4, 1.5, -3]} intensity={0.4} />
        <directionalLight position={[-2, 3, -5]} intensity={0.6} color="#cfe0ff" />
        <directionalLight position={[0, 8, 0]} intensity={0.3} />

        <ModelErrorBoundary modelPath={modelPath} color={color}>
          <Suspense fallback={<ProceduralBike color={color} />}>
            <Bike modelPath={modelPath} />
          </Suspense>
        </ModelErrorBoundary>

        <Environment preset="studio" environmentIntensity={0.4} />
        <GroundShadow />
      </Canvas>
    </div>
  );
});

export default Scene;
