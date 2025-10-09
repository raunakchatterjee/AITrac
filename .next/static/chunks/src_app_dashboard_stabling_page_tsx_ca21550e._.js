(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/app/dashboard/stabling/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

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
__turbopack_context__.s([
    "default",
    ()=>StablingPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.module.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2d$stdlib$2f$controls$2f$OrbitControls$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three-stdlib/controls/OrbitControls.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function StablingPage() {
    _s();
    const mountRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StablingPage.useEffect": ()=>{
            if (!mountRef.current) return;
            // Scene
            const scene = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Scene"]();
            scene.background = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#1A192E");
            // Camera
            const camera = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PerspectiveCamera"](75, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000);
            camera.position.set(0, 5, 10);
            // Renderer
            const renderer = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["WebGLRenderer"]({
                antialias: true
            });
            renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
            mountRef.current.appendChild(renderer.domElement);
            // OrbitControls
            const controls = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2d$stdlib$2f$controls$2f$OrbitControls$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["OrbitControls"](camera, renderer.domElement);
            controls.enableDamping = true;
            controls.dampingFactor = 0.05;
            controls.enablePan = true;
            controls.enableZoom = true;
            // Grid
            const gridHelper = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["GridHelper"](20, 20, 0x6b46c1, 0x3b3660);
            scene.add(gridHelper);
            // Lights
            const ambientLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AmbientLight"](0xffffff, 0.7);
            scene.add(ambientLight);
            const directionalLight = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DirectionalLight"](0xffffff, 0.5);
            directionalLight.position.set(5, 10, 7.5);
            scene.add(directionalLight);
            // Mock trains
            const trains = [
                {
                    id: "101",
                    color: 0x22c55e,
                    position: [
                        -3,
                        0.5,
                        -3
                    ]
                },
                {
                    id: "102",
                    color: 0xeab308,
                    position: [
                        0,
                        0.5,
                        0
                    ]
                },
                {
                    id: "103",
                    color: 0xef4444,
                    position: [
                        3,
                        0.5,
                        3
                    ]
                }
            ];
            trains.forEach({
                "StablingPage.useEffect": (train)=>{
                    const geometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BoxGeometry"](1, 1, 2);
                    const material = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MeshStandardMaterial"]({
                        color: train.color
                    });
                    const cube = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Mesh"](geometry, material);
                    cube.position.set(...train.position);
                    scene.add(cube);
                }
            }["StablingPage.useEffect"]);
            // Animate
            const animate = {
                "StablingPage.useEffect.animate": ()=>{
                    requestAnimationFrame(animate);
                    controls.update(); // required for damping
                    renderer.render(scene, camera);
                }
            }["StablingPage.useEffect.animate"];
            animate();
            // Resize handler
            const handleResize = {
                "StablingPage.useEffect.handleResize": ()=>{
                    if (!mountRef.current) return;
                    camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
                    camera.updateProjectionMatrix();
                    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
                }
            }["StablingPage.useEffect.handleResize"];
            window.addEventListener("resize", handleResize);
            // Cleanup
            return ({
                "StablingPage.useEffect": ()=>{
                    var _mountRef_current;
                    window.removeEventListener("resize", handleResize);
                    (_mountRef_current = mountRef.current) === null || _mountRef_current === void 0 ? void 0 : _mountRef_current.removeChild(renderer.domElement);
                }
            })["StablingPage.useEffect"];
        }
    }["StablingPage.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-2xl font-bold text-[#9F7AEA]",
                children: "Real-time Stabling Map"
            }, void 0, false, {
                fileName: "[project]/src/app/dashboard/stabling/page.tsx",
                lineNumber: 199,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-full h-[500px] rounded-lg border border-gray-700 overflow-hidden",
                ref: mountRef
            }, void 0, false, {
                fileName: "[project]/src/app/dashboard/stabling/page.tsx",
                lineNumber: 200,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/dashboard/stabling/page.tsx",
        lineNumber: 198,
        columnNumber: 5
    }, this);
}
_s(StablingPage, "V9/qkEdV8GfsDZk7lMTA1T8g5Ps=");
_c = StablingPage;
var _c;
__turbopack_context__.k.register(_c, "StablingPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_app_dashboard_stabling_page_tsx_ca21550e._.js.map