import { motion } from "./motion";
import * as THREE from "three";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";

// The drawing is aligned to the same 120-unit coordinate system as the solid.
function blueprint() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  const pen = canvas.getContext("2d")!;
  pen.scale(1024 / 156, 1024 / 156);
  pen.translate(18,18);
  pen.strokeStyle = pen.fillStyle = "#d9bc87";
  pen.lineWidth = .26;
  pen.globalAlpha = .79;
  for (const x of [2,9,41,60,79,111,118]) { pen.moveTo(x,-12); pen.lineTo(x,132); }
  for (const y of [6,16,42,50,64,92,102,115]) { pen.moveTo(-12,y); pen.lineTo(132,y); }
  pen.stroke();
  pen.globalAlpha = 1;
  pen.lineWidth = .34;
  pen.beginPath();
  pen.moveTo(2,-5); pen.lineTo(118,-5);
  pen.moveTo(9,123); pen.lineTo(111,123);
  for (const x of [2,9,41,79,111,118]) {
    const y = x === 2 || x === 118 ? -5 : 123;
    pen.moveTo(x-1.6,y+1.6); pen.lineTo(x+1.6,y-1.6);
  }
  pen.stroke();
  pen.font = "5px Geist, sans-serif";
  pen.textAlign = "center";
  pen.fillText("116",60,-8);
  pen.fillText("32",25,130); pen.fillText("38",60,130); pen.fillText("32",95,130);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(156,156), new THREE.MeshBasicMaterial({
    map, transparent: true, depthWrite: false, depthTest: false,
  }));
}

const vertexShader = `
  attribute vec3 bary;
  uniform float split, arrival;
  varying vec3 point, norm, eye, edge;
  varying float face;
  void main(){
    edge = bary;
    point = position;
    face = abs(normal.z);
    vec3 pos = position;
    if(abs(normal.z) > .9999) pos.z += sign(normal.z)*split;
    pos.z *= arrival;
    vec4 mv = modelViewMatrix * vec4(pos,1.);
    norm = normalMatrix * normal;
    eye = -mv.xyz;
    gl_Position = projectionMatrix * mv;
  }`;

// Analytic softboxes keep the reflections continuous without an environment-map pass.
const fragmentShader = `
  uniform vec4 leading, trailing;
  uniform vec2 mouse;
  uniform float arrival, gild, press;
  varying vec3 point, norm, eye, edge;
  varying float face;
  float hash(vec2 p){
    vec3 q = fract(p.xyx * vec3(.1031,.103,.0973));
    q += dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float noise(vec2 p){
    vec2 a=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(a),hash(a+vec2(1,0)),f.x),mix(hash(a+vec2(0,1)),hash(a+1.),f.x),f.y);
  }
  float stone(vec2 p, float grit){
    vec2 q=p*3.;
    float f=0.,a=.54;
    for(int i=0;i<5;i++){
      f+=a*noise(q);
      q=mat2(1.76,-1.17,1.17,1.76)*q+9.7;
      a*=.5;
    }
    float seam=abs(sin(p.x*5.+p.y*7.+f*6.+.06*grit));
    return .946+.10*f-.08*exp(-seam*29.)-.029*exp(-seam*6.);
  }
  float strip(float x,float width){return exp(-x*x/(width*width));}
  void main(){
    vec3 n=normalize(norm), v=normalize(eye);
    vec2 p=(point.xy+point.z*vec2(.41,.17))/116.;
    vec3 L=normalize(vec3(-.71+mouse.x*.37,1.1+mouse.y*.27,.94));
    float diffuse=max(0.,dot(n,L));
    float grain=hash(floor(p*580.))-.5;
    float grit=noise(p*92.)-.5;
    float bevel=4.*face*(1.-face);
    vec3 r=reflect(-v,n);
    float rim=pow(1.-abs(dot(n,v)),3.);
    float side=1.-smoothstep(7.7,8.9,abs(point.z));
    float key=.47+.53*diffuse+.26*p.y-.11*p.x-.28*side;
    float polish=pow(max(0.,dot(n,normalize(v+L))),16.)*(.06+.034*grit);
    vec3 ivory=vec3(1.,.932,.815)*key*stone(p,grit)+grain*.031+rim*.095;
    ivory+=polish+bevel*(.06+.12*diffuse);
    float u=r.x-.48*r.y+.34*p.x-.24*p.y-mouse.x*.28;
    float panel=strip(u+.32,.29)*.55+strip(u-.56,.105)*.85+strip(r.y-.73,.15)*.7;
    // Attenuate the brush grain as the projected stroke falls below one pixel.
    float brush=(noise(p*vec2(21.,460.))-.5)/(1.+460.*fwidth(p.y));
    float rough=1.+.06*grit+.08*brush;
    float band=strip(u+.48,.128*rough)*.48+strip(u-.35,.087*rough)*.63;
    float edgeLight=strip(u+.36,.024*rough)*.47+strip(u-.28,.014*rough)*.38;
    float ceiling=strip(r.y+p.y*.32-.09,.12);
    vec3 metal=vec3(.052,.049,.055)+vec3(.85,.88,.92)*(band+.16*panel)+rim*.29;
    metal+=vec3(1.,.89,.73)*(edgeLight+ceiling*.56);
    metal+=vec3(.46,.012,.023)*strip(u+.05,.095)*max(.08,.48-p.y);
    metal=mix(metal,vec3(.96,.79,.58)*(.13+panel+diffuse*.56),side*.86);
    metal+=vec3(1.,.84,.63)*bevel*(.085+.19*panel)+brush*.046+grain*.012;
    metal-=max(metal-.88,0.)*.63;
    vec3 graphite=vec3(.125,.134,.15)*(.44+diffuse+p.y)+panel*.23+rim*.15+grain*.024;
    graphite*=1.-side*(.33-.027*point.z);
    graphite+=bevel*(.12+.24*diffuse);
    vec3 d=smoothstep(vec3(0.),max(fwidth(edge)*.84,vec3(.0001)),edge);
    float wire=1.-min(min(d.x,d.y),d.z);
    // Cross sections at the terminal and the two ends of the web (SVG y = 16, 42, 64).
    vec3 cuts=abs(60.-point.y-vec3(16.,42.,64.));
    float section=1.-smoothstep(0.,max(.001,fwidth(point.y)),min(cuts.x,min(cuts.y,cuts.z)));
    graphite=mix(graphite,vec3(.81,.82,.82),max(section*.43,wire*(.19+.22*side)));
    vec3 gold=vec3(.82,.65,.41);
    vec4 weights=mix(leading,trailing,smoothstep(-.42,.42,p.x-.31*p.y));
    vec3 color=ivory*weights.x+gold*(.43+.23*diffuse)*weights.y+graphite*weights.z+metal*weights.w;
    float sheen=(.46*panel+.26*ceiling)*(1.-press);
    vec3 foil=gold*(.83+.29*p.y-.16*p.x+.15*brush+.065*grit+sheen);
    foil+=bevel*(diffuse-.24)*.42+grain*.024;
    gl_FragColor=vec4(mix(color,foil,gild),arrival*(1.-.71*weights.y*(1.-gild)));
  }`;

export function createSculpture(stage: HTMLElement, svg: string) {
  const [shape] = new SVGLoader().parse(svg).paths[0].toShapes();
  if (shape.holes.length !== 2) throw new Error("Missing visor openings");
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) throw new Error("WebGL unavailable");
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26,1,1,600);
  const solid = new THREE.ExtrudeGeometry(shape, {
    depth: 16, bevelSize: .72, bevelThickness: .9, bevelSegments: 3, curveSegments: 1,
  });
  solid.translate(-60,-60,-8).rotateX(Math.PI);
  const vertices = solid.attributes.position.count;
  const bary = new Float32Array(vertices*3);
  for (let i=0; i<vertices; i++) bary[i*3+i%3]=1;
  // ExtrudeGeometry emits each wall quad as ABD, BCD. Suppress only the shared BD diagonal.
  const walls = solid.groups[1];
  for (let i=walls.start; i<walls.start+walls.count; i+=6) {
    for (let k=0;k<3;k++) {
      bary[(i+k)*3] = 1;
      bary[(i+3+k)*3+1] = 1;
    }
  }
  solid.setAttribute("bary", new THREE.BufferAttribute(bary,3));
  const uniforms = {
    leading: { value: new THREE.Vector4() }, trailing: { value: new THREE.Vector4() },
    mouse: { value: new THREE.Vector2() },
    gild: { value: 0 }, press: { value: 0 }, split: { value: 0 }, arrival: { value: 1 },
  };
  const surface = new THREE.ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true });
  const mesh = new THREE.Mesh(solid,surface);
  // Trace the actual face contours. Dihedral thresholds lose edges on the bevels.
  const points: THREE.Vector3[] = [];
  for (const contour of [shape,...shape.holes]) {
    const loop = contour.getPoints();
    loop.forEach((pt,i) => {
      const next = loop[(i+1)%loop.length];
      points.push(new THREE.Vector3(pt.x-60,60-pt.y,8.9),new THREE.Vector3(next.x-60,60-next.y,8.9));
    });
  }
  const edges = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(points),
    new THREE.LineBasicMaterial({ color: 0xe5c28b, transparent: true, depthTest: false }));
  const brass = edges.material.color.clone();
  const silver = new THREE.Color(0xc3c9cd);
  const guides = blueprint();
  guides.renderOrder = 2;
  edges.renderOrder = 1;
  mesh.add(edges,guides);
  scene.add(mesh);
  stage.append(canvas);
  canvas.addEventListener("webglcontextlost", () => stage.removeAttribute("data-ready"));
  return {
    resize(size: number) {
      const limit = matchMedia(motion.compact).matches || navigator.hardwareConcurrency <= 4 ? 1.25 : 2;
      const ratio = Math.min(devicePixelRatio,limit,1200/size);
      if (renderer.getPixelRatio() !== ratio) renderer.setPixelRatio(ratio);
      // Resetting a canvas clears its last frame, even when its size is unchanged.
      if (canvas.width !== Math.floor(size * ratio) || canvas.height !== Math.floor(size * ratio)) {
        renderer.setSize(size,size,false);
      }
    },
    draw(w: number[], x: number, y: number, hover: number, turn: number, arrival: number, construction: number, gild = 0, press = 0) {
      uniforms.gild.value = gild;
      uniforms.press.value = press;
      const free = 1-gild;
      mesh.scale.z = 1-.94*press;
      x *= free;
      y *= free;
      hover *= free;
      turn *= free;
      uniforms.leading.value.fromArray(w);
      uniforms.trailing.value.fromArray(w,4);
      uniforms.mouse.value.set(x,y);
      uniforms.arrival.value = arrival;
      uniforms.split.value = hover*w[2]*9;
      mesh.rotation.set((.085 + .13*y)*arrival,(-.24*w[0]-.045*w[1]-.32*w[2]-.14*w[3]+x*(.11+.1*w[3])+.48*turn)*arrival,0);
      mesh.rotation.x *= free;
      mesh.rotation.y *= free;
      camera.position.z = 343+38*turn;
      guides.position.set(x*1.7,y*1.7,8.9+hover*4);
      guides.material.opacity = Math.max(w[1],construction)*free;
      // The contour travels with the separated front plate, including both visor cuts.
      const graphite = (w[2]+w[6])*.5;
      edges.position.z = uniforms.split.value;
      edges.material.color.copy(brass).lerp(silver,graphite);
      edges.material.opacity = Math.max(w[1],construction,graphite*.94)*free;
      edges.visible = edges.material.opacity > 0;
      guides.visible = guides.material.opacity > 0;
      renderer.render(scene,camera);
      if (!context.isContextLost() && !stage.hasAttribute("data-ready")) stage.dataset.ready = "";
    },
    dispose() {
      for (const item of [solid,surface,edges.geometry,edges.material,guides.geometry,guides.material.map,guides.material,renderer]) item?.dispose();
      canvas.remove();
      stage.removeAttribute("data-ready");
    },
  };
}
