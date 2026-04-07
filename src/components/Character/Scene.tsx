import { useEffect, useRef } from "react";
import * as THREE from "three";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import { useLoading } from "../../context/LoadingContext";
import handleResize from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setProgress } from "../utils/loadingProgress";

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef(new THREE.Scene());
  const { setLoading } = useLoading();

  useEffect(() => {
    let isMounted = true;
    if (canvasDiv.current) {
      const mount = canvasDiv.current;
      const rect = canvasDiv.current.getBoundingClientRect();
      const container = { width: rect.width, height: rect.height };
      const aspect = container.width / container.height;
      const scene = new THREE.Scene();
      sceneRef.current = scene;

      const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
      });
      renderer.setSize(container.width, container.height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1;
      mount.appendChild(renderer.domElement);

      const camera = new THREE.PerspectiveCamera(16.8, aspect, 0.5, 200);
      camera.position.set(0, 12.6, 25.8);
      camera.zoom = 1;
      camera.updateProjectionMatrix();

      let headBone: THREE.Object3D | null = null;
      let screenLight: THREE.Object3D | null = null;
      let mixer: THREE.AnimationMixer;
      let resizeHandler: (() => void) | null = null;
      const aiFx = createAIFx(scene);

      const clock = new THREE.Clock();

      const light = setLighting(scene);
      const progress = setProgress((value) => setLoading(value));
      const { loadCharacter } = setCharacter(renderer, scene, camera);

      loadCharacter().then((gltf) => {
        if (gltf && isMounted) {
          const animations = setAnimations(gltf);
          if (hoverDivRef.current) {
            animations.hover(gltf, hoverDivRef.current);
          }
          mixer = animations.mixer;
          const character = gltf.scene;
          character.scale.setScalar(0.94);
          scene.add(character);
          headBone = character.getObjectByName("spine006") || null;
          screenLight = character.getObjectByName("screenlight") || null;
          progress.loaded().then(() => {
            setTimeout(() => {
              light.turnOnLights();
              animations.startIntro();
            }, 2500);
          });
          resizeHandler = () => handleResize(renderer, camera, canvasDiv, character);
          window.addEventListener("resize", resizeHandler);
        }
      });

      let mouse = { x: 0, y: 0 },
        interpolation = { x: 0.1, y: 0.2 };

      const onMouseMove = (event: MouseEvent) => {
        handleMouseMove(event, (x, y) => (mouse = { x, y }));
      };
      let debounce: number | undefined;
      const onTouchStart = (event: TouchEvent) => {
        const element = event.target as HTMLElement;
        debounce = setTimeout(() => {
          element?.addEventListener("touchmove", (e: TouchEvent) =>
            handleTouchMove(e, (x, y) => (mouse = { x, y }))
          );
        }, 200);
      };

      const onTouchEnd = () => {
        handleTouchEnd((x, y, interpolationX, interpolationY) => {
          mouse = { x, y };
          interpolation = { x: interpolationX, y: interpolationY };
        });
      };

      document.addEventListener("mousemove", onMouseMove);
      const landingDiv = document.getElementById("landingDiv");
      if (landingDiv) {
        landingDiv.addEventListener("touchstart", onTouchStart);
        landingDiv.addEventListener("touchend", onTouchEnd);
      }
      const animate = () => {
        requestAnimationFrame(animate);
        aiFx.setParallax(mouse.x, mouse.y);
        aiFx.tick(clock.elapsedTime);
        if (headBone) {
          handleHeadRotation(
            headBone,
            mouse.x,
            mouse.y,
            interpolation.x,
            interpolation.y,
            THREE.MathUtils.lerp
          );
          light.setPointLight(screenLight);
        }
        const delta = clock.getDelta();
        if (mixer) {
          mixer.update(delta);
        }
        renderer.render(scene, camera);
      };
      animate();
      return () => {
        isMounted = false;
        clearTimeout(debounce);
        aiFx.dispose();
        scene.clear();
        renderer.dispose();
        if (resizeHandler) {
          window.removeEventListener("resize", resizeHandler);
        }
        if (mount) {
          mount.removeChild(renderer.domElement);
        }
        if (landingDiv) {
          document.removeEventListener("mousemove", onMouseMove);
          landingDiv.removeEventListener("touchstart", onTouchStart);
          landingDiv.removeEventListener("touchend", onTouchEnd);
        }
      };
    }
  }, [setLoading]);

  return (
    <>
      <div className="character-container">
        <div className="character-model" ref={canvasDiv}>
          <div className="character-rim"></div>
          <div className="character-hover" ref={hoverDivRef}></div>
        </div>
      </div>
    </>
  );
};

export default Scene;

function createAIFx(scene: THREE.Scene) {
  const group = new THREE.Group();
  group.name = "ai-fx";
  group.position.set(0, 10, 0);
  scene.add(group);
  const targetParallax = new THREE.Vector2(0, 0);
  const currentParallax = new THREE.Vector2(0, 0);

  // Nodes (holographic particles)
  const nodeCount = 240;
  const nodes = new Float32Array(nodeCount * 3);
  for (let i = 0; i < nodeCount; i++) {
    const r = 6 + Math.random() * 6;
    const theta = Math.random() * Math.PI * 2;
    const y = (Math.random() - 0.5) * 7;
    nodes[i * 3 + 0] = Math.cos(theta) * r;
    nodes[i * 3 + 1] = y;
    nodes[i * 3 + 2] = Math.sin(theta) * r;
  }
  const nodeGeo = new THREE.BufferGeometry();
  nodeGeo.setAttribute("position", new THREE.BufferAttribute(nodes, 3));
  const nodeMat = new THREE.PointsMaterial({
    color: 0x22d3ee,
    size: 0.06,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
  });
  const nodePoints = new THREE.Points(nodeGeo, nodeMat);
  group.add(nodePoints);

  // Connections (background data streams)
  const segCount = 180;
  const seg = new Float32Array(segCount * 2 * 3);
  for (let i = 0; i < segCount; i++) {
    const a = Math.floor(Math.random() * nodeCount);
    const b = Math.floor(Math.random() * nodeCount);
    seg[i * 6 + 0] = nodes[a * 3 + 0];
    seg[i * 6 + 1] = nodes[a * 3 + 1];
    seg[i * 6 + 2] = nodes[a * 3 + 2];
    seg[i * 6 + 3] = nodes[b * 3 + 0];
    seg[i * 6 + 4] = nodes[b * 3 + 1];
    seg[i * 6 + 5] = nodes[b * 3 + 2];
  }
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute("position", new THREE.BufferAttribute(seg, 3));
  const lineMat = new THREE.LineBasicMaterial({
    color: 0x7c3aed,
    transparent: true,
    opacity: 0.14,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const linesBack = new THREE.LineSegments(lineGeo, lineMat);
  linesBack.position.z = -3.2;
  group.add(linesBack);

  // Foreground lines (very subtle, for premium depth)
  const frontSegCount = 70;
  const frontSeg = new Float32Array(frontSegCount * 2 * 3);
  for (let i = 0; i < frontSegCount; i++) {
    const a = Math.floor(Math.random() * nodeCount);
    const b = Math.floor(Math.random() * nodeCount);
    frontSeg[i * 6 + 0] = nodes[a * 3 + 0];
    frontSeg[i * 6 + 1] = nodes[a * 3 + 1];
    frontSeg[i * 6 + 2] = nodes[a * 3 + 2];
    frontSeg[i * 6 + 3] = nodes[b * 3 + 0];
    frontSeg[i * 6 + 4] = nodes[b * 3 + 1];
    frontSeg[i * 6 + 5] = nodes[b * 3 + 2];
  }
  const frontLineGeo = new THREE.BufferGeometry();
  frontLineGeo.setAttribute("position", new THREE.BufferAttribute(frontSeg, 3));
  const frontLineMat = new THREE.LineBasicMaterial({
    color: 0x8b5cf6,
    transparent: true,
    opacity: 0.06,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const linesFront = new THREE.LineSegments(frontLineGeo, frontLineMat);
  linesFront.position.set(0, -0.2, 0.9);
  group.add(linesFront);

  // Subtle rotating ring to hint “orbit / data streams”
  const ringGeo = new THREE.TorusGeometry(7.2, 0.02, 8, 160);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0x22d3ee,
    transparent: true,
    opacity: 0.25,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 2.4;
  group.add(ring);

  const tick = (t: number) => {
    currentParallax.lerp(targetParallax, 0.04);

    // Slow drifting layers
    group.rotation.y = t * 0.12;
    group.rotation.x = Math.sin(t * 0.25) * 0.05;
    group.position.x = Math.sin(t * 0.18) * 0.28 + currentParallax.x * 0.8;
    group.position.y = 10 + Math.cos(t * 0.2) * 0.18 + currentParallax.y * 0.45;

    linesBack.position.x = Math.sin(t * 0.14) * 0.4 + currentParallax.x * 1.35;
    linesBack.position.y = Math.cos(t * 0.11) * 0.22 + currentParallax.y * 0.9;
    linesFront.position.x = Math.cos(t * 0.23) * 0.18 + currentParallax.x * 0.35;
    linesFront.position.y = Math.sin(t * 0.2) * 0.12 + currentParallax.y * 0.2;

    nodeMat.opacity = 0.48 + Math.sin(t * 1.2) * 0.12;
    lineMat.opacity = 0.11 + Math.sin(t * 0.7) * 0.05;
    frontLineMat.opacity = 0.04 + Math.sin(t * 0.9) * 0.025;
    ringMat.opacity = 0.18 + Math.sin(t * 0.8) * 0.06;
  };

  const setParallax = (x: number, y: number) => {
    targetParallax.set(x * 0.55, y * 0.4);
  };

  const dispose = () => {
    scene.remove(group);
    nodeGeo.dispose();
    nodeMat.dispose();
    lineGeo.dispose();
    lineMat.dispose();
    frontLineGeo.dispose();
    frontLineMat.dispose();
    ringGeo.dispose();
    ringMat.dispose();
  };

  return { tick, dispose, setParallax };
}
