import { crop, layer, programFor } from "./portraitBrush";

export const duration = 3000;

function head(image: HTMLImageElement) {
  const ctx = layer(crop.width, crop.height);
  ctx.drawImage(image, -crop.x, -crop.y);
  return ctx.canvas;
}

// scripts/formation.mjs bakes the plate, visor and botanical timing into RGB.
export async function coronation(human: HTMLImageElement, armor: HTMLImageElement) {
  const formation = new Image();
  formation.src = "/editorial/honor-formation.webp";
  await Promise.all([human.decode(), armor.decode(), formation.decode()]);
  if (formation.naturalWidth !== crop.width || formation.naturalHeight !== crop.height ||
      [human, armor].some(img => img.naturalWidth !== 2400 || img.naturalHeight !== 1200)) {
    throw new Error("Formation map and portraits must be registered");
  }
  const skin = head(human), steel = head(armor);
  const output = programFor({ skin, steel, formation }, `#version 300 es
    precision highp float;
    uniform sampler2D skin, steel, formation;
    uniform float progress;
    in vec2 uv;
    out vec4 color;

    vec2 stages(vec3 code, float t) {
      float start = code.r * 10.;
      float leaf = 2100. + 3. * (mod(code.b,128.)-1.);
      return vec2(smoothstep(start,start+code.g,t),
                  code.b == 0. ? 1. : smoothstep(leaf,leaf+130.,t));
    }
    void main() {
      float t = progress * 3000.;
      ivec2 pos = ivec2(gl_FragCoord.xy);
      pos.y = textureSize(formation,0).y-1-pos.y;
      vec3 code = round(texelFetch(formation,pos,0).rgb*255.);
      vec2 phase = stages(code,t);
      for (int i=0; i<4; i++) {
        ivec2 offset = ivec2(i==0?1:i==1?-1:0,i==2?1:i==3?-1:0);
        vec3 cell = round(texelFetch(formation,pos+offset,0).rgb*255.);
        phase += .22*stages(cell,t);
      }
      phase /= 1.88;
      vec3 metal = texture(steel,uv).rgb;
      // The hair extends beyond the steel. Borrow clean backdrop from both
      // margins of the human crop until the wreath fills that space.
      vec3 backing = metal*.18;
      if (code.b > 128.) {
        vec3 left = texture(skin,vec2(uv.x*.17,uv.y)).rgb;
        vec3 right = texture(skin,vec2(.83+uv.x*.17,uv.y)).rgb;
        float fade = smoothstep(.58,.637,uv.y);
        backing = mix(mix(left,right,smoothstep(.0,1.,uv.x)),metal,fade);
      }
      vec3 plate = mix(backing,metal,phase.y);
      float gleam = phase.x*(1.-phase.x)*(1.25*phase.x-.98+code.g*.001);
      float sweep = 1.-smoothstep(0.,.15,abs(uv.x-(t-2600.)/400.));
      float gold = code.b == 0. ? 0. : .52*phase.y*(1.-phase.y)+.19*sweep;
      plate *= 1.+gleam+gold*vec3(1.,.75,.38);
      color = vec4(mix(texture(skin,uv).rgb,plate,phase.x),1.);
    }`);
  if (!output) return canvasFormation(skin, steel, formation);
  const { gl, program } = output;
  const progress = gl.getUniformLocation(program, "progress");
  return {
    canvas: output.canvas,
    dispose: output.dispose,
    draw(ms: number) {
      gl.uniform1f(progress, ms / duration);
      output.draw();
    },
  };
}

// Software browsers use the same timed cells without the specular pass.
function canvasFormation(skin: HTMLCanvasElement, steel: HTMLCanvasElement, formation: HTMLImageElement) {
  const { width, height } = crop;
  const ctx = layer(width, height);
  ctx.drawImage(formation, 0, 0);
  const map = ctx.getImageData(0, 0, width, height).data;
  const from = skin.getContext("2d")!.getImageData(0, 0, width, height).data;
  const to = steel.getContext("2d")!.getImageData(0, 0, width, height);
  const pixels = to.data.slice();
  function ease(x: number) { return x<=0 ? 0 : x>=1 ? 1 : x*x*(3-2*x); }
  return {
    canvas: ctx.canvas,
    dispose() { ctx.canvas.width = 0; },
    draw(ms: number) {
      for (let i=0; i<map.length; i+=4) {
        const a = ease((ms-10*map[i])/map[i+1]);
        const code = map[i+2];
        const b = code ? ease((ms-2100-3*(code%128-1))/130) : 1;
        for (let j=i; j<i+3; j++) {
          const x = (i/4)%width;
          const side = j-4*x+4*Math.floor(.17*x);
          const base = code>128 ? from[side]+(from[side+4*531]-from[side])*ease(x/width) : pixels[j]*.18;
          to.data[j] = from[j]*(1-a)+a*(base*(1-b)+pixels[j]*b);
        }
      }
      ctx.putImageData(to, 0, 0);
    },
  };
}
