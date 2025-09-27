// "use client";
// import { useEffect, useRef } from "react";
// import * as THREE from "three";

// export default function StablingPage() {
//   const mountRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     if (!mountRef.current) return;

//     // Scene setup
//     const scene = new THREE.Scene();
//     scene.background = new THREE.Color("#1A192E");

//     // Camera
//     const camera = new THREE.PerspectiveCamera(
//       75,
//       mountRef.current.clientWidth / mountRef.current.clientHeight,
//       0.1,
//       1000
//     );
//     camera.position.set(0, 5, 10);

//     // Renderer
//     const renderer = new THREE.WebGLRenderer({ antialias: true });
//     renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
//     mountRef.current.appendChild(renderer.domElement);

//     // Grid (Depot layout)
//     const gridHelper = new THREE.GridHelper(20, 20, 0x6b46c1, 0x3b3660);
//     scene.add(gridHelper);

//     // Mock trains
//    const trains: { id: string; color: number; position: [number, number, number] }[] = [
//   { id: "101", color: 0x22c55e, position: [-3, 0.5, -3] }, // Ready - Green
//   { id: "102", color: 0xeab308, position: [0, 0.5, 0] },   // Shunting - Yellow
//   { id: "103", color: 0xef4444, position: [3, 0.5, 3] },   // Maintenance - Red
// ];


//     trains.forEach((train) => {
//       const geometry = new THREE.BoxGeometry(1, 1, 2);
//       const material = new THREE.MeshStandardMaterial({ color: train.color });
//       const cube = new THREE.Mesh(geometry, material);
//       cube.position.set(...train.position);
//       scene.add(cube);
//     });

//     // Lights
//     const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
//     scene.add(ambientLight);
//     const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
//     directionalLight.position.set(5, 10, 7.5);
//     scene.add(directionalLight);

//     // Animate
//     const animate = () => {
//       requestAnimationFrame(animate);
//       renderer.render(scene, camera);
//     };
//     animate();

//     // Handle resize
//     const handleResize = () => {
//       if (!mountRef.current) return;
//       camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
//       camera.updateProjectionMatrix();
//       renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
//     };
//     window.addEventListener("resize", handleResize);

//     // Cleanup
//     return () => {
//       window.removeEventListener("resize", handleResize);
//       mountRef.current?.removeChild(renderer.domElement);
//     };
//   }, []);

//   return (
//     <div className="flex flex-col space-y-4">
//       <h1 className="text-2xl font-bold text-[#9F7AEA]">Real-time Stabling Map</h1>
//       <div className="w-full h-[500px] rounded-lg border border-gray-700 overflow-hidden" ref={mountRef} />
//       <div className="flex gap-6 text-gray-300">
//         <span className="flex items-center gap-1">
//           <div className="w-4 h-4 bg-green-500 rounded-sm"></div> Ready
//         </span>
//         <span className="flex items-center gap-1">
//           <div className="w-4 h-4 bg-yellow-500 rounded-sm"></div> Shunting Required
//         </span>
//         <span className="flex items-center gap-1">
//           <div className="w-4 h-4 bg-red-500 rounded-sm"></div> Maintenance/Hold
//         </span>
//       </div>
//       <div className="text-gray-300 mt-2">
//         <p>Total Shunting Moves Required: 3</p>
//         <p>Estimated Shunting Time: 45 mins</p>
//       </div>
//     </div>
//   );
// }



"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three-stdlib";

interface Train {
  id: string;
  color: number;
  position: [number, number, number];
}

export default function StablingPage() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#1A192E");

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 5, 10);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    mountRef.current.appendChild(renderer.domElement);

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = true;
    controls.enableZoom = true;

    // Grid
    const gridHelper = new THREE.GridHelper(20, 20, 0x6b46c1, 0x3b3660);
    scene.add(gridHelper);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
    directionalLight.position.set(5, 10, 7.5);
    scene.add(directionalLight);

    // Mock trains
    const trains: Train[] = [
      { id: "101", color: 0x22c55e, position: [-3, 0.5, -3] },
      { id: "102", color: 0xeab308, position: [0, 0.5, 0] },
      { id: "103", color: 0xef4444, position: [3, 0.5, 3] },
    ];

    trains.forEach((train) => {
      const geometry = new THREE.BoxGeometry(1, 1, 2);
      const material = new THREE.MeshStandardMaterial({ color: train.color });
      const cube = new THREE.Mesh(geometry, material);
      cube.position.set(...train.position);
      scene.add(cube);
    });

    // Animate
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update(); // required for damping
      renderer.render(scene, camera);
    };
    animate();

    // Resize handler
    const handleResize = () => {
      if (!mountRef.current) return;
      camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      mountRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div className="flex flex-col space-y-4">
      <h1 className="text-2xl font-bold text-[#9F7AEA]">Real-time Stabling Map</h1>
      <div
        className="w-full h-[500px] rounded-lg border border-gray-700 overflow-hidden"
        ref={mountRef}
      />
    </div>
  );
}
