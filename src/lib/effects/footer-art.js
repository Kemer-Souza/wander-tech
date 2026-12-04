// ASCII artwork with explicit mount/dispose for client-side navigation.
var e = {
    src: `/art/rodape`,
    font: `/fonts/geist-mono.woff2`,
    background: `#050608`,
    ink: `#718199`,
    baseline: 0.86,
    lensRadius: 0.16,
    lensMin: 56,
    lensMax: 140,
    lensFont: 15,
    maxDpr: 2,
  },
  t = `Wander ASCII Mono`,
  n = `@`.repeat(64),
  r = new Map();
function i(n) {
  let i = r.get(n);
  return (
    i ||
      ((i = (async () => {
        let r = new FontFace(t, `url(${e.font})`),
          [i, a] = await Promise.all([
            fetch(`${n}/apoteose.txt`).then((e) => {
              if (!e.ok)
                throw Error(
                  `apoteose: ${n}/apoteose.txt respondeu ${e.status}`,
                );
              return e.text();
            }),
            new Promise((e, t) => {
              let r = new Image();
              ((r.onload = () => e(r)),
                (r.onerror = () =>
                  t(Error(`apoteose: ${n}/apoteose.png não carregou`))),
                (r.src = `${n}/apoteose.png`));
            }),
            r.load().then((e) => document.fonts.add(e)),
          ]),
          o = i.replace(/\r/g, ``).replace(/\n+$/, ``).split(`
`);
        return { lines: o, cols: a.naturalWidth, rows: o.length, colors: a };
      })()),
      r.set(n, i),
      i.catch(() => r.delete(n))),
    i
  );
}
function a(r, i, a, o, s, c, l, u, d, f) {
  ((r.globalCompositeOperation = `source-over`),
    (r.font = `400 ${s}px "${t}"`),
    (r.letterSpacing = `0px`),
    (r.fontKerning = `none`));
  let p = r.measureText(n).width / n.length;
  ((r.textAlign = `left`),
    (r.textBaseline = `alphabetic`),
    (r.fillStyle = `#fff`));
  for (let t = u; t < d; t++) {
    let n = i.lines[t].slice(c, l);
    n.trim() && r.fillText(n, a + c * p, o + (t + e.baseline) * s);
  }
  ((r.globalCompositeOperation = `source-in`),
    f
      ? ((r.fillStyle = f),
        r.fillRect(a + c * p, o + u * s, (l - c) * p, (d - u) * s))
      : ((r.imageSmoothingEnabled = !1),
        r.drawImage(
          i.colors,
          c,
          u,
          l - c,
          d - u,
          a + c * p,
          o + u * s,
          (l - c) * p,
          (d - u) * s,
        )),
    (r.globalCompositeOperation = `source-over`));
}
function o(r, o = {}) {
  let s = o.src ?? e.src,
    c = o.fit ?? `cover`,
    l = o.lens ?? !0,
    u = matchMedia(`(prefers-reduced-motion: reduce)`).matches;
  (getComputedStyle(r).position === `static` && (r.style.position = `relative`),
    (r.style.backgroundColor = e.background),
    l === !0 && (r.style.touchAction = `pan-y`));
  let d = null,
    f = !1,
    p = null,
    m = null,
    h = document.createElement(`canvas`),
    g = { W: 0, H: 0, dpr: 1, size: 0, cw: 0, x: 0, y: 0 },
    _ = () => {
      let e = document.createElement(`canvas`);
      return (
        e.setAttribute(`aria-hidden`, `true`),
        (e.style.cssText = `position:absolute;inset:0;display:block;width:100%;height:100%;pointer-events:none;letter-spacing:0;word-spacing:0;font-kerning:none;font-variant-ligatures:none;font-feature-settings:normal;text-rendering:geometricPrecision`),
        r.appendChild(e),
        e
      );
    },
    v = () => {
      if (!d || !p || !m) return;
      let i = r.clientWidth,
        s = r.clientHeight,
        l = Math.min(window.devicePixelRatio || 1, e.maxDpr);
      if (!i || !s || (i === g.W && s === g.H && l === g.dpr)) return;
      let u = p.getContext(`2d`);
      ((u.font = `400 100px "${t}"`), (u.letterSpacing = `0px`));
      let f = u.measureText(n).width / n.length / 100,
        h = (c === `contain` ? Math.min : Math.max)(
          i / (d.cols * f),
          s / d.rows,
        );
      ((g = {
        W: i,
        H: s,
        dpr: l,
        size: h,
        cw: h * f,
        x: (i - d.cols * h * f) / 2,
        y: (s - d.rows * h) / 2,
      }),
        (p.width = Math.round(i * l)),
        (p.height = Math.round(s * l)));
      let _ = Math.ceil((2 * b() + 80) * l);
      ((m.width = m.height = _),
        (m.style.width = m.style.height = `${_ / l}px`),
        u.clearRect(0, 0, p.width, p.height),
        a(u, d, g.x * l, g.y * l, h * l, 0, d.cols, 0, d.rows, e.ink),
        x(),
        o.onDraw?.(g, d));
    },
    y = { x: 0, y: 0, tx: 0, ty: 0, s: 0, ts: 0 },
    b = () =>
      Math.min(
        e.lensMax,
        Math.max(e.lensMin, Math.min(g.W, g.H) * e.lensRadius),
      ),
    x = () => {
      if (!d || !m) return;
      let { dpr: t, size: n, cw: r, x: i, y: o } = g,
        s = m.getContext(`2d`);
      if (
        (s.clearRect(0, 0, m.width, m.height),
        (m.style.visibility = y.s < 0.01 ? `hidden` : `visible`),
        y.s < 0.01)
      )
        return;
      let c = b();
      m.style.transform = `translate(${y.x - c - 40}px, ${y.y - c - 40}px)`;
      let l = c * (0.7 + 0.3 * y.s),
        u = Math.max(e.lensFont, n * 2) / n,
        f = n * u,
        p = r * u,
        _ = y.x - (y.x - i) * u,
        v = y.y - (y.y - o) * u,
        x = Math.max(0, Math.floor((y.x - l - _) / p) - 1),
        S = Math.min(d.cols, Math.ceil((y.x + l - _) / p) + 1),
        C = Math.max(0, Math.floor((y.y - l - v) / f)),
        w = Math.min(d.rows, Math.ceil((y.y + l - v) / f)),
        T = Math.ceil(2 * l * t);
      h.width !== T && (h.width = h.height = T);
      let E = h.getContext(`2d`);
      (E.clearRect(0, 0, T, T),
        S > x &&
          w > C &&
          a(
            E,
            d,
            (_ - y.x + l) * t,
            (v - y.y + l) * t,
            f * t,
            x,
            S,
            C,
            w,
            e.ink,
          ),
        s.save(),
        s.scale(t, t),
        s.translate(c + 40 - y.x, c + 40 - y.y),
        (s.globalAlpha = Math.min(1, y.s * 1.4)),
        s.beginPath(),
        s.arc(y.x, y.y, l, 0, Math.PI * 2),
        (s.shadowColor = `rgba(0, 0, 0, 0.55)`),
        (s.shadowBlur = 28),
        (s.shadowOffsetY = 10),
        (s.fillStyle = e.background),
        s.fill(),
        (s.shadowColor = `transparent`),
        s.save(),
        s.clip(),
        s.drawImage(h, y.x - l, y.y - l, T / t, T / t));
      let D = s.createRadialGradient(y.x, y.y, l * 0.62, y.x, y.y, l);
      (D.addColorStop(0, `rgba(0, 0, 0, 0)`),
        D.addColorStop(1, `rgba(0, 0, 0, 0.45)`),
        (s.fillStyle = D),
        s.fillRect(y.x - l, y.y - l, 2 * l, 2 * l),
        s.restore(),
        (s.lineWidth = 1),
        (s.strokeStyle = `rgba(255, 255, 255, 0.22)`),
        s.stroke(),
        s.restore());
    },
    S = 0,
    C = 0,
    w = (e) => {
      let t = Math.min(64, e - C);
      C = e;
      let n = u ? 1 : 1 - Math.exp(-t / 45),
        r = u ? 1 : 1 - Math.exp(-t / 90);
      ((y.x += (y.tx - y.x) * n),
        (y.y += (y.ty - y.y) * n),
        (y.s += (y.ts - y.s) * r));
      let i =
        Math.abs(y.tx - y.x) < 0.1 &&
        Math.abs(y.ty - y.y) < 0.1 &&
        Math.abs(y.ts - y.s) < 0.005;
      (i && ((y.x = y.tx), (y.y = y.ty), (y.s = y.ts)),
        x(),
        (S = i ? 0 : requestAnimationFrame(w)));
    },
    T = () => {
      !S && d && ((C = performance.now()), (S = requestAnimationFrame(w)));
    },
    E = (e) => {
      let t = r.getBoundingClientRect();
      t.width &&
        t.height &&
        ((y.tx = ((e.clientX - t.left) * r.clientWidth) / t.width),
        (y.ty = ((e.clientY - t.top) * r.clientHeight) / t.height));
    },
    D = new Set(),
    O = (e) => e.pointerType !== `touch` || (l === !0 && D.has(e.pointerId)),
    k = (e) => {
      if (O(e)) {
        if ((E(e), d && g.cw)) {
          let e = Math.floor((y.tx - g.x) / g.cw),
            t = Math.floor((y.ty - g.y) / g.size),
            n = 0;
          for (let r = t - 2; r <= t + 2; r++)
            for (let t = e - 4; t <= e + 4; t++) {
              let e = d.lines[r]?.[t];
              e && e !== ` ` && n++;
            }
          if (n < 8) {
            ((y.ts = 0), T());
            return;
          }
        }
        (y.s < 0.01 && ((y.x = y.tx), (y.y = y.ty)), (y.ts = 1), T());
      }
    },
    A = (e) => {
      e.pointerType === `touch` && l === !0 && (D.add(e.pointerId), k(e));
    },
    j = (e) => {
      (e.pointerType !== `touch` || D.delete(e.pointerId)) && ((y.ts = 0), T());
    },
    M = () => {
      y.ts !== 0 && ((y.ts = 0), T());
    };
  l &&
    (document.addEventListener(`scroll`, M, { capture: !0, passive: !0 }),
    r.addEventListener(`pointermove`, k, { passive: !0 }),
    r.addEventListener(`pointerdown`, A, { passive: !0 }),
    r.addEventListener(`pointerleave`, j, { passive: !0 }),
    r.addEventListener(`pointerup`, j, { passive: !0 }),
    r.addEventListener(`pointercancel`, j, { passive: !0 }));
  let N = 0,
    P = new ResizeObserver(() => {
      N ||= requestAnimationFrame(() => ((N = 0), v()));
    }),
    F = async () => {
      try {
        d = await i(s);
      } catch (e) {
        console.error(e);
        return;
      }
      f ||
        ((p = _()),
        (m = _()),
        (m.style.inset = `auto`),
        (m.style.left = m.style.top = `0`),
        (m.style.visibility = `hidden`),
        (m.style.willChange = `transform`),
        u ||
          ((p.style.opacity = `0`), (p.style.transition = `opacity .4s ease`)),
        v(),
        P.observe(r),
        requestAnimationFrame(() => p && (p.style.opacity = `1`)),
        (r.dataset.ready = ``));
    },
    I = new IntersectionObserver(
      ([e]) => {
        e.isIntersecting && (I.disconnect(), F());
      },
      { rootMargin: `400px` },
    );
  return (
    I.observe(r),
    () => {
      ((f = !0),
        I.disconnect(),
        P.disconnect(),
        cancelAnimationFrame(S),
        cancelAnimationFrame(N),
        document.removeEventListener(`scroll`, M, { capture: !0 }),
        r.removeEventListener(`pointermove`, k),
        r.removeEventListener(`pointerdown`, A),
        r.removeEventListener(`pointerleave`, j),
        r.removeEventListener(`pointerup`, j),
        r.removeEventListener(`pointercancel`, j),
        p?.remove(),
        m?.remove(),
        delete r.dataset.ready);
    }
  );
}
export function mountFooterArt(s, c) {
  var l = null,
    u = (e) => {
      if (l) return l;
      let t = document.createElement(`canvas`);
      ((t.width = e.cols), (t.height = e.rows));
      let n = t.getContext(`2d`, { willReadFrequently: !0 });
      n.drawImage(e.colors, 0, 0);
      let r = n.getImageData(0, 0, e.cols, e.rows).data;
      l = new Float32Array(e.cols * e.rows);
      for (let e = 0; e < l.length; e++)
        l[e] =
          (0.2126 * r[e * 4] + 0.7152 * r[e * 4 + 1] + 0.0722 * r[e * 4 + 2]) /
          255;
      return l;
    },
    d = ` .:;!+*xoX#%&@`,
    f = (e, t) => {
      let n = u(t),
        r = c.getBoundingClientRect(),
        i = s.getBoundingClientRect();
      if (!r.width || !r.height) return;
      let a = Math.min(devicePixelRatio || 1, 2),
        o = document.createElement(`canvas`);
      ((o.width = Math.round(r.width * a)),
        (o.height = Math.round(r.height * a)));
      let l = o.getContext(`2d`);
      l.scale(a, a);
      let f = l.createLinearGradient(0, 0, 0, r.height);
      (f.addColorStop(0, `#c5d3e6`),
        f.addColorStop(1, `#55657c`),
        (l.fillStyle = f),
        l.fillRect(0, 0, r.width, r.height));
      let p = i.left + e.x - r.left,
        m = i.top + e.y - r.top,
        h = Math.max(0, Math.floor(-p / e.cw)),
        g = Math.min(t.cols, Math.ceil((r.width - p) / e.cw)),
        _ = Math.max(0, Math.floor(-m / e.size)),
        v = Math.min(t.rows, Math.ceil((r.height - m) / e.size));
      ((l.font = `400 ${e.size}px "Wander ASCII Mono"`),
        (l.letterSpacing = `0px`),
        (l.textBaseline = `alphabetic`));
      let y = l.createLinearGradient(0, 0, 0, r.height);
      (y.addColorStop(0, `#edf4ff`),
        y.addColorStop(1, `#91b5e7`),
        (l.fillStyle = y));
      for (let r = _; r < v; r++) {
        let i = ``;
        for (let e = h; e < g; e++) {
          let a = n[r * t.cols + e];
          i += d[Math.min(13, 5 + Math.round(a * 2.4 * 8))];
        }
        l.fillText(i, p + h * e.cw, m + (r + 0.86) * e.size);
      }
      ((c.style.backgroundImage = `url(${o.toDataURL()})`),
        c.classList.add(`is-textured`));
    };
  return o(s, {
    src: `/art/rodape`,
    onDraw: (e, t) => document.fonts.ready.then(() => f(e, t)),
  });
}
