import { cameraDistance, rimWidth, bevel, front } from "./galleryMath";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { exhibits } from "@/lib/exhibits";

function moulding(h: number) {
  const outline = new THREE.Shape();
  const recess = new THREE.Path();
  const a = .5 + rimWidth, b = h / 2 + rimWidth;
  outline.moveTo(-a,-b).lineTo(a,-b).lineTo(a,b).lineTo(-a,b).closePath();
  recess.moveTo(-.5,-h/2).lineTo(-.5,h/2).lineTo(.5,h/2).lineTo(.5,-h/2).closePath();
  outline.holes.push(recess);
  return new THREE.ExtrudeGeometry(outline, {
    depth: front - 2 * bevel, bevelSize: bevel, bevelThickness: 2 * bevel, bevelSegments: 3,
  });
}

function corners(h: number) {
  const points: THREE.Vector3[] = [];
  for (const sx of [-1,1]) for (const sy of [-1,1]) {
    const path = [[0,23],[17,23],[17,14],[11,14],[11,18],[6,18],[6,6],[23,6],[23,0]];
    for (let i = 1; i < path.length; i++) {
      for (const [x,y] of [path[i-1], path[i]]) points.push(new THREE.Vector3(sx*(.5-x*.001),sy*(h/2-y*.001),front));
    }
  }
  return new THREE.BufferGeometry().setFromPoints(points);
}

export function createScene(stage: HTMLElement, images: HTMLImageElement[], works: ReturnType<typeof exhibits>, wake: () => void) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) throw new Error("WebGL unavailable");
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, .1, 8);
  const room = new RoomEnvironment();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(room, .04, .1, 100, { size: 64 });
  scene.environment = environment.texture;
  scene.environmentIntensity = .43;
  room.dispose();
  pmrem.dispose();
  const lamp = new THREE.PointLight(0xffecd4, 1.25);
  lamp.position.set(0,.6,.7);
  scene.add(lamp);
  const plane = new THREE.PlaneGeometry();
  const metal = new THREE.MeshStandardMaterial({ color: 0xa18458, metalness: .88, roughness: .38, transparent: true });
  const engraving = new THREE.LineBasicMaterial({ color: 0xb1966a, transparent: true, opacity: .82 });
  let rim = moulding(1), detail = corners(1), ratio = 1;
  const pieces = images.map((image, i) => {
    const texture: THREE.Texture = new THREE.Texture(image);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    const uniforms = {
      photo: { value: texture }, film: { value: texture }, fade: { value: 0 },
      crop: { value: new THREE.Vector2() }, pointer: { value: new THREE.Vector2() },
      reveal: { value: 1 }, opacity: { value: 1 }, focus: { value: 0 }, intensity: { value: 1 },
    };
    const surface = new THREE.ShaderMaterial({
      uniforms, transparent: true,
      vertexShader: `
        varying vec2 st;
        void main() {
          st = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        }`,
      fragmentShader: `
        varying vec2 st;
        uniform sampler2D photo, film;
        uniform vec2 crop, pointer;
        uniform float focus, intensity, fade, reveal, opacity;
        void main() {
          vec2 p = st - .5;
          vec2 d = p - pointer;
          vec2 lens = d * exp(-7. * dot(d,d)) * .038;
          vec2 uv = .5 + crop * (p - focus * (.024*p + .016*pointer + lens));
          vec3 color = texture2D(photo, uv).rgb;
          if (fade > 0.) color = mix(color, texture2D(film, st).rgb, fade);
          color *= intensity * intensity * (1. - .32 * dot(p,p));
          float edge = min(.5 - abs(p.x), .5 - abs(p.y));
          color *= mix(.52, 1., smoothstep(.001, .009, edge));
          gl_FragColor = vec4(mix(vec3(.06), color, .65 + .35 * reveal), opacity);
          #include <colorspace_fragment>
        }`,
    });
    const print = new THREE.Mesh(plane, surface);
    const frame = new THREE.Mesh(rim, metal.clone());
    const ornament = new THREE.LineSegments(detail, engraving.clone());
    print.position.z = .006;
    const group = new THREE.Group();
    group.add(print, frame, ornament);
    scene.add(group);
    let video: HTMLVideoElement | undefined;
    let timer = 0, hovering = false, mix = 0, last = 0;
    function preview(active: boolean) {
      if (!works[i].video || hovering === active) return;
      hovering = active;
      clearTimeout(timer);
      if (!active) {
        video?.pause();
        return;
      }
      timer = window.setTimeout(() => {
        if (!video) {
          video = document.createElement("video");
          video.muted = video.loop = video.playsInline = true;
          video.src = works[i].video;
          uniforms.film.value = new THREE.VideoTexture(video);
          uniforms.film.value.colorSpace = THREE.SRGBColorSpace;
        }
        video.play().then(wake).catch(() => {});
      }, 250);
    }
    function animateVideo(now: number) {
      if (!video) return false;
      const playing = hovering && !video.paused && video.readyState >= 2;
      const delta = Math.min(60, now - last) / 440;
      last = now;
      mix = Math.min(1, Math.max(0, mix + (playing ? delta : -delta)));
      uniforms.fade.value = mix * mix * (3 - 2 * mix);
      return playing || mix > 0;
    }
    return { group, frame, print, ornament, uniforms, preview, animateVideo, dispose() {
      preview(false);
      if (uniforms.film.value !== texture) uniforms.film.value.dispose();
      frame.material.dispose();
      ornament.material.dispose();
      texture.dispose();
      surface.dispose();
    } };
  });

  let lost = false;
  canvas.addEventListener("webglcontextlost", () => {
    lost = true;
    stage.classList.remove("rendered");
    canvas.remove();
  });
  stage.prepend(canvas);
  return {
    flush() { context.flush(); },
    resolution(dpr: number) { renderer.setPixelRatio(dpr); },
    resize(w: number, h: number, width: number, height: number, dpr: number) {
      if (renderer.getPixelRatio() !== dpr) renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(h / (2 * cameraDistance * width)));
      camera.updateProjectionMatrix();
      if (ratio !== height / width) {
        ratio = height / width;
        rim.dispose();
        detail.dispose();
        rim = moulding(ratio);
        detail = corners(ratio);
      }
      pieces.forEach(({ frame, ornament, uniforms }, i) => {
        frame.geometry = rim;
        ornament.geometry = detail;
        const aspect = ratio * images[i].naturalWidth / images[i].naturalHeight;
        uniforms.crop.value.set(Math.min(1, 1/aspect), Math.min(1, aspect));
      });
    },
    place(i: number, left: number, z: number, angle: number, brightness: number, focus: number, x: number, y: number, zoom: number, reveal: number, open: number, retreat: number, active: boolean) {
      const { group, frame, print, ornament, uniforms, preview } = pieces[i];
      const alpha = Math.abs(left) < .5 ? 1 : open * (1 - retreat);
      group.visible = alpha > 0;
      uniforms.opacity.value = alpha;
      uniforms.reveal.value = reveal;
      // Overscan the photograph behind the curved mask until the bevel takes over.
      print.scale.set(zoom, ratio * zoom, 1);
      frame.visible = zoom === 1;
      frame.material.opacity = alpha;
      ornament.material.opacity = .82 * alpha * open;
      group.position.set(left, 0, z);
      group.rotation.set(-y * focus * .018, angle, 0);
      uniforms.intensity.value = brightness;
      uniforms.pointer.value.set(x, -y);
      uniforms.focus.value = focus;
      if (z > -.33) lamp.position.set(1.6 * x * focus, .6 - 1.4 * y * focus, .7 - .18 * focus);
      preview(active);
    },
    draw(sway: number, pull: number) {
      if (lost) return false;
      camera.position.set(sway, 0, cameraDistance + Math.abs(sway) + pull);
      camera.lookAt(0, 0, 0);
      const now = performance.now();
      let playing = false;
      for (const piece of pieces) if (piece.animateVideo(now)) playing = true;
      renderer.render(scene, camera);
      if (!stage.classList.contains("rendered")) stage.classList.add("rendered");
      return playing;
    },
    pause() { pieces.forEach(piece => piece.preview(false)); },
    dispose() {
      pieces.forEach(piece => piece.dispose());
      for (const resource of [plane, rim, detail, metal, engraving, environment, renderer]) resource.dispose();
      canvas.remove();
      stage.classList.remove("rendered");
    },
  };
}
