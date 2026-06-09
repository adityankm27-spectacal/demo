"use client";

import { useRef, useEffect } from "react";
import { Renderer, Program, Mesh, Triangle, Vec2 } from "ogl";

const vertex = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

// Soft clinical wave — stays within brand palette (teal → mint → white)
const fragment = `
#ifdef GL_ES
precision mediump float;
#endif

uniform vec2  uResolution;
uniform float uTime;
uniform float uOpacity;

#define PI 3.14159265359

// Brand palette: ecfeff → cffafe → a5f3fc → 0891b2
vec3 brandPalette(float t) {
  vec3 a = vec3(0.96, 1.00, 1.00); // ecfeff (brand-50)
  vec3 b = vec3(0.81, 0.98, 0.99); // cffafe (brand-100)
  vec3 c = vec3(0.65, 0.95, 0.99); // a5f3fc (brand-200)
  vec3 d = vec3(0.03, 0.57, 0.70); // 0891b2 (brand-600) — accent deep

  float s = t * 3.0;
  if (s < 1.0) return mix(a, b, s);
  if (s < 2.0) return mix(b, c, s - 1.0);
  return mix(c, d, clamp(s - 2.0, 0.0, 1.0));
}

float wave(vec2 uv, float spd, float off) {
  return sin(uv.x * 4.0 + uTime * spd + off)        * 0.18
       + cos(uv.y * 2.5 - uTime * spd * 0.6 + off)  * 0.12
       + sin((uv.x + uv.y) * 2.0 + uTime * spd * 0.4 + off) * 0.08;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution.xy;
  uv.x *= uResolution.x / uResolution.y;

  float w1 = wave(uv, 0.6,  0.0);
  float w2 = wave(uv, 0.4,  2.1);
  float w3 = wave(uv, 0.75, 4.3);

  float pattern = clamp((w1 + w2 + w3) * 0.5 + 0.5, 0.0, 1.0);
  // Drift the palette slowly
  float drift = pattern + uTime * 0.018;
  drift = fract(drift);

  vec3 col = brandPalette(drift);
  gl_FragColor = vec4(col, uOpacity);
}
`;

type Props = {
  /** 0–1 opacity of the canvas layer. Animate this to fade in/out. */
  opacity?: number;
  resolutionScale?: number;
  className?: string;
};

export default function WaveBackground({
  opacity = 1,
  resolutionScale = 0.6, // lighter on GPU — imperceptible quality difference
  className = "",
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const opacityRef = useRef(opacity);
  opacityRef.current = opacity;

  useEffect(() => {
    const canvas = canvasRef.current!;
    const parent = canvas.parentElement!;

    const renderer = new Renderer({
      dpr: Math.min(window.devicePixelRatio, 2),
      canvas,
      alpha: true,
    });
    const gl = renderer.gl;
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex,
      fragment,
      transparent: true,
      uniforms: {
        uTime:       { value: 0 },
        uResolution: { value: new Vec2() },
        uOpacity:    { value: opacity },
      },
    });
    const mesh = new Mesh(gl, { geometry, program });

    const resize = () => {
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      renderer.setSize(w * resolutionScale, h * resolutionScale);
      program.uniforms.uResolution.value.set(w, h);
    };
    window.addEventListener("resize", resize);
    resize();

    const start = performance.now();
    let raf = 0;
    const loop = () => {
      program.uniforms.uTime.value    = (performance.now() - start) / 1000;
      program.uniforms.uOpacity.value = opacityRef.current;
      renderer.render({ scene: mesh });
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      renderer.gl.canvas.remove?.();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 block h-full w-full ${className}`}
      style={{ imageRendering: "auto" }}
    />
  );
}
