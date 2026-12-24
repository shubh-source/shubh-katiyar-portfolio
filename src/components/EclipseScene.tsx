import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const vertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vWorldPos;
  uniform float uTime;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  void main() {
    float n = noise(position * 1.9 + uTime * 0.28) * 0.11;
    float n2 = noise(position * 4.2 - uTime * 0.42) * 0.045;
    vec3 displaced = position + normal * (n + n2);
    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vPosition = displaced;
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vWorldPos;
  uniform float uTime;
  uniform vec2 uMouse;

  void main() {
    vec3 viewDir = normalize(vec3(0.0, 0.0, 1.0));
    float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 3.1);

    // Subtle eclipse light sweeping around the rim
    float sweep = sin(vPosition.x * 2.4 + uTime * 0.6 + uMouse.x * 2.2) * 0.5 + 0.5;
    float vertical = smoothstep(-1.4, 1.2, vPosition.y + uMouse.y * 0.5);

    vec3 coreColor = vec3(0.02, 0.02, 0.03);
    vec3 crimson = vec3(1.0, 0.18, 0.30);
    vec3 coldCyan = vec3(0.32, 0.85, 0.96);

    vec3 rimColor = mix(crimson, coldCyan, sweep * 0.22 * (1.0 - vertical));
    float pulse = 0.85 + 0.15 * sin(uTime * 1.4);

    vec3 color = coreColor + rimColor * fresnel * (1.85 * pulse);

    // Razor subtle inner veins
    float vein = smoothstep(0.62, 0.98, sin(vPosition.y * 12.0 + vPosition.x * 8.0 + uTime * 0.8));
    color += crimson * vein * fresnel * 0.35;

    gl_FragColor = vec4(color, 0.96);
  }
`;

export function EclipseScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 5.4;

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    container.appendChild(renderer.domElement);

    // Eclipsing singularity sphere
    const sphereGeo = new THREE.IcosahedronGeometry(1.55, 64);
    const sphereMat = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
      },
      transparent: true,
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    sphere.position.set(0.0, 0.05, -0.4);
    scene.add(sphere);

    // Halo ring
    const ringGeo = new THREE.TorusGeometry(2.38, 0.008, 16, 180);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xff2e4c,
      transparent: true,
      opacity: 0.28,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.42;
    ring.rotation.y = Math.PI * 0.14;
    scene.add(ring);

    // Secondary outer hairline ring
    const ring2Geo = new THREE.TorusGeometry(2.85, 0.004, 16, 200);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x6ee7f7,
      transparent: true,
      opacity: 0.14,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = Math.PI * 0.52;
    ring2.rotation.z = Math.PI * -0.18;
    scene.add(ring2);

    // Drifting volumetric ember dust particles
    const particleCount = 650;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const crimsonColor = new THREE.Color('#ff2e4c');
    const whiteColor = new THREE.Color('#f2f0ec');
    const cyanColor = new THREE.Color('#6ee7f7');

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 2.6 + Math.random() * 8.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.75;
      positions[i3 + 2] = (Math.random() - 0.5) * 9.0 - 1.0;

      const pick = Math.random();
      const c =
        pick < 0.22 ? crimsonColor : pick < 0.34 ? cyanColor : whiteColor;
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(positions, 3)
    );
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.022,
      vertexColors: true,
      transparent: true,
      opacity: 0.58,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };
    let scrollY = window.scrollY;

    const onMouseMove = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.045;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.045;

      const scrollFactor = Math.min(scrollY / window.innerHeight, 3.0);

      sphereMat.uniforms.uTime.value = elapsed;
      sphereMat.uniforms.uMouse.value.set(currentMouse.x, currentMouse.y);

      sphere.rotation.y = elapsed * 0.08 + currentMouse.x * 0.35;
      sphere.rotation.x = currentMouse.y * 0.22;
      sphere.position.y = 0.05 - scrollFactor * 0.45;
      sphere.scale.setScalar(1 + scrollFactor * 0.16);

      ring.rotation.z = elapsed * 0.12;
      ring.rotation.x = Math.PI * 0.42 + currentMouse.y * 0.16;
      ring.position.y = sphere.position.y;

      ring2.rotation.z = -elapsed * 0.07;
      ring2.rotation.y = currentMouse.x * 0.18;
      ring2.position.y = sphere.position.y;

      particles.rotation.y = elapsed * 0.025 + currentMouse.x * 0.06;
      particles.rotation.x = currentMouse.y * 0.04 + scrollFactor * 0.14;

      camera.position.z = 5.4 + scrollFactor * 1.1;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      sphereGeo.dispose();
      sphereMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
      aria-hidden="true"
    />
  );
}
