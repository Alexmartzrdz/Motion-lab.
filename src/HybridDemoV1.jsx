import React, { useEffect, useRef } from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig
} from "remotion";
import * as THREE from "three";

export default function HybridDemoV1() {
  const mount = useRef(null);
  const world = useRef(null);
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  useEffect(() => {
    const scene = new THREE.Scene();

    scene.background = new THREE.Color("#a8d9ef");
    scene.fog = new THREE.Fog("#a8d9ef", 18, 45);

    const camera = new THREE.PerspectiveCamera(
      38, width / height, 0.1, 100
    );

    const renderer = new THREE.WebGLRenderer({
      antialias: true
    });

    renderer.setSize(width, height);
    renderer.setPixelRatio(1);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    mount.current.appendChild(renderer.domElement);

    scene.add(
      new THREE.HemisphereLight(
        0xfff4d6, 0x80965a, 2.2
      )
    );

    const sun = new THREE.DirectionalLight(
      0xffe1a1, 3
    );

    sun.position.set(-5, 10, 6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);

    sun.shadow.camera.left = -10;
    sun.shadow.camera.right = 10;
    sun.shadow.camera.top = 10;
    sun.shadow.camera.bottom = -10;

    scene.add(sun);

    function mesh(geometry, color, parent, x, y, z) {
      const material = new THREE.MeshToonMaterial({
        color
      });

      const obj = new THREE.Mesh(
        geometry, material
      );

      obj.position.set(x, y, z);
      obj.castShadow = true;
      obj.receiveShadow = true;

      parent.add(obj);

      return obj;
    }

    function sphere(parent, color, x, y, z, sx, sy, sz) {
      const obj = mesh(
        new THREE.SphereGeometry(1, 32, 24),
        color, parent, x, y, z
      );

      obj.scale.set(sx, sy, sz);

      return obj;
    }

    function box(parent, color, x, y, z, w, h, d) {
      return mesh(
        new THREE.BoxGeometry(w, h, d),
        color, parent, x, y, z
      );
    }

    // TERRENO

    box(
      scene, 0x83ad48,
      0, -0.3, 0,
      40, 0.6, 40
    );

    // GALLINERO

    const coop = new THREE.Group();

    coop.position.set(-3, 0, -4);

    scene.add(coop);

    box(
      coop, 0xb96a38,
      0, 1.5, 0,
      3.4, 3, 2.6
    );

    box(
      coop, 0x53301e,
      0, 0.9, 1.32,
      1, 1.8, 0.05
    );

    const roof = mesh(
      new THREE.CylinderGeometry(0, 2.7, 1.7, 4),
      0x963d28,
      coop,
      0, 3.7, 0
    );

    roof.rotation.y = Math.PI / 4;

    for (let i = 0; i < 10; i++) {
      box(
        coop, 0x9b512b,
        -1.5 + i * 0.33,
        1.5, 1.31,
        0.025, 3, 0.025
      );
    }

    // VENTANA

    box(
      coop, 0x60371f,
      1, 2.05, 1.34,
      0.75, 0.75, 0.08
    );

    box(
      coop, 0x8bc9e5,
      1, 2.05, 1.39,
      0.58, 0.58, 0.04
    );

    // CERCA

    for (let i = 0; i < 15; i++) {
      box(
        scene, 0xd7ac71,
        -7 + i, 0.7, -6,
        0.18, 1.4, 0.2
      );
    }

    for (const y of [0.45, 1.05]) {
      box(
        scene, 0xd7ac71,
        0, y, -6,
        14, 0.16, 0.15
      );
    }

    // ÁRBOLES

    for (let i = 0; i < 6; i++) {
      const tree = new THREE.Group();

      tree.position.set(
        -8 + i * 3.2,
        0,
        -9 - (i % 2) * 2
      );

      scene.add(tree);

      mesh(
        new THREE.CylinderGeometry(0.16, 0.28, 2.8, 10),
        0x79502e,
        tree,
        0, 1.4, 0
      );

      sphere(
        tree, 0x478b39,
        0, 3.2, 0,
        1.3, 1.5, 1.2
      );

      sphere(
        tree, 0x6da944,
        0.7, 3.1, 0.3,
        0.8, 1, 0.8
      );
    }

    // VEGETACIÓN

    const grasses = [];

    for (let i = 0; i < 100; i++) {
      const x = Math.sin(i * 71.3) * 9;
      const z = Math.cos(i * 43.7) * 8;

      if (Math.hypot(x, z) < 2.3) continue;

      const grass = mesh(
        new THREE.ConeGeometry(0.09, 0.35, 4),
        i % 2 ? 0x568c35 : 0x9bc653,
        scene,
        x, 0.17, z
      );

      grasses.push(grass);
    }

    // NIDO

    const nest = new THREE.Group();

    scene.add(nest);

    sphere(
      nest, 0x93612d,
      0, 0.16, 0,
      1.3, 0.2, 1.05
    );

    for (let i = 0; i < 100; i++) {
      const a = i * 2.399;
      const r = 0.75 + (i % 7) * 0.07;

      const straw = mesh(
        new THREE.CylinderGeometry(
          0.025, 0.04, 0.65, 6
        ),
        i % 2 ? 0xe3b65c : 0xb88b42,
        nest,
        Math.cos(a) * r,
        0.23 + (i % 5) * 0.035,
        Math.sin(a) * r * 0.8
      );

      straw.rotation.z = Math.PI / 2;
      straw.rotation.y = a;
    }

    // HUEVO

    const egg = new THREE.Group();

    egg.position.y = 0.95;

    scene.add(egg);

    const lower = mesh(
      new THREE.SphereGeometry(
        0.68, 48, 32,
        0, Math.PI * 2,
        Math.PI / 2, Math.PI / 2
      ),
      0xffe7bd,
      egg,
      0, 0, 0
    );

    lower.scale.y = 1.3;
    lower.material.side = THREE.DoubleSide;

    const upper = mesh(
      new THREE.SphereGeometry(
        0.68, 48, 32,
        0, Math.PI * 2,
        0, Math.PI / 2
      ),
      0xffe7bd,
      egg,
      0, 0, 0
    );

    upper.scale.y = 1.3;
    upper.material.side = THREE.DoubleSide;

    // POLLITO TRIDIMENSIONAL

    const chick = new THREE.Group();

    scene.add(chick);

    sphere(
      chick, 0xffcf35,
      0, 0.48, 0,
      0.52, 0.58, 0.46
    );

    const head = new THREE.Group();

    head.position.set(0, 1.12, 0.13);

    chick.add(head);

    sphere(
      head, 0xffdc48,
      0, 0, 0,
      0.48, 0.45, 0.43
    );

    // OJOS

    const eyes = [];

    for (const side of [-1, 1]) {
      const eye = new THREE.Group();

      eye.position.set(
        side * 0.21,
        0.07,
        0.34
      );

      head.add(eye);

      sphere(
        eye, 0xffffff,
        0, 0, 0,
        0.14, 0.17, 0.09
      );

      sphere(
        eye, 0x30251b,
        0, 0, 0.08,
        0.075, 0.105, 0.045
      );

      sphere(
        eye, 0xffffff,
        -0.025, 0.04, 0.12,
        0.025, 0.025, 0.02
      );

      eyes.push(eye);
    }

    // PICO

    const beak = mesh(
      new THREE.ConeGeometry(0.14, 0.27, 4),
      0xf18a22,
      head,
      0, -0.09, 0.49
    );

    beak.rotation.x = Math.PI / 2;

    // PLUMAS DE LA CABEZA

    for (let i = 0; i < 3; i++) {
      const feather = sphere(
        head, 0xffcf35,
        -0.1 + i * 0.1,
        0.43, -0.05,
        0.07, 0.19, 0.08
      );

      feather.rotation.z = (i - 1) * 0.3;
    }

    // ALAS ARTICULADAS

    const leftWing = new THREE.Group();
    const rightWing = new THREE.Group();

    leftWing.position.set(-0.43, 0.7, 0);
    rightWing.position.set(0.43, 0.7, 0);

    chick.add(leftWing);
    chick.add(rightWing);

    sphere(
      leftWing, 0xeeb627,
      -0.06, -0.13, 0,
      0.17, 0.32, 0.3
    );

    sphere(
      rightWing, 0xeeb627,
      0.06, -0.13, 0,
      0.17, 0.32, 0.3
    );

    // COLA

    for (let i = 0; i < 3; i++) {
      const tail = sphere(
        chick, 0xf3bd25,
        (i - 1) * 0.13,
        0.6, -0.43,
        0.12, 0.27, 0.12
      );

      tail.rotation.x = -0.65;
    }

    // PATAS ARTICULADAS

    const legs = [];

    for (const side of [-1, 1]) {
      const leg = new THREE.Group();

      leg.position.set(
        side * 0.2, 0.14, 0
      );

      chick.add(leg);

      mesh(
        new THREE.CylinderGeometry(
          0.045, 0.05, 0.25, 12
        ),
        0xe88b24,
        leg,
        0, 0, 0
      );

      for (let i = 0; i < 3; i++) {
        const toe = sphere(
          leg, 0xe88b24,
          (i - 1) * 0.065,
          -0.12, 0.09,
          0.045, 0.04, 0.14
        );

        toe.rotation.y = (i - 1) * 0.35;
      }

      legs.push(leg);
    }

    // PARTÍCULAS DEL CASCARÓN

    const particles = [];

    for (let i = 0; i < 24; i++) {
      const piece = mesh(
        new THREE.IcosahedronGeometry(
          0.035 + (i % 4) * 0.012, 0
        ),
        0xffe7bd,
        scene,
        0, 0, 0
      );

      piece.visible = false;

      particles.push(piece);
    }

    world.current = {
      scene,
      camera,
      renderer,
      egg,
      upper,
      lower,
      chick,
      head,
      eyes,
      leftWing,
      rightWing,
      legs,
      grasses,
      particles
    };

    return () => {
      scene.traverse(obj => {
        if (obj.geometry) {
          obj.geometry.dispose();
        }

        if (obj.material) {
          obj.material.dispose();
        }
      });

      renderer.dispose();
      renderer.domElement.remove();

      world.current = null;
    };
  }, [width, height]);

  useEffect(() => {
    if (!world.current) return;

    const w = world.current;
    const t = frame / fps;

    const clamp = n =>
      Math.max(0, Math.min(1, n));

    const smooth = n => {
      const x = clamp(n);

      return x * x * (3 - 2 * x);
    };

    const hatch = smooth((t - 4) / 3);
    const emerge = smooth((t - 5) / 4);
    const walk = smooth((t - 12) / 12);

    // MOVIMIENTO DEL HUEVO

    w.egg.rotation.z =
      Math.sin(t * 13) *
      0.075 *
      (1 - hatch);

    // APERTURA DEL CASCARÓN

    w.upper.position.y =
      hatch * 0.45;

    w.upper.position.x =
      hatch * 1.15;

    w.upper.rotation.z =
      hatch * -1.9;

    // NACIMIENTO

    w.chick.visible = t >= 5;

    w.chick.scale.setScalar(
      0.55 + emerge * 0.45
    );

    const walking =
      t > 12 && t < 24 ? 1 : 0;

    w.chick.position.set(
      walk * 2.3,
      0.25 + emerge * 0.55 -
      walk * 0.8 +
      Math.abs(Math.sin(t * 9)) *
      0.065 * walking,
      walk * 1.1
    );

    w.chick.rotation.y =
      walk * 0.65 +
      Math.sin(t * 0.8) * 0.12;

    // CABEZA

    w.head.rotation.z =
      Math.sin(t * 2) * 0.09;

    w.head.rotation.y =
      Math.sin(t * 1.6) * 0.2;

    // PARPADEO

    const blink =
      Math.pow(
        Math.max(0, Math.cos(t * 2)),
        60
      );

    w.eyes.forEach(eye => {
      eye.scale.y = 1 - blink * 0.92;
    });

    // ALAS

    w.leftWing.rotation.z =
      -0.2 - Math.sin(t * 9) * 0.25;

    w.rightWing.rotation.z =
      0.2 + Math.sin(t * 9) * 0.25;

    // CAMINATA

    w.legs[0].rotation.x =
      Math.sin(t * 9) * 0.55 * walking;

    w.legs[1].rotation.x =
      -Math.sin(t * 9) * 0.55 * walking;

    // VIENTO

    w.grasses.forEach((grass, i) => {
      grass.rotation.z =
        Math.sin(t * 2 + i) * 0.2;
    });

    // PARTÍCULAS

    const burst = t - 4.8;

    w.particles.forEach((piece, i) => {
      piece.visible =
        burst >= 0 && burst < 1.3;

      const p = Math.max(0, burst);
      const angle = i * 2.399;

      piece.position.set(
        Math.cos(angle) * p * 1.5,
        Math.max(
          0.2,
          1.5 + p * 1.8 - p * p * 2.5
        ),
        Math.sin(angle) * p * 1.5
      );

      piece.rotation.set(
        p * 5 + i,
        p * 3,
        p * 7
      );
    });

    // CÁMARA CINEMATOGRÁFICA

    const angle =
      0.35 - t * 0.018;

    const distance =
      5.8 -
      Math.sin(t / 30 * Math.PI) * 0.9;

    w.camera.position.set(
      Math.sin(angle) * distance +
      walk * 1.5,
      2.5 - emerge * 0.35,
      Math.cos(angle) * distance +
      walk * 0.5
    );

    w.camera.lookAt(
      walk * 2,
      0.95 + emerge * 0.25,
      walk * 0.7
    );

    w.renderer.render(
      w.scene,
      w.camera
    );
  }, [frame, fps, width, height]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#a8d9ef"
      }}
    >
      <div
        ref={mount}
        style={{
          width: "100%",
          height: "100%",
          overflow: "hidden"
        }}
      />
    </AbsoluteFill>
  );
}
