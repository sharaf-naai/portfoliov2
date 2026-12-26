import type { ArmorCells } from "./armorCells";

// Coordinates match the head crop in the 2400 × 1200 photographs.
export const crop = { x: 880, y: 144, width: 640, height: 704 };
export const cropStyle = {
  left: crop.x / 2400 * 100 + "%", top: crop.y / 1200 * 100 + "%",
  width: crop.width / 2400 * 100 + "%", height: crop.height / 1200 * 100 + "%",
};

export function layer(w: number, h: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  return canvas.getContext("2d")!;
}

export async function loadFace(face: HTMLImageElement) {
  const region = new Image();
  region.src = "/editorial/honor-face-mask.webp";
  await Promise.all([face.decode(), region.decode()]);
  if ([face, region].some(img => img.naturalWidth !== 2400 || img.naturalHeight !== 1200)) {
    throw new Error("Portrait dimensions must match");
  }
  const ctx = layer(crop.width, crop.height);
  ctx.drawImage(region, -crop.x, -crop.y);
  const mask = ctx.getImageData(0, 0, crop.width, crop.height);
  for (let i = 0; i < mask.data.length; i += 4) mask.data[i + 3] = mask.data[i];
  ctx.putImageData(mask, 0, 0);
  ctx.globalCompositeOperation = "source-in";
  ctx.drawImage(face, -crop.x, -crop.y);
  return { canvas: ctx.canvas, matte: mask.data };
}

export function programFor(sources: Record<string, HTMLCanvasElement | HTMLImageElement>, fragment: string, vertex?: string) {
  const canvas = document.createElement("canvas");
  canvas.width = crop.width;
  canvas.height = crop.height;
  const gl = canvas.getContext("webgl2", { antialias: false, depth: false });
  if (gl) {
    const program = gl.createProgram();
    const shaders = [
      [gl.VERTEX_SHADER, vertex ?? `#version 300 es
        out vec2 uv;
        void main() {
          vec2 p = vec2(gl_VertexID == 1 ? 2. : 0., gl_VertexID == 2 ? 2. : 0.);
          uv = vec2(p.x, 1. - p.y);
          gl_Position = vec4(p * 2. - 1., 0., 1.);
        }`],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const;
    for (const [type, source] of shaders) {
      const shader = gl.createShader(type);
      if (!shader) break;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.useProgram(program);
      const textures = Object.entries(sources).map(([name, source], unit) => {
        const texture = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.uniform1i(gl.getUniformLocation(program, name), unit);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
        return texture;
      });
      if (gl.getError() === gl.NO_ERROR) return {
        canvas, gl, program,
        draw() { gl.drawArrays(gl.TRIANGLES, 0, 3); },
        dispose() {
          textures.forEach(texture => gl.deleteTexture(texture));
          gl.deleteProgram(program);
        },
      };
      textures.forEach(texture => gl.deleteTexture(texture));
    }
    gl.deleteProgram(program);
  }
}

// Draw each open cell in place, then composite its displaced steel over the gap.
const vertex = `#version 300 es
  layout(location=0) in vec4 cell;
  layout(location=1) in vec4 motion;
  layout(location=2) in vec2 detail;
  uniform vec2 size;
  uniform bool moving;
  out vec2 source, destination;
  flat out float id, amount, glint;
  void main() {
    if (moving && cell.w >= 1.) { gl_Position = vec4(2.,2.,2.,1.); return; }
    vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1)*2.-1.;
    vec2 offset = corner*detail.y;
    source = (cell.xy+offset)/size;
    id = cell.z;
    amount = cell.w;
    glint = detail.x;
    if (moving) {
      float t = smoothstep(0.,.86,amount);
      float a = t*motion.z;
      mat2 rotate = mat2(cos(a),sin(a),-sin(a),cos(a));
      offset = rotate*offset*(1.-t*motion.w)+motion.xy*t;
    }
    destination = (cell.xy+offset)/size;
    gl_Position = vec4(destination*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
  }`;

const fragment = `#version 300 es
  precision highp float;
  uniform sampler2D skin, steel, regions;
  uniform bool moving;
  in vec2 source, destination;
  flat in float id, amount, glint;
  out vec4 color;
  void main() {
    ivec2 pos = ivec2(source*vec2(textureSize(regions,0)));
    vec3 code = texelFetch(regions,pos,0).rgb;
    if (dot(round(code.rg*255.),vec2(1.,256.)) != id) discard;
    vec4 human = texture(skin,destination);
    float alpha = human.a*smoothstep(.08,.24,amount);
    vec3 rgb = human.rgb;
    if (moving) {
      alpha = human.a*texture(skin,source).a*smoothstep(0.,.08,amount)*(1.-smoothstep(.18,1.,amount));
      float tilt = 4.*amount*(1.-amount);
      float light = tilt*glint*(.17+.83*code.b);
      rgb = texture(steel,source).rgb*(1.-.08*tilt)+light*vec3(1.,.81,.59);
    }
    color = vec4(rgb*alpha,alpha);
  }`;

export function renderer(face: HTMLCanvasElement, armor: HTMLImageElement, field: ArmorCells) {
  const { width, height } = crop;
  const steel = layer(width, height);
  steel.drawImage(armor, -crop.x, -crop.y);
  const regions = layer(width, height);
  const map = regions.createImageData(width, height);
  const { ids, visible } = field;
  for (let i=0; i<ids.length; i++) {
    const id = ids[i];
    map.data[i*4] = id & 255;
    map.data[i*4+1] = id >> 8;
    map.data[i*4+2] = ids[i-width] !== id || ids[i-1] !== id ? 255 : 0;
    map.data[i*4+3] = 255;
  }
  regions.putImageData(map, 0, 0);
  const output = programFor({ skin: face, steel: steel.canvas, regions: regions.canvas }, fragment, vertex);
  if (!output) return canvasRenderer(face, field);
  const { gl, program } = output;
  const moving = gl.getUniformLocation(program, "moving");
  gl.uniform2f(gl.getUniformLocation(program, "size"), width, height);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const stride = 10;
  const data = new Float32Array(visible.length*stride);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
  for (let i=0; i<3; i++) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, i===2 ? 2 : 4, gl.FLOAT, false, stride*4, i*16);
    gl.vertexAttribDivisor(i, 1);
  }
  return {
    canvas: output.canvas,
    draw() {
      let n = 0;
      for (const cell of visible) {
        if (!cell.amount) continue;
        data[n++] = cell.x;
        data[n++] = cell.y;
        data[n++] = cell.id;
        data[n++] = cell.amount;
        data[n++] = cell.dx*cell.travel;
        data[n++] = cell.dy*cell.travel;
        data[n++] = cell.rotation*(.16 + .84*cell.force);
        data[n++] = cell.shrink;
        data[n++] = cell.glint*(.45 + .75*cell.force);
        data[n++] = cell.extent;
      }
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (!n) return;
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, n);
      gl.uniform1i(moving, 0);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n/stride);
      gl.uniform1i(moving, 1);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n/stride);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      output.dispose();
    },
  };
}

// Without WebGL retain the same individual timings and geometry, without motion.
export function canvasRenderer(face: HTMLCanvasElement, field: ArmorCells) {
  const ctx = layer(crop.width, crop.height);
  const mask = ctx.createImageData(crop.width, crop.height);
  const opacity = new Uint8ClampedArray(field.count);
  return {
    canvas: ctx.canvas,
    draw() {
      for (const cell of field.visible) opacity[cell.id] = cell.amount*255;
      for (let i=0; i<field.ids.length; i++) mask.data[i*4+3] = opacity[field.ids[i]];
      ctx.putImageData(mask, 0, 0);
      ctx.globalCompositeOperation = "source-in";
      ctx.drawImage(face, 0, 0);
    },
    dispose() { ctx.canvas.width = 0; },
  };
}
