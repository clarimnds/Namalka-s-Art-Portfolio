import React, { useEffect, useRef } from 'react';
import spaceImg from './assets/space.jpg';

// Fundo parallax espacial (portado de img/index.html).
// WebGL desloca cada pixel da imagem conforme um mapa de profundidade,
// e um canvas 2D por cima desenha estrelas em camadas.

const IMG_W = 1920, IMG_H = 1080;

// Mapa de profundidade pintado à mão (branco = perto)
function buildDepthMap() {
  const c = document.createElement('canvas');
  c.width = IMG_W / 2; c.height = IMG_H / 2;
  const g = c.getContext('2d');
  g.scale(0.5, 0.5);
  g.fillStyle = '#000'; g.fillRect(0, 0, IMG_W, IMG_H);

  // halo/atmosfera do planeta grande
  g.filter = 'blur(60px)';
  g.fillStyle = 'rgb(70,70,70)';
  g.beginPath();
  g.moveTo(230, 1080); g.bezierCurveTo(260, 700, 520, 430, 900, 400);
  g.lineTo(1920, 120); g.lineTo(1920, 1080); g.closePath(); g.fill();

  // planeta grande
  g.filter = 'blur(35px)';
  g.fillStyle = 'rgb(150,150,150)';
  g.beginPath();
  g.moveTo(360, 1080);
  g.bezierCurveTo(620, 760, 1000, 560, 1350, 430);
  g.bezierCurveTo(1600, 330, 1780, 250, 1920, 170);
  g.lineTo(1920, 1080); g.closePath(); g.fill();

  // parte inferior do planeta, um pouco mais perto
  g.filter = 'blur(120px)';
  g.fillStyle = 'rgba(200,200,200,.6)';
  g.beginPath(); g.ellipse(1400, 1100, 700, 300, -0.3, 0, Math.PI * 2); g.fill();

  // sol (longe)
  g.filter = 'blur(30px)';
  g.fillStyle = 'rgb(40,40,40)';
  g.beginPath(); g.arc(497, 152, 150, 0, Math.PI * 2); g.fill();

  // planeta pequeno (meio)
  g.filter = 'blur(12px)';
  g.fillStyle = 'rgb(95,95,95)';
  g.beginPath(); g.arc(160, 580, 82, 0, Math.PI * 2); g.fill();

  // rastro da nave
  g.filter = 'blur(28px)';
  g.strokeStyle = 'rgb(215,215,215)';
  g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = 120;
  g.beginPath();
  g.moveTo(1060, 230); g.bezierCurveTo(1250, 340, 1420, 420, 1360, 560);
  g.stroke();

  // nave (o mais perto)
  g.filter = 'blur(14px)';
  g.fillStyle = '#fff';
  g.save(); g.translate(1040, 225); g.rotate(-0.68);
  g.beginPath(); g.ellipse(0, 0, 170, 40, 0, 0, Math.PI * 2); g.fill();
  g.restore();
  g.beginPath(); g.ellipse(1010, 200, 60, 55, 0, 0, Math.PI * 2); g.fill();

  return c;
}

const VS = `
  attribute vec2 p; varying vec2 vUv;
  void main(){ vUv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;

const FS = `
  precision mediump float;
  uniform sampler2D uImg, uDepth;
  uniform vec2 uMouse, uRes, uImgSize;
  uniform float uTime;
  varying vec2 vUv;
  void main(){
    vec2 s = uRes / uImgSize;
    float sc = max(s.x, s.y);
    vec2 uv = .5 + (vUv - .5) * (uRes / (uImgSize * sc)) / 1.08; // cover + zoom p/ esconder bordas

    vec2 off = uMouse * vec2(.032, .042);
    float d = texture2D(uDepth, uv).r;
    d = texture2D(uDepth, uv + off * (d - .35)).r;
    vec2 uv2 = uv + off * (d - .35);

    // flutuação leve da nave
    uv2 += vec2(sin(uTime * .9), cos(uTime * .7)) * .0018 * smoothstep(.75, 1., d);

    vec3 col = texture2D(uImg, uv2).rgb;
    float v = smoothstep(1.15, .35, length(vUv - .5) * 1.4);
    gl_FragColor = vec4(col * mix(.75, 1., v), 1.);
  }`;

export default function ParallaxBackground() {
  const glRef = useRef(null);
  const starsRef = useRef(null);

  useEffect(() => {
    const canvas = glRef.current;
    const sc = starsRef.current;
    const gl = canvas.getContext('webgl', { antialias: false });
    const sx = sc.getContext('2d');
    if (!gl) return; // sem WebGL: fica só a cor de fundo da página

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ---------- Shaders ----------
    const sh = (type, src) => {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog); gl.useProgram(prog);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const U = n => gl.getUniformLocation(prog, n);
    const uMouse = U('uMouse'), uRes = U('uRes'), uTime = U('uTime');
    gl.uniform2f(U('uImgSize'), IMG_W, IMG_H);
    gl.uniform1i(U('uImg'), 0); gl.uniform1i(U('uDepth'), 1);

    const tex = (unit, source) => {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    };

    // ---------- Estrelas em camadas ----------
    const stars = Array.from({ length: 160 }, () => ({
      x: Math.random(), y: Math.random(),
      z: Math.random() ** 2,
      tw: Math.random() * Math.PI * 2,
      hue: Math.random() < .3 ? 190 : 35,
    }));

    // ---------- Input ----------
    let tx = 0, ty = 0, mx = 0, my = 0, lastInput = -1e9;
    const onPointer = e => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = -((e.clientY / window.innerHeight) * 2 - 1);
      lastInput = performance.now();
    };
    const onOrient = e => {
      if (e.gamma == null) return;
      tx = Math.max(-1, Math.min(1, e.gamma / 25));
      ty = Math.max(-1, Math.min(1, -(e.beta - 45) / 25));
      lastInput = performance.now();
    };

    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = sc.width = window.innerWidth * dpr;
      canvas.height = sc.height = window.innerHeight * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    let raf = 0;
    const frame = now => {
      const t = now / 1000;
      if (!reduceMotion) {
        // sem interação: movimento automático suave
        if (now - lastInput > 2500) {
          tx = Math.sin(t * .25) * .7;
          ty = Math.sin(t * .17 + 1) * .45;
        }
        mx += (tx - mx) * .05; my += (ty - my) * .05;
      }

      gl.uniform2f(uMouse, mx, my);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, reduceMotion ? 0 : t);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      const W = sc.width, H = sc.height;
      const st = reduceMotion ? 0 : t;
      sx.clearRect(0, 0, W, H);
      for (const s of stars) {
        const px = 40 + s.z * 160;
        let x = (s.x * W + mx * px * dpr - st * (4 + s.z * 14) * dpr) % W; if (x < 0) x += W;
        const y = s.y * H - my * px * dpr;
        const r = (.4 + s.z * 1.6) * dpr;
        const a = (.25 + s.z * .6) * (.6 + .4 * Math.sin(st * 2 + s.tw));
        const grd = sx.createRadialGradient(x, y, 0, x, y, r * 4);
        grd.addColorStop(0, `hsla(${s.hue},90%,92%,${a})`);
        grd.addColorStop(1, `hsla(${s.hue},90%,70%,0)`);
        sx.fillStyle = grd;
        sx.beginPath(); sx.arc(x, y, r * 4, 0, Math.PI * 2); sx.fill();
      }
      if (!reduceMotion) raf = requestAnimationFrame(frame);
    };

    // com movimento reduzido não há loop, então redesenha ao redimensionar
    const onResize = () => { resize(); if (reduceMotion) frame(0); };

    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      tex(0, img);
      tex(1, buildDepthMap());
      resize();
      window.addEventListener('resize', onResize);
      if (!reduceMotion) {
        window.addEventListener('pointermove', onPointer);
        window.addEventListener('deviceorientation', onOrient);
      }
      raf = requestAnimationFrame(frame);
    };
    img.src = spaceImg;

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('deviceorientation', onOrient);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <canvas ref={glRef} className="absolute inset-0 w-full h-full block" />
      <canvas ref={starsRef} className="absolute inset-0 w-full h-full block mix-blend-screen" />
    </div>
  );
}
