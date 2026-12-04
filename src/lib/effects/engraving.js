// Engraving renderer preserved from the static version; dispose resources on React unmount.
var e = null;
function t() {
  if (e) return e;
  let t = document.createElement(`canvas`),
    n = t.getContext(`2d`),
    r = `600 44px Geist, system-ui, sans-serif`,
    i = `WANDERTECH · `;
  n.font = r;
  let a = Math.ceil(n.measureText(i).width);
  ((t.width = a * 4),
    (t.height = 64),
    (n.fillStyle = `#000`),
    n.fillRect(0, 0, t.width, 64),
    (n.fillStyle = `#fff`),
    (n.font = r),
    (n.textBaseline = `middle`));
  for (let e = 0; e < 4; e++) n.fillText(i, e * a, 34);
  return (e = t);
}
var n = {
    mode: `dark`,
    focus: [0.5, 0.5],
    lens: !0,
    spacing: 3.4,
    contrast: 1,
    warp: 26,
    color: 0.7,
    minScale: 0.6,
    zoom: 1,
    strength: 1,
    knockout: !1,
  },
  r = new Promise((e) =>
    document.readyState === `complete`
      ? e(0)
      : addEventListener(`load`, e, { once: !0 }),
  ),
  i = () => new Promise((e) => setTimeout(e, 0));
function a(e, t) {
  let a = { ...n, ...t },
    o = !0,
    s = () => {},
    c = new IntersectionObserver(
      ([n]) => {
        n.isIntersecting &&
          (c.disconnect(),
          (r = r.then(async () => {
            if (!o) return;
            let n = await l(e, a).catch((e) => (console.error(e), null));
            (n ? (o ? (s = n) : n()) : t.onFail?.(), await i());
          })));
      },
      { rootMargin: `200px` },
    );
  return (
    c.observe(e),
    () => {
      ((o = !1), c.disconnect(), s());
    }
  );
}
var o = `let r = 'unknown'
try {
  const sw = /swiftshader|llvmpipe|softpipe|software/i
  const c = () => new OffscreenCanvas(1, 1)
  const gl = c().getContext('webgl2', { failIfMajorPerformanceCaveat: true })
  if (gl) {
    const i = gl.getExtension('WEBGL_debug_renderer_info')
    r = i && sw.test(gl.getParameter(i.UNMASKED_RENDERER_WEBGL)) ? 'sw' : 'hw'
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  } else if (c().getContext('webgl2')) r = 'sw'
} catch {}
postMessage(r)`,
  s,
  c = () =>
    (s ??= new Promise((e) => {
      try {
        let t = URL.createObjectURL(new Blob([o], { type: `text/javascript` })),
          n = new Worker(t),
          r = (r) => (e(r), n.terminate(), URL.revokeObjectURL(t));
        ((n.onmessage = (e) => r(e.data)), (n.onerror = () => r(`unknown`)));
      } catch {
        e(`unknown`);
      }
    }));
async function l(e, n) {
  let disposed = !1,
    textures = [];
  if ((await c()) === `sw`) return null;
  let r = e.getContext(`webgl2`, {
    antialias: !1,
    premultipliedAlpha: !1,
    alpha: !1,
    failIfMajorPerformanceCaveat: !0,
  });
  if (!r) return null;
  let i = r.getExtension(`WEBGL_debug_renderer_info`);
  if (
    i &&
    /swiftshader|llvmpipe|softpipe|software/i.test(
      r.getParameter(i.UNMASKED_RENDERER_WEBGL),
    )
  )
    return (r.getExtension(`WEBGL_lose_context`)?.loseContext(), null);
  let a = r.getExtension(`KHR_parallel_shader_compile`),
    o = (e, t) => {
      let n = r.createShader(e);
      return (r.shaderSource(n, t), r.compileShader(n), n);
    },
    s = o(
      r.VERTEX_SHADER,
      `#version 300 es
in vec2 a;
void main(){ gl_Position = vec4(a, 0., 1.); }`,
    ),
    l = o(
      r.FRAGMENT_SHADER,
      `#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D uImg, uText;
uniform vec2 uRes, uImgSize, uMouse, uFocus;
uniform float uDpr, uSpacing, uTextSp, uContrast, uWarp, uColor, uMode, uLoupe, uTextW, uScale, uR, uZoom, uStrength, uKnock;

float lum(vec3 c){ return dot(c, vec3(.299, .587, .114)); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 x){
  vec2 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

// cobre o quadro como object-fit: cover, com o centro do corte no ponto de foco
vec2 coverUv(vec2 uv){
  float ra = uRes.x / uRes.y, ri = uImgSize.x / uImgSize.y;
  vec2 s = (ra > ri ? vec2(1., ri / ra) : vec2(ra / ri, 1.)) / uZoom;
  vec2 c = clamp(uFocus, s * .5, 1. - s * .5);
  return (uv - .5) * s + c;
}

// cobertura de uma família de linhas: t = 1 no centro da linha
float lines(float c, float spacing, float width){
  float t = abs(fract(c / spacing) * 2. - 1.);
  float aa = max(fwidth(c / spacing) * 2.2, 1e-4);
  return smoothstep(1. - width - aa, 1. - width + aa, t) * smoothstep(0., .03, width);
}

void main(){
  vec2 p0 = gl_FragCoord.xy / uDpr;             // px de CSS, y para cima
  float dm0 = length(p0 - uMouse);
  float R = uR;
  // a lupa só existe sobre a imagem: sobre o fundo ela some
  vec2 uvM = coverUv(vec2(uMouse.x / uRes.x, 1. - uMouse.y / uRes.y));
  float Lmouse = lum(textureLod(uImg, uvM, 5.).rgb);
  float onImg = smoothstep(.1, .22, uMode > .5 ? Lmouse : 1. - Lmouse);
  float lensOn = (uLoupe > .5 ? 1. : 0.) * onImg;
  float inLens = lensOn * (1. - smoothstep(R - 1.5, R + .5, dm0));
  vec2 p = p0;
  if (inLens > 0.) p = mix(p0, uMouse + (p0 - uMouse) / 4., inLens);

  vec2 uv = coverUv(vec2(p.x / uRes.x, 1. - p.y / uRes.y));
  // o padrão (linhas, onda, curvatura) é o do protótipo, aprovado numa imagem de ~1000 px; num quadro menor ele é
  // desenhado "afastado" por uScale, pra o assunto ter o mesmo número de linhas
  vec2 q = p / uScale;
  vec3 col = textureLod(uImg, uv, 1.2).rgb;
  vec3 blur = textureLod(uImg, uv, 6.).rgb;
  float L = pow(lum(col), .8);
  L = clamp((L - .5) * uContrast + .5, 0., 1.);
  float Lb = lum(blur);

  // onda de guilhochê contínua em toda a imagem
  float wave = sin(q.x * .021 + sin(q.y * .013) * 1.6) * 7. + sin(q.x * .006 - q.y * .004) * 10.;

  float sp = uSpacing;
  vec2 d1 = normalize(vec2(.34, .94));
  float c1 = dot(q, d1) + uWarp * Lb + wave;

  float dark = 1. - L;
  // no escuro, a linha acende onde a foto tem luz ou cor: o brilho vem do canal mais forte, não só da luminância,
  // pra vermelho escuro (veludo, sol) ganhar traço em vez de sumir no preto
  float V = max(col.r, max(col.g, col.b));
  float Ld = clamp((pow(mix(lum(col), V, .8), .65) - .5) * uContrast + .5, 0., 1.);
  float tone = uMode > .5 ? pow(Ld, 1.2) : dark;
  float w1 = clamp(pow(tone, 1.35) * .95, 0., .9) * smoothstep(.04, .12, tone);
  float Ledge = lum(textureLod(uImg, uv, 1.).rgb);
  float subject = uMode > .5 ? smoothstep(.07, .16, Ledge) * smoothstep(.08, .2, Lb) : 0.;
  w1 = max(w1, subject * .16);
  float Lsk = lum(textureLod(uImg, uv, 4.).rgb);
  float Lsk2 = lum(textureLod(uImg, uv, 2.5).rgb);
  float Lbig = lum(textureLod(uImg, uv, 7.).rgb);
  float sky = (1. - uMode) * smoothstep(.42, .6, Lsk) * smoothstep(.45, .62, Lbig)
            * (1. - smoothstep(.035, .09, abs(Lsk2 - Lsk)));
  const float K = 2.6;
  float c1s = dot(q, d1) + uWarp * Lb + wave * K;
  float grain = .75 + .5 * vnoise(p0 * .35) * vnoise(p0 * .045 + 3.1);
  float wSky = clamp((.018 + pow(dark, 1.1) * .22) * grain, 0., .4);
  float ink = mix(lines(c1, sp, w1), lines(c1s, sp * K, wSky), sky);

  // hachura cruzada só nas sombras
  vec2 d2 = normalize(vec2(.86, -.5));
  float c2 = dot(q, d2) + uWarp * .6 * Lb + wave * .5;
  float c2s = dot(q, d2) + uWarp * .6 * Lb + wave * .5 * K;
  float w2 = clamp((tone - .62) / .38, 0., 1.) * .6;
  ink = max(ink, mix(lines(c2, sp * 1.15, w2), lines(c2s, sp * 1.15 * K, wSky * .8), sky));
  float skyInk = sky;

  // dentro da lupa, aumentadas, as linhas se revelam microtexto, como na cédula
  float wash = 0.;
  if (inLens > 0.) {
    float spT = uTextSp;
    float cT = dot(q, d1) + uWarp * .25 * Lb + wave * .15;
    float row = cT / spT;
    float along = dot(q, vec2(d1.y, -d1.x));
    vec2 tuv = vec2(along / (spT * uTextW), 1. - fract(row));
    float txt = texture(uText, tuv).r;
    float txtInk = txt * mix(.22, 1., smoothstep(.05, .75, tone));
    ink = mix(ink, max(txtInk, ink * .15), inLens);
    wash = inLens * tone * .22;
  }

  vec3 paper = vec3(.89, .93, .98);
  vec3 black = vec3(.031, .043, .063);
  vec3 cream = vec3(.78, .86, .98);
  float warm = clamp((col.r - col.b) * 2.2, 0., 1.);

  // Preserve image luminance and map the engraving ink to cool gray and blue.
  vec3 pc = textureLod(uImg, uv, 1.5).rgb;
  float pmax = max(pc.r, max(pc.g, pc.b));
  vec3 hueCol = mix(vec3(.72, .79, .9), vec3(.29, .54, .96), clamp((pmax - min(pc.r, min(pc.g, pc.b))) * 1.4, 0., 1.));
  float sat = clamp((pmax - min(pc.r, min(pc.g, pc.b))) / max(pmax, .06), 0., 1.);

  vec3 res;
  if (uMode < .5) {
    vec3 peach = vec3(.48, .67, .96);
    vec3 pap = mix(paper, peach, uColor * warm * smoothstep(.45, .9, L) * .8);
    vec3 inkCol = mix(black, hueCol * .42, clamp(sat * 1.6, 0., 1.) * uColor);
    inkCol = mix(inkCol, mix(pap, black, .62), skyInk);
    res = mix(mix(pap, inkCol, wash), inkCol, ink);
  } else {
    vec3 inkCol = mix(cream, hueCol * mix(.72, 1., smoothstep(.2, .85, L)), clamp(sat * 1.6, 0., 1.) * uColor);
    inkCol = mix(inkCol, hueCol * cream, (1. - sat) * .25);
    inkCol = mix(inkCol, mix(vec3(.031, .043, .063), cream, .6), skyInk);
    res = mix(mix(vec3(.031, .043, .063), inkCol, wash), inkCol, ink);
  }

  // grão de papel
  res += (hash(floor(p0 * uDpr)) - .5) * .035;
  // a força: a foto por baixo, a gravura por cima (a lupa e o aro ficam inteiros)
  res = mix(texture(uImg, uv).rgb, res, uStrength);
  if (uKnock > .5) {
    vec3 near = textureLod(uImg, uv, 2.).rgb;
    res *= smoothstep(.012, .05, max(near.r, max(near.g, near.b)));
  }
  if (lensOn > 0.) {
    float rim = smoothstep(R - 3., R - 1., dm0) * (1. - smoothstep(R + .5, R + 2., dm0));
    float shade = (1. - smoothstep(R, R + 18., dm0)) * step(R, dm0);
    res *= 1. - shade * .18 * lensOn;
    res = mix(res, uMode < .5 ? vec3(.12, .18, .28) : vec3(.78, .86, .98), rim * .55 * lensOn);
    res += inLens * (1. - dm0 / R) * .03;
  }
  o = vec4(res, 1.);
}`,
    ),
    u = r.createProgram();
  if ((r.attachShader(u, s), r.attachShader(u, l), r.linkProgram(u), a))
    for (; !r.getProgramParameter(u, a.COMPLETION_STATUS_KHR); )
      await new Promise((e) => setTimeout(e, 16));
  if (!r.getProgramParameter(u, r.LINK_STATUS))
    throw Error(`gravura: ${r.getShaderInfoLog(l) || r.getProgramInfoLog(u)}`);
  r.useProgram(u);
  let d = r.createBuffer();
  (r.bindBuffer(r.ARRAY_BUFFER, d),
    r.bufferData(
      r.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      r.STATIC_DRAW,
    ));
  let f = r.getAttribLocation(u, `a`);
  (r.enableVertexAttribArray(f),
    r.vertexAttribPointer(f, 2, r.FLOAT, !1, 0, 0));
  let p = new Map(),
    m = (e) => (p.has(e) || p.set(e, r.getUniformLocation(u, e)), p.get(e)),
    h = (e, t, n) => {
      let i = r.createTexture();
      textures.push(i);
      (r.activeTexture(r.TEXTURE0 + e),
        r.bindTexture(r.TEXTURE_2D, i),
        r.texImage2D(r.TEXTURE_2D, 0, r.RGBA, r.RGBA, r.UNSIGNED_BYTE, t),
        n
          ? (r.generateMipmap(r.TEXTURE_2D),
            r.texParameteri(
              r.TEXTURE_2D,
              r.TEXTURE_MIN_FILTER,
              r.LINEAR_MIPMAP_LINEAR,
            ))
          : r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.LINEAR),
        r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MAG_FILTER, r.LINEAR));
      let a = n ? r.CLAMP_TO_EDGE : r.REPEAT;
      return (
        r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_S, a),
        r.texParameteri(r.TEXTURE_2D, r.TEXTURE_WRAP_T, a),
        i
      );
    },
    g = [1, 1],
    _ = !1,
    v = !0,
    y = !1,
    b = 0,
    x = 1,
    S = 0,
    C = 0,
    w = { x: -999, y: -999 },
    T = () => {
      ((b = 0),
        _ &&
          y &&
          !document.hidden &&
          v &&
          S &&
          ((v = !1),
          r.uniform2f(m(`uRes`), S, C),
          r.uniform2f(m(`uImgSize`), g[0], g[1]),
          r.uniform2f(m(`uFocus`), n.focus[0], n.focus[1]),
          r.uniform1f(m(`uZoom`), n.zoom),
          r.uniform2f(m(`uMouse`), w.x, w.y),
          r.uniform1f(m(`uDpr`), x),
          r.uniform1f(m(`uSpacing`), n.spacing),
          r.uniform1f(m(`uTextSp`), n.textSpacing ?? n.spacing * 1.25),
          r.uniform1f(m(`uContrast`), n.contrast),
          r.uniform1f(m(`uWarp`), n.warp),
          r.uniform1f(m(`uColor`), n.color),
          r.uniform1f(m(`uMode`), +(n.mode === `dark`)),
          r.uniform1f(m(`uLoupe`), +!!n.lens),
          r.uniform1f(m(`uStrength`), n.strength),
          r.uniform1f(m(`uKnock`), +!!n.knockout),
          r.uniform1f(
            m(`uR`),
            Math.min(70, Math.max(48, Math.min(S, C) * 0.14)),
          ),
          r.uniform1f(
            m(`uScale`),
            n.scale ?? Math.min(1, Math.max(n.minScale, Math.max(S, C) / 1036)),
          ),
          r.drawArrays(r.TRIANGLE_STRIP, 0, 4),
          e.dataset.ready || ((e.dataset.ready = ``), n.onReady?.())));
    },
    E = () => {
      ((v = !0), (b ||= requestAnimationFrame(T)));
    },
    D = new ResizeObserver(() => {
      ((x = Math.min(devicePixelRatio || 1, 2)),
        (S = e.clientWidth),
        (C = e.clientHeight),
        (e.width = Math.round(S * x)),
        (e.height = Math.round(C * x)),
        r.viewport(0, 0, e.width, e.height),
        E());
    });
  D.observe(e);
  let O = n.pointer ?? e,
    k = (t) => {
      if (t.pointerType !== `mouse`) return;
      let n = t.target?.closest?.(`[data-no-lens]`),
        r = e.getBoundingClientRect();
      (n
        ? (w.x = w.y = -999)
        : ((w.x = t.clientX - r.left), (w.y = r.height - (t.clientY - r.top))),
        E());
    },
    A = () => {
      ((w.x = w.y = -999), E());
    };
  (n.lens || n.control) &&
    (O.addEventListener(`pointermove`, k, { passive: !0 }),
    O.addEventListener(`pointerleave`, A, { passive: !0 }));
  let j = new IntersectionObserver(([e]) => {
    ((y = e.isIntersecting), y && E());
  });
  j.observe(e);
  let M = () => !document.hidden && E();
  document.addEventListener(`visibilitychange`, M);
  let N = new Image();
  return (
    (N.decoding = `async`),
    (N.src = n.src),
    Promise.all([
      N.decode(),
      document.fonts.load(`600 44px Geist`).catch(() => {}),
    ])
      .then(() => {
        if (disposed) return;
        (h(0, N, !0), r.uniform1i(m(`uImg`), 0));
        let e = t();
        (h(1, e, !1),
          r.uniform1i(m(`uText`), 1),
          r.uniform1f(m(`uTextW`), e.width / 64),
          (g = [N.naturalWidth, N.naturalHeight]),
          (_ = !0),
          E(),
          n.control?.((e) => {
            (Object.assign(n, e), E());
          }));
      })
      .catch((error) => {
        if (!disposed) {
          console.error(error);
          n.onFail?.();
        }
      }),
    () => {
      disposed = !0;
      (D.disconnect(),
        j.disconnect(),
        cancelAnimationFrame(b),
        document.removeEventListener(`visibilitychange`, M),
        O.removeEventListener(`pointermove`, k),
        O.removeEventListener(`pointerleave`, A));
      textures.forEach((texture) => r.deleteTexture(texture));
      r.deleteBuffer(d);
      r.deleteProgram(u);
      r.deleteShader(s);
      r.deleteShader(l);
    }
  );
}
export { a as mountEngraving };
