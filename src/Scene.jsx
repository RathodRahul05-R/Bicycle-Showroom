import {
  Component,
  Suspense,
  useRef,
  useEffect,
  useLayoutEffect,
  useState,
  useMemo,
  useCallback,
  forwardRef,
} from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF, Environment, Lightformer, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { useScrollCamera } from './useScrollCamera';
import DebugCameraPanel from './DebugCameraPanel';
import {
  initLoadingManagerSync,
  extendLoaderWithProgress,
  markSceneCompiled,
  markLoadError,
} from './loadingTracker';

const DRACO_PATH = '/draco/';
const HERO_MODEL_PATH = '/models/bike.glb';

initLoadingManagerSync();
useGLTF.setDecoderPath(DRACO_PATH);
useGLTF.preload(HERO_MODEL_PATH, DRACO_PATH, true, extendLoaderWithProgress);

const isDebugMode = () =>
  typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('debug') === 'true';

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return isMobile;
}

const TARGET_HEIGHT = 1.1;
const MODEL_OFFSET = [0, 0, 0];
const MODEL_SCALE = 1;

class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.warn('GLB model failed to load:', error);
    if (this.props.onError) {
      this.props.onError(error);
    }
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function BikeVariant({
  modelPath,
  isPrimary,
  isActive,
  castShadow,
  onPrimaryReady,
  transitionRef,
}) {
  const { scene } = useGLTF(modelPath, DRACO_PATH, true, extendLoaderWithProgress);
  const { gl, scene: threeScene, camera } = useThree();
  const groupRef = useRef(null);
  const warmedRef = useRef(false);
  const animState = useRef({
    scale: isActive ? 1 : 0.78,
    rotY: 0,
    posX: 0,
  });

  useLayoutEffect(() => {
    scene.scale.set(1, 1, 1);
    scene.position.set(0, 0, 0);
    scene.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const height = size.y || 1;
    const scale = (TARGET_HEIGHT / height) * MODEL_SCALE;

    scene.scale.setScalar(scale);
    scene.position.set(
      -center.x * scale + MODEL_OFFSET[0],
      -box.min.y * scale + MODEL_OFFSET[1],
      -center.z * scale + MODEL_OFFSET[2]
    );

    scene.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = castShadow;
        obj.receiveShadow = castShadow;
      }
    });
  }, [scene, castShadow]);

  useEffect(() => {
    if (warmedRef.current) return;
    let cancelled = false;
    let raf1 = 0;
    let raf2 = 0;

    if (isPrimary) {
      // Compile hero shaders immediately and signal ready after first committed frame
      gl.compile(threeScene, camera);
      raf1 = requestAnimationFrame(() => {
        if (cancelled) return;
        raf2 = requestAnimationFrame(() => {
          if (cancelled) return;
          warmedRef.current = true;
          markSceneCompiled();
          if (onPrimaryReady) onPrimaryReady();
        });
      });
    } else {
      // Pre-upload secondary model textures and compile shaders asynchronously during idle time
      scene.traverse((obj) => {
        if (obj.isMesh && obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((mat) => {
            ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'emissiveMap'].forEach(
              (key) => {
                if (mat[key] && typeof gl.initTexture === 'function') {
                  gl.initTexture(mat[key]);
                }
              }
            );
          });
        }
      });

      const targetObj = groupRef.current || scene;
      gl.compile(targetObj, camera, threeScene);
      warmedRef.current = true;
    }

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [isPrimary, scene, gl, threeScene, camera, onPrimaryReady]);

  useFrame((_, rawDelta) => {
    const group = groupRef.current;
    if (!group) return;

    const delta = Math.min(rawDelta, 0.05);
    const anim = animState.current;
    const tState = transitionRef?.current;

    const targetScale = isActive ? (tState ? tState.scale : 1) : 0.78;
    const targetRotY = isActive ? (tState ? tState.rotY : 0) : 0;
    const targetPosX = isActive ? (tState ? tState.xOffset : 0) : 0;

    anim.scale = THREE.MathUtils.damp(anim.scale, targetScale, 14, delta);
    anim.rotY = THREE.MathUtils.damp(anim.rotY, targetRotY, 14, delta);
    anim.posX = THREE.MathUtils.damp(anim.posX, targetPosX, 14, delta);

    group.scale.setScalar(anim.scale);
    group.rotation.y = anim.rotY;
    group.position.x = anim.posX;

    // Keep inactive models mounted in the scene graph with zero draw calls once scaled down
    group.visible = isActive || anim.scale > 0.805;
  });

  return (
    <group ref={groupRef} visible={isActive}>
      <primitive object={scene} />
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
  const tmpPos = useRef(new THREE.Vector3());
  const tmpTarget = useRef(new THREE.Vector3());

  useFrame((_, rawDelta) => {
    if (!camRef.current) return;
    const { position, target, fov } = cameraState.current;
    const delta = Math.min(rawDelta, 0.05);
    const lerpFactor = debugMode ? 1 : 1 - Math.exp(-5 * delta);

    tmpPos.current.set(position[0], position[1], position[2]);
    tmpTarget.current.set(target[0], target[1], target[2]);

    camRef.current.position.lerp(tmpPos.current, lerpFactor);
    targetVec.current.lerp(tmpTarget.current, lerpFactor);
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

const Scene = forwardRef(function Scene(
  { bikes, activeIndex = 0, modelPath = HERO_MODEL_PATH, transitionRef },
  ref
) {
  const debugMode = isDebugMode();
  const isMobile = useIsMobile();
  const cameraState = useScrollCamera(debugMode);
  const [isCanvasReady, setIsCanvasReady] = useState(false);
  const [showPoster, setShowPoster] = useState(true);

  const modelList = useMemo(() => {
    if (Array.isArray(bikes) && bikes.length > 0) {
      return bikes.map((b) => b.model);
    }
    return [modelPath];
  }, [bikes, modelPath]);

  // Mount only the primary hero model (index 0) on initial load; mount secondary variants
  // once idle or explicitly selected, and keep them mounted permanently thereafter.
  const [mountedIndices, setMountedIndices] = useState(() => [0]);

  useEffect(() => {
    setMountedIndices((prev) => (prev.includes(activeIndex) ? prev : [...prev, activeIndex]));
  }, [activeIndex]);

  const handlePrimaryReady = useCallback(() => {
    setIsCanvasReady(true);
  }, []);

  useEffect(() => {
    if (!isCanvasReady) return;
    const fadeTimer = setTimeout(() => setShowPoster(false), 550);

    // Preload and mount secondary variants staggered during browser idle time
    const idleHandles = [];
    const timerHandles = [];
    const scheduleIdle =
      typeof window !== 'undefined' && typeof window.requestIdleCallback === 'function'
        ? (cb, delay) => {
            const t = setTimeout(() => {
              const id = window.requestIdleCallback(cb, { timeout: 2500 });
              idleHandles.push(id);
            }, delay);
            timerHandles.push(t);
          }
        : (cb, delay) => {
            const t = setTimeout(cb, delay);
            timerHandles.push(t);
          };

    modelList.forEach((path, idx) => {
      if (idx === 0) return;
      scheduleIdle(() => {
        try {
          useGLTF.preload(path, DRACO_PATH, true, extendLoaderWithProgress);
        } catch {
          // Non-fatal background preload failure
        }
        setMountedIndices((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
      }, idx * 900);
    });

    return () => {
      clearTimeout(fadeTimer);
      timerHandles.forEach((t) => clearTimeout(t));
      if (typeof window !== 'undefined' && typeof window.cancelIdleCallback === 'function') {
        idleHandles.forEach((id) => window.cancelIdleCallback(id));
      }
    };
  }, [isCanvasReady, modelList]);

  return (
    <div ref={ref} style={{ position: 'fixed', inset: 0, zIndex: 2, overflow: 'hidden' }}>
      {showPoster && (
        <img
          src="/images/hero-ridge.webp"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            height: '100%',
            width: 'auto',
            maxWidth: 'none',
            pointerEvents: 'none',
            userSelect: 'none',
            zIndex: 1,
          }}
        />
      )}

      <div
        data-canvas-ready={isCanvasReady ? 'true' : 'false'}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 2,
          opacity: isCanvasReady ? 1 : 0,
          transition: 'opacity 500ms ease-out',
        }}
      >
        <Canvas
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 0.75,
          }}
          shadows={!isMobile}
          style={{ width: '100%', height: '100%', background: 'transparent' }}
        >
          <fog attach="fog" args={['#000000', 9, 22]} />

          <CameraRig cameraState={cameraState} debugMode={debugMode} />
          {debugMode && <DebugCameraPanel cameraState={cameraState} />}

          <ambientLight intensity={0.3} />
          <directionalLight
            position={[4, 6, 4]}
            intensity={1.3}
            castShadow={!isMobile}
            shadow-mapSize={isMobile ? [512, 512] : [2048, 2048]}
            shadow-bias={-0.0005}
          />
          <directionalLight position={[-4, 1.5, -3]} intensity={0.4} />
          <directionalLight position={[-2, 3, -5]} intensity={0.6} color="#cfe0ff" />
          <directionalLight position={[0, 8, 0]} intensity={0.3} />

          {mountedIndices.map((idx) => {
            const path = modelList[idx];
            if (!path) return null;
            return (
              <ModelErrorBoundary key={path} onError={idx === 0 ? markLoadError : undefined}>
                <Suspense fallback={null}>
                  <BikeVariant
                    modelPath={path}
                    isPrimary={idx === 0}
                    isActive={idx === activeIndex}
                    castShadow={!isMobile}
                    onPrimaryReady={idx === 0 ? handlePrimaryReady : undefined}
                    transitionRef={transitionRef}
                  />
                </Suspense>
              </ModelErrorBoundary>
            );
          })}

          {/* Local procedural studio environment — avoids external HDRI network stalls */}
          <Environment resolution={isMobile ? 128 : 256} frames={1} environmentIntensity={0.4}>
            <Lightformer
              form="rect"
              intensity={2}
              position={[0, 5, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[10, 10, 1]}
              color="#ffffff"
            />
            <Lightformer
              form="rect"
              intensity={1.4}
              position={[5, 2, 4]}
              target={[0, 0.5, 0]}
              scale={[6, 4, 1]}
              color="#fff5ea"
            />
            <Lightformer
              form="rect"
              intensity={1.1}
              position={[-5, 2, -4]}
              target={[0, 0.5, 0]}
              scale={[6, 4, 1]}
              color="#dbeafe"
            />
            <Lightformer
              form="ring"
              intensity={0.8}
              position={[0, -3, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              scale={8}
              color="#404040"
            />
          </Environment>
          <GroundShadow />
        </Canvas>
      </div>
    </div>
  );
});

export default Scene;
