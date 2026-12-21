import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { SceneFallback } from "./SceneFallback";
import { useDeviceCapability } from "../../hooks/useDeviceCapability";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { clamp, lerp } from "../../lib/utilities";

export type ThreeVariant = "hero" | "lab" | "final";

interface ThreeCanvasProps {
  variant: ThreeVariant;
  label: string;
  accentColor?: string;
  secondaryColor?: string;
  lightColor?: string;
  revealed?: boolean;
  className?: string;
}

/**
 * Reusable Three.js canvas. Builds one of three art-directed scenes
 * (hero sculpture / color-lab object / finale orb) with pointer parallax,
 * visibility-aware rendering, and full GPU resource cleanup.
 */
export function ThreeCanvas({
  variant,
  label,
  accentColor = "#FF786E",
  secondaryColor = "#A58BFF",
  lightColor = "#FFB36D",
  revealed = false,
  className,
}: ThreeCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const capability = useDeviceCapability();
  const reducedMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const colorsRef = useRef({ accent: accentColor, secondary: secondaryColor, light: lightColor });
  const revealedRef = useRef(revealed);

  colorsRef.current = { accent: accentColor, secondary: secondaryColor, light: lightColor };
  revealedRef.current = revealed;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    if (!capability.hasWebGL) {
      setFailed(true);
      return;
    }

    let renderer: THREE.WebGLRenderer | null = null;
    let raf = 0;
    let disposed = false;
    let visible = true;

    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setFailed(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 7);

    renderer.setPixelRatio(capability.pixelRatio);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    mount.appendChild(renderer.domElement);

    // ---- Lighting ----
    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambient);
    const key = new THREE.PointLight(0xffffff, 60, 30);
    key.position.set(3.5, 3, 4);
    scene.add(key);
    const rim = new THREE.PointLight(0xa58bff, 40, 30);
    rim.position.set(-4, -2, 3);
    scene.add(rim);
    const accentLight = new THREE.PointLight(new THREE.Color(accentColor), 30, 20);
    accentLight.position.set(0, 1.5, 2.5);
    scene.add(accentLight);

    const group = new THREE.Group();
    scene.add(group);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(accentColor),
      metalness: 0.1,
      roughness: 0.14,
      clearcoat: 1,
      clearcoatRoughness: 0.2,
      transparent: true,
      opacity: 0.82,
      side: THREE.DoubleSide,
    });
    const wireMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(secondaryColor),
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });

    let labMesh: THREE.Mesh | null = null;
    let labBase: Float32Array | null = null;
    let ring1: THREE.Mesh | null = null;
    let ring2: THREE.Mesh | null = null;
    let orb: THREE.Mesh | null = null;

    if (variant === "hero") {
      // Intertwined translucent ribbons + inner wireframe core.
      const knot1 = new THREE.Mesh(new THREE.TorusKnotGeometry(1.55, 0.34, 220, 28, 2, 3), glassMat);
      const knot2 = new THREE.Mesh(new THREE.TorusKnotGeometry(1.15, 0.22, 200, 24, 3, 2), glassMat.clone());
      knot2.material.color = new THREE.Color(secondaryColor);
      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 1), wireMat);
      group.add(knot1, knot2, core);
      group.userData = { knot1, knot2, core };
    } else if (variant === "lab") {
      const geo = new THREE.IcosahedronGeometry(1.5, 5);
      labBase = new Float32Array(geo.attributes.position.array);
      labMesh = new THREE.Mesh(geo, glassMat);
      ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.035, 12, 120), wireMat);
      ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.025, 12, 120), wireMat.clone());
      ring1.rotation.x = Math.PI / 2.6;
      ring2.rotation.x = Math.PI / 1.9;
      ring2.rotation.y = 0.6;
      group.add(labMesh, ring1, ring2);
      group.userData = { labMesh, ring1, ring2 };
    } else {
      orb = new THREE.Mesh(
        new THREE.SphereGeometry(1.15, 48, 48),
        new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(accentColor),
          metalness: 0.05,
          roughness: 0.1,
          clearcoat: 1,
          transparent: true,
          opacity: 0.9,
          emissive: new THREE.Color(accentColor),
          emissiveIntensity: 0.08,
        }),
      );
      ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.03, 12, 140), wireMat);
      ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.02, 12, 140), wireMat.clone());
      ring1.rotation.x = Math.PI / 2.4;
      ring2.rotation.x = Math.PI / 1.7;
      group.add(orb, ring1, ring2);
      group.userData = { orb, ring1, ring2 };
    }

    // ---- Particles ----
    const pCount = capability.particleCount;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 9;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 3 - 1;
    }
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: new THREE.Color(secondaryColor),
      size: 0.045,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
    });
    const points = new THREE.Points(pGeo, pMat);
    scene.add(points);

    // ---- Pointer parallax ----
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointer = (e: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      pointer.tx = clamp(((e.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
      pointer.ty = clamp(((e.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);
    };
    const onLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };
    mount.addEventListener("pointermove", onPointer);
    mount.addEventListener("pointerleave", onLeave);

    // ---- Resize ----
    const resize = () => {
      const w = mount.clientWidth || 1;
      const h = mount.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer?.setSize(w, h);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(mount);
    resize();

    // ---- Visibility ----
    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 },
    );
    io.observe(mount);
    const onVis = () => {
      visible = visible && !document.hidden;
    };
    document.addEventListener("visibilitychange", onVis);

    const clock = new THREE.Clock();
    const targetAccent = new THREE.Color(accentColor);
    const targetSecondary = new THREE.Color(secondaryColor);
    const targetLight = new THREE.Color(lightColor);

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (disposed || !visible || document.hidden) return;
      const t = clock.getElapsedTime();
      const speed = reducedMotion ? 0.25 : 1;

      // Smooth color transitions toward mood targets.
      const c = colorsRef.current;
      targetAccent.set(c.accent);
      targetSecondary.set(c.secondary);
      targetLight.set(c.light);
      glassMat.color.lerp(targetAccent, 0.045);
      wireMat.color.lerp(targetSecondary, 0.045);
      pMat.color.lerp(targetSecondary, 0.045);
      accentLight.color.lerp(targetLight, 0.045);

      pointer.x = lerp(pointer.x, pointer.tx, 0.05);
      pointer.y = lerp(pointer.y, pointer.ty, 0.05);
      group.rotation.y = lerp(group.rotation.y, pointer.x * 0.55, 0.06) + 0.0016 * speed;
      group.rotation.x = lerp(group.rotation.x, pointer.y * 0.3, 0.06);
      group.position.y = Math.sin(t * 0.7 * speed) * 0.12;

      if (variant === "hero") {
        const { knot1, knot2, core } = group.userData;
        knot1.rotation.y = t * 0.22 * speed;
        knot1.rotation.x = Math.sin(t * 0.3 * speed) * 0.35;
        knot2.rotation.y = -t * 0.3 * speed;
        knot2.rotation.z = t * 0.12 * speed;
        core.rotation.y = t * 0.5 * speed;
        core.rotation.x = t * 0.35 * speed;
      } else if (variant === "lab" && labMesh && labBase) {
        const pos = labMesh.geometry.attributes.position;
        const arr = pos.array as Float32Array;
        const amp = reducedMotion ? 0.02 : 0.09;
        for (let i = 0; i < arr.length; i += 3) {
          const bx = labBase[i];
          const by = labBase[i + 1];
          const bz = labBase[i + 2];
          const d = Math.sin(bx * 2.1 + t * 0.9 * speed) * Math.cos(by * 1.7 + t * 0.7 * speed);
          const s = 1 + d * amp;
          arr[i] = bx * s;
          arr[i + 1] = by * s;
          arr[i + 2] = bz * s;
        }
        pos.needsUpdate = true;
        labMesh.geometry.computeVertexNormals();
        labMesh.rotation.y = t * 0.25 * speed;
        if (ring1) ring1.rotation.z = t * 0.2 * speed;
        if (ring2) ring2.rotation.z = -t * 0.16 * speed;
      } else if (variant === "final" && orb && ring1 && ring2) {
        const rev = revealedRef.current;
        const targetScale = rev ? 1.22 : 1;
        const targetEmissive = rev ? 0.45 : 0.08;
        orb.scale.setScalar(lerp(orb.scale.x, targetScale, 0.05));
        const mat = orb.material as THREE.MeshPhysicalMaterial;
        mat.emissiveIntensity = lerp(mat.emissiveIntensity, targetEmissive, 0.05);
        orb.rotation.y = t * (rev ? 0.7 : 0.3) * speed;
        ring1.rotation.z = t * 0.3 * speed;
        ring2.rotation.z = -t * 0.22 * speed;
      }

      points.rotation.y = t * 0.03 * speed;
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      mount.removeEventListener("pointermove", onPointer);
      mount.removeEventListener("pointerleave", onLeave);
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = (mesh as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else if (mat) mat.dispose();
      });
      pGeo.dispose();
      pMat.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
    // Rebuild only when the scene variant changes; colors animate via refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variant, capability.hasWebGL, capability.pixelRatio, capability.particleCount, reducedMotion]);

  if (failed) {
    return (
      <div className={className} aria-hidden="false">
        <SceneFallback label={label} />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className={className}
      role="img"
      aria-label={label}
      style={{ position: "absolute", inset: 0 }}
    />
  );
}
