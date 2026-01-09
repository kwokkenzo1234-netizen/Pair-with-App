"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Test version with brighter colors and visible debugging
 * Use this to verify the component is working
 */
const AnimatedShaderBackgroundTest = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      console.log("Container not found");
      return;
    }

    console.log("Initializing shader background...");

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const renderer = new THREE.WebGLRenderer({ 
        antialias: true,
        alpha: false,
        powerPreference: "high-performance"
      });
      
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 1);
      
      const canvas = renderer.domElement;
      canvas.style.position = "fixed";
      canvas.style.top = "0";
      canvas.style.left = "0";
      canvas.style.width = "100vw";
      canvas.style.height = "100vh";
      canvas.style.zIndex = "-1";
      canvas.style.pointerEvents = "none";
      canvas.style.display = "block";
      
      container.appendChild(canvas);
      console.log("Canvas appended to container");

      const material = new THREE.ShaderMaterial({
        uniforms: {
          iTime: { value: 0 },
          iResolution: {
            value: new THREE.Vector2(window.innerWidth, window.innerHeight),
          },
        },
        vertexShader: `
          void main() {
            gl_Position = vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float iTime;
          uniform vec2 iResolution;

          void main() {
            vec2 uv = gl_FragCoord.xy / iResolution.xy;
            vec3 color = vec3(
              0.2 + 0.3 * sin(iTime + uv.x * 3.14),
              0.3 + 0.4 * cos(iTime + uv.y * 3.14),
              0.6 + 0.3 * sin(iTime * 0.5 + (uv.x + uv.y) * 3.14)
            );
            gl_FragColor = vec4(color, 0.8);
          }
        `,
      });

      const geometry = new THREE.PlaneGeometry(2, 2);
      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      let frameId: number;
      const animate = () => {
        material.uniforms.iTime.value += 0.016;
        renderer.render(scene, camera);
        frameId = requestAnimationFrame(animate);
      };
      animate();
      console.log("Animation started");

      const handleResize = () => {
        renderer.setSize(window.innerWidth, window.innerHeight);
        material.uniforms.iResolution.value.set(
          window.innerWidth,
          window.innerHeight
        );
      };
      window.addEventListener("resize", handleResize);

      return () => {
        console.log("Cleaning up shader background");
        cancelAnimationFrame(frameId);
        window.removeEventListener("resize", handleResize);
        if (container.contains(canvas)) {
          container.removeChild(canvas);
        }
        geometry.dispose();
        material.dispose();
        renderer.dispose();
      };
    } catch (error) {
      console.error("Error initializing shader background:", error);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none"
      style={{ 
        width: "100vw", 
        height: "100vh",
        zIndex: -1
      }}
    />
  );
};

export default AnimatedShaderBackgroundTest;


