"use client";

import { PauseIcon, PlayIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const VERTEX = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

// Broad folds of azure and mint light, stretched along the angle of the
// streaks in the MathSprint icon, fading to navy on the left and at the foot.
const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float time;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

void main() {
  vec2 uv = gl_FragCoord.xy / size;
  vec2 q = (gl_FragCoord.xy - 0.5 * size) / min(size.y, 900.0);
  float c = cos(0.61), s = sin(0.61);
  vec2 r = vec2(c * q.x + s * q.y, -s * q.x + c * q.y);

  float warp = noise(vec2(r.x * 0.7 - time * 0.06, r.y * 1.3)) - 0.5;
  float y = r.y + warp * 0.55;
  float a = noise(vec2(r.x * 0.35 - time * 0.10, y * 3.2 + 4.0));
  float b = noise(vec2(r.x * 0.45 - time * 0.07, y * 4.6 + 19.0));
  float edge = noise(vec2(r.x * 0.5 - time * 0.12, y * 9.0 + 41.0));

  vec3 navy = vec3(0.0078, 0.0314, 0.1412); // --background
  vec3 light = vec3(0.02, 0.09, 0.28);
  light = mix(light, vec3(0.05, 0.42, 0.86), smoothstep(0.32, 0.88, a) * 0.9);
  light = mix(light, vec3(0.12, 0.72, 0.68), smoothstep(0.48, 0.90, b) * 0.8);
  light = mix(light, navy, smoothstep(0.50, 0.88, edge) * 0.75);

  float wide = step(900.0, size.x);
  float left = mix(0.45, smoothstep(0.10, 0.80, uv.x), wide);
  vec3 col = mix(navy, light, left * smoothstep(0.0, 0.35, uv.y));
  col += (hash(gl_FragCoord.xy) - 0.5) / 90.0;
  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

export function FlowBackground({ className }) {
  const ref = useRef(null);
  const control = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
    if (!gl) return;

    const program = gl.createProgram();
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

    const size = gl.getUniformLocation(program, "size");
    const time = gl.getUniformLocation(program, "time");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    let clock = 8;
    let visible = false;
    let held = false;
    let lost = false;

    function draw() {
      if (lost) return;
      gl.uniform2f(size, canvas.width, canvas.height);
      gl.uniform1f(time, clock);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.style.opacity = "1";
    }
    // Soft shapes don't need 60fps or retina pixels: 30fps at 1x saves battery.
    function tick(now) {
      frame = requestAnimationFrame(tick);
      if (now - last < 32) return;
      clock += Math.min(now - last, 100) / 1000;
      last = now;
      draw();
    }
    function update() {
      cancelAnimationFrame(frame);
      if (visible && !held && !lost && !still.matches) frame = requestAnimationFrame(tick);
    }

    const resize = new ResizeObserver(() => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw();
    });
    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    control.current = (value) => {
      held = value;
      update();
    };
    const onLost = () => {
      lost = true;
      canvas.style.opacity = "0";
      cancelAnimationFrame(frame);
    };

    resize.observe(canvas);
    onScreen.observe(canvas);
    still.addEventListener("change", update);
    canvas.addEventListener("webglcontextlost", onLost);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      onScreen.disconnect();
      still.removeEventListener("change", update);
      canvas.removeEventListener("webglcontextlost", onLost);
    };
  }, []);

  function toggle() {
    control.current?.(!paused);
    setPaused(!paused);
  }

  return (
    <>
      <div aria-hidden="true" className={cn("flow-fallback absolute inset-0 -z-10", className)}>
        <canvas ref={ref} className="size-full opacity-0 transition-opacity duration-700" />
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Play background animation" : "Pause background animation"}
        className="pressable absolute right-4 bottom-4 grid size-11 cursor-pointer place-items-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground motion-reduce:hidden"
      >
        {paused ? <PlayIcon size={18} weight="fill" /> : <PauseIcon size={18} weight="fill" />}
      </button>
    </>
  );
}
