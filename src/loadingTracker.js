import * as THREE from 'three';

const HERO_MODEL_TOKEN = '/models/bike.glb';
const FALLBACK_HERO_GLB_BYTES = 4045580;

const state = {
  itemsLoaded: 0,
  itemsTotal: 0,
  managerLoaded: false,
  downloadProgress: 0, // 0..1 for the primary Ridge GLB only
  sceneCompiled: false,
  hasError: false,
};

const listeners = new Set();
let patchedManager = false;

function isHeroModelUrl(url) {
  return typeof url === 'string' && url.endsWith(HERO_MODEL_TOKEN);
}

function computePercent() {
  if (state.sceneCompiled || state.hasError) {
    return 100;
  }

  // Weight hero GLB download progress (0..75%) + DefaultLoadingManager items (0..18%).
  // Reserve 93..100% for Ridge gl.compile + first frame commit.
  const downloadPart = state.downloadProgress * 75;
  const itemRatio =
    state.itemsTotal > 0 ? Math.min(1, state.itemsLoaded / state.itemsTotal) : 0;
  const itemPart = state.managerLoaded ? 18 : itemRatio * 18;

  const raw = Math.round(downloadPart + itemPart);
  return Math.min(95, Math.max(0, raw));
}

function notify() {
  const snapshot = getLoadingSnapshot();
  listeners.forEach((fn) => fn(snapshot));
}

export function initLoadingManagerSync() {
  if (patchedManager) return;
  patchedManager = true;

  const manager = THREE.DefaultLoadingManager;
  const prevOnStart = manager.onStart;
  const prevOnProgress = manager.onProgress;
  const prevOnLoad = manager.onLoad;
  const prevOnError = manager.onError;

  manager.onStart = (url, itemsLoaded, itemsTotal) => {
    // Ignore background secondary model loads once hero is compiled
    if (!state.sceneCompiled) {
      state.itemsLoaded = itemsLoaded;
      state.itemsTotal = itemsTotal;
      state.managerLoaded = false;
      notify();
    }
    if (prevOnStart) prevOnStart(url, itemsLoaded, itemsTotal);
  };

  manager.onProgress = (url, itemsLoaded, itemsTotal) => {
    if (!state.sceneCompiled) {
      state.itemsLoaded = itemsLoaded;
      state.itemsTotal = itemsTotal;
      notify();
    }
    if (prevOnProgress) prevOnProgress(url, itemsLoaded, itemsTotal);
  };

  manager.onLoad = () => {
    if (!state.sceneCompiled) {
      state.managerLoaded = true;
      notify();
    }
    if (prevOnLoad) prevOnLoad();
  };

  manager.onError = (url) => {
    if (isHeroModelUrl(url)) {
      state.hasError = true;
      notify();
    }
    if (prevOnError) prevOnError(url);
  };
}

export function extendLoaderWithProgress(loader) {
  initLoadingManagerSync();
  if (loader.__surgeProgressPatched) return;
  loader.__surgeProgressPatched = true;

  const origLoad = loader.load.bind(loader);
  loader.load = (url, onLoad, onProgress, onError) => {
    return origLoad(
      url,
      (gltf) => {
        if (isHeroModelUrl(url)) {
          state.downloadProgress = 1;
          notify();
        }
        if (onLoad) onLoad(gltf);
      },
      (event) => {
        if (event && isHeroModelUrl(url)) {
          const total =
            event.lengthComputable && event.total > 0
              ? event.total
              : FALLBACK_HERO_GLB_BYTES;
          state.downloadProgress = Math.min(1, event.loaded / total);
          notify();
        }
        if (onProgress) onProgress(event);
      },
      (err) => {
        if (isHeroModelUrl(url)) {
          state.hasError = true;
          notify();
        }
        if (onError) onError(err);
      }
    );
  };
}

export function markSceneCompiled() {
  if (state.sceneCompiled) return;
  state.sceneCompiled = true;
  state.downloadProgress = 1;
  state.managerLoaded = true;
  notify();
}

export function markLoadError() {
  if (state.hasError) return;
  state.hasError = true;
  notify();
}

export function getLoadingSnapshot() {
  return {
    progress: computePercent(),
    sceneCompiled: state.sceneCompiled,
    hasError: state.hasError,
    managerLoaded: state.managerLoaded,
    downloadProgress: state.downloadProgress,
  };
}

export function subscribeLoading(listener) {
  initLoadingManagerSync();
  listeners.add(listener);
  listener(getLoadingSnapshot());
  return () => {
    listeners.delete(listener);
  };
}
