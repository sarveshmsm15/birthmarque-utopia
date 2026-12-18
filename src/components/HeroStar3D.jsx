import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { EightPointStar } from './Preloader';

function create8PointStarGeometry(outerR = 1.65, innerR = 0.62, depth = 0.55) {
  const shape = new THREE.Shape();
  const points = 16;
  for (let i = 0; i < points; i++) {
    const angle = (i / points) * Math.PI * 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.22,
    bevelSize: 0.16,
    bevelSegments: 4,
    curveSegments: 12,
  });
  geo.center();
  return geo;
}

export default function HeroStar3D() {
  const mountRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    // Studio reflection lights for liquid-chrome look
    const ambient = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 3.2);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight1 = new THREE.PointLight(0x4d79ff, 8, 20);
    rimLight1.position.set(-4, -2, 3);
    scene.add(rimLight1);

    const rimLight2 = new THREE.PointLight(0xa3c4ff, 6, 20);
    rimLight2.position.set(3, -4, 4);
    scene.add(rimLight2);

    const starGeo = create8PointStarGeometry();
    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#dce6ff'),
      metalness: 0.92,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 1.0,
    });

    const starMesh = new THREE.Mesh(starGeo, chromeMat);
    scene.add(starMesh);

    // Floating orbital ring accent
    const ringGeo = new THREE.TorusGeometry(2.25, 0.025, 16, 100);
    const ringMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ffffff'),
      metalness: 0.85,
      roughness: 0.15,
      transparent: true,
      opacity: 0.55,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI * 0.35;
    scene.add(ringMesh);

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 1.1;
      pointer.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 1.1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      const t = clock.getElapsedTime();
      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      starMesh.rotation.y = t * 0.45 + pointer.x * 1.2;
      starMesh.rotation.x = Math.sin(t * 0.55) * 0.22 - pointer.y * 0.85;
      starMesh.position.y = Math.sin(t * 1.1) * 0.14;

      ringMesh.rotation.z = -t * 0.3;
      ringMesh.rotation.y = pointer.x * 0.5;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      starGeo.dispose();
      chromeMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        aria-label="Interactive Brand Star"
      >
        <div
          style={{
            width: 'clamp(12rem, 20vw, 20rem)',
            height: 'clamp(12rem, 20vw, 20rem)',
            borderRadius: '50%',
            border: '1px solid rgba(255,255,255,0.28)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'radial-gradient(circle, rgba(255,255,255,0.14) 0%, transparent 70%)',
            animation: 'star-spinner 8s ease-in-out infinite',
          }}
        >
          <EightPointStar style={{ width: '62%', height: '62%', color: '#dce6ff' }} />
        </div>
      </div>
    );
  }

  return <div ref={mountRef} style={{ width: '100%', height: '100%' }} aria-label="Interactive 3D Brand Star" />;
}
