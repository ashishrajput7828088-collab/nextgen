import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    // scene.fog = new THREE.FogExp2(0x000000, 0.05); // Add fog for depth

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    containerRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 2); // Soft white light
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x3b82f6, 2, 50); // Blue
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x8b5cf6, 2, 50); // Purple
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0xec4899, 2, 50); // Pink
    pointLight3.position.set(0, 5, -5);
    scene.add(pointLight3);

    // Floating Coding Symbols
    const symbols = ['{ }', '</>', '[ ]', '&&', '||', '=>', ';', '#', '!=', '()'];
    const colors = ['#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6', '#f59e0b'];

    const createTextTexture = (text, color) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = 256;
      canvas.height = 256;
      
      ctx.font = 'bold 100px monospace';
      ctx.fillStyle = color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 128, 128);
      
      const texture = new THREE.CanvasTexture(canvas);
      return texture;
    };

    const shapes = [];
    
    // Create floating symbols
    for (let i = 0; i < 25; i++) {
      const symbol = symbols[Math.floor(Math.random() * symbols.length)];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const texture = createTextTexture(symbol, color);
      const material = new THREE.SpriteMaterial({ 
        map: texture, 
        transparent: true, 
        opacity: 0.6 
      });
      
      const sprite = new THREE.Sprite(material);
      
      sprite.position.set(
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 10 - 5
      );
      
      const scale = Math.random() * 2 + 1;
      sprite.scale.set(scale, scale, 1);
      
      // Store animation data
      sprite.userData = {
        speed: Math.random() * 0.005 + 0.001,
        yOffset: Math.random() * Math.PI * 2,
        xOffset: Math.random() * Math.PI * 2,
        floatSpeed: Math.random() * 0.002 + 0.001
      };
      
      scene.add(sprite);
      shapes.push(sprite);
    }

    camera.position.z = 10;

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event) => {
      mouseX = (event.clientX - window.innerWidth / 2) * 0.001;
      mouseY = (event.clientY - window.innerHeight / 2) * 0.001;
    };

    document.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    const animate = () => {
      requestAnimationFrame(animate);

      targetX = mouseX * 0.5;
      targetY = mouseY * 0.5;

      // Smooth camera movement
      scene.rotation.y += 0.05 * (targetX - scene.rotation.y);
      scene.rotation.x += 0.05 * (targetY - scene.rotation.x);

      // Animate symbols
      shapes.forEach((sprite, i) => {
        // Gentle floating movement
        sprite.position.y += Math.sin(Date.now() * sprite.userData.floatSpeed + sprite.userData.yOffset) * 0.015;
        sprite.position.x += Math.cos(Date.now() * sprite.userData.floatSpeed + sprite.userData.xOffset) * 0.01;
        
        // Very subtle opacity pulsing
        if (sprite.material.opacity) {
            sprite.material.opacity = 0.4 + Math.sin(Date.now() * 0.001 + i) * 0.1;
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mousemove', handleMouseMove);
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 -z-10 bg-gradient-to-br from-blue-50 via-white to-indigo-50"
      style={{ pointerEvents: 'none' }}
    />
  );
}