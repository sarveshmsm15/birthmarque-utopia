import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

const DARK_PALETTE = [new THREE.Color('#9d6b53'), new THREE.Color('#c4a26e')];
const LIGHT_PALETTE = [new THREE.Color('#e5e0d8'), new THREE.Color('#f7f7f4')];

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform float uWavesAmount;
  uniform float uWavesBrightness;
  uniform float uHorizontalStretch;
  uniform float uVerticalStretch;
  uniform float uNoiseStrength;

  varying vec2 vUv;

  // Classic 2D Perlin / Simplex-style gradient noise
  vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

  float snoise(vec3 v){
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 1.0/7.0;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy,h.x);
    vec3 p1 = vec3(a0.zw,h.y);
    vec3 p2 = vec3(a1.xy,h.z);
    vec3 p3 = vec3(a1.zw,h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 st = vUv * aspect;
    st.x /= uHorizontalStretch;
    st.y /= uVerticalStretch;

    float n1 = snoise(vec3(st * uWavesAmount, uTime * 0.4));
    float n2 = snoise(vec3(st * (uWavesAmount * 1.35) + vec2(3.1, 1.7), uTime * 0.28));
    float blend = smoothstep(-0.65, 0.85, (n1 * 0.65 + n2 * 0.35) + uWavesBrightness * 0.25);

    vec3 col = mix(uColor1, uColor2, blend);

    // Animated film grain matching noiseStrength: 23
    float grain = (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * (uNoiseStrength / 255.0);
    col += grain;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function LavaLampBgCanvas({ theme = 'dark' }) {
  const containerRef = useRef(null);
  const uniformsRef = useRef(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uColor1: { value: DARK_PALETTE[0].clone() },
      uColor2: { value: DARK_PALETTE[1].clone() },
      uWavesAmount: { value: 1.0 },
      uWavesBrightness: { value: 0.65 },
      uHorizontalStretch: { value: 2.0 },
      uVerticalStretch: { value: 1.0 },
      uNoiseStrength: { value: 23.0 },
    };
    uniformsRef.current = uniforms;

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.uResolution.value.set(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      uniforms.uTime.value = clock.getElapsedTime();
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    const uniforms = uniformsRef.current;
    if (!uniforms) return;
    const target = theme === 'light' ? LIGHT_PALETTE : DARK_PALETTE;
    gsap.to(uniforms.uColor1.value, {
      r: target[0].r,
      g: target[0].g,
      b: target[0].b,
      duration: 0.25,
      ease: 'none',
    });
    gsap.to(uniforms.uColor2.value, {
      r: target[1].r,
      g: target[1].g,
      b: target[1].b,
      duration: 0.25,
      ease: 'none',
    });
  }, [theme]);

  const fallbackBg =
    theme === 'light'
      ? 'radial-gradient(circle at 25% 25%, #f7f7f4 0%, #e5e0d8 60%, #d8d1c7 100%)'
      : 'radial-gradient(circle at 25% 25%, #c4a26e 0%, #9d6b53 60%, #6e4836 100%)';

  return (
    <div
      ref={containerRef}
      className="lava-lamp-bg"
      aria-hidden="true"
      style={
        webglFailed
          ? {
              background: fallbackBg,
              transition: 'background 0.45s ease',
            }
          : undefined
      }
    />
  );
}
