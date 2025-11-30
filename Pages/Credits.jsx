import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { createPageUrl } from '../utils';
import { Home } from 'lucide-react';

export default function Credits() {
  const containerRef = useRef(null);
  const [showNames, setShowNames] = useState(false);

  const credits = [
    "Naitik Goyal",
    "Aryan Ojha",
    "Lakshya Sharma",
    "Lakshya Rathore",
    "Ashish Rajpoot",
    "Khushi Shinde"
  ];

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    containerRef.current.appendChild(renderer.domElement);

    // Portal Ring (Torus)
    const geometry = new THREE.TorusGeometry(3, 0.1, 16, 100);
    const material = new THREE.MeshBasicMaterial({ color: 0xffa500 });
    const torus = new THREE.Mesh(geometry, material);
    scene.add(torus);

    // Particles (Sparks)
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 2000;
    const posArray = new Float32Array(particlesCount * 3);

    for(let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 10;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.02,
      color: 0xffaa00,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Fire particles around portal
    const fireGeometry = new THREE.BufferGeometry();
    const fireCount = 500;
    const firePos = new Float32Array(fireCount * 3);
    // Initialize around the ring
    for(let i=0; i<fireCount; i++) {
       const angle = Math.random() * Math.PI * 2;
       const radius = 3 + (Math.random() - 0.5) * 0.5;
       firePos[i*3] = Math.cos(angle) * radius;
       firePos[i*3+1] = Math.sin(angle) * radius;
       firePos[i*3+2] = (Math.random() - 0.5) * 0.5;
    }
    fireGeometry.setAttribute('position', new THREE.BufferAttribute(firePos, 3));
    const fireMaterial = new THREE.PointsMaterial({ size: 0.05, color: 0xff4500 });
    const fireMesh = new THREE.Points(fireGeometry, fireMaterial);
    scene.add(fireMesh);

    camera.position.z = 8;

    // Animation
    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);

      torus.rotation.z -= 0.05;
      particlesMesh.rotation.y += 0.002;
      
      // Rotate fire
      fireMesh.rotation.z += 0.02;

      // Camera zoom out slowly
      if (camera.position.z < 15) {
        camera.position.z += 0.01;
      }

      renderer.render(scene, camera);
    };

    animate();
    
    // Show names after a delay
    setTimeout(() => setShowNames(true), 2000);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameId);
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-black z-50 overflow-hidden">
      <div ref={containerRef} className="absolute inset-0" />
      
      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
         <div className={`transition-opacity duration-1000 ${showNames ? 'opacity-100' : 'opacity-0'} text-center space-y-8`}>
            <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 to-orange-600 filter drop-shadow-[0_0_20px_rgba(255,165,0,0.5)] mb-12">
               NEXTGEN CREATORS
            </h1>
            
            <div className="space-y-6 perspective-1000">
              {credits.map((name, i) => (
                <div 
                   key={i}
                   className="text-3xl font-bold text-white tracking-widest animate-in zoom-in fade-in duration-1000 fill-mode-forwards"
                   style={{ animationDelay: `${i * 0.5 + 1}s` }}
                >
                   {name}
                </div>
              ))}
            </div>

            <div className="mt-20 pointer-events-auto animate-in fade-in duration-1000 delay-5000">
              <Link to={createPageUrl('Home')}>
                <Button variant="outline" className="bg-white/5 border-white/20 text-white hover:bg-white/10">
                  <Home className="w-4 h-4 mr-2" /> Return to Base
                </Button>
              </Link>
            </div>
         </div>
      </div>
    </div>
  );
}