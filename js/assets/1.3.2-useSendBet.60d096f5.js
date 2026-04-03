import {
  _ as ee,
  g as Ne,
  o as te,
  c as ie,
  t as A,
  n as Ge,
  w as ve,
  x as Se,
  O as oe,
  P as k,
  r as P,
  Q as be,
  J as je,
  R as Re,
  A as ye,
  S as we,
  T as Ve,
  f as Fe,
  U as He,
  z as We,
  V as de,
  G as qe,
  $ as Ye,
} from "./1.3.2-index.cbad28ea.js";
const Xe = { class: "pictureClass" },
  Ue = ["srcset"],
  Ke = ["src", "width", "height", "alt"],
  Je = Ne({
    __name: "TheImg",
    props: {
      src: { type: String, require: !0, default: "" },
      width: { type: Number, require: !0, default: 0 },
      height: { type: Number, require: !0, default: 0 },
      alt: { type: String, require: !1, default: "" },
      imgClass: { type: String, require: !1, default: "" },
    },
    setup(e) {
      return (t, i) => (
        te(),
        ie("picture", Xe, [
          A(
            "source",
            { srcset: `${e.src}.webp`, type: "image/webp" },
            null,
            8,
            Ue,
          ),
          A(
            "img",
            {
              class: Ge(e.imgClass),
              src: `${e.src}.png`,
              width: e.width,
              height: e.height,
              alt: e.alt,
            },
            null,
            10,
            Ke,
          ),
        ])
      );
    },
  });
var On = ee(Je, [["__scopeId", "data-v-e6a68cb8"]]),
  Qe = "/images/um/icon-logout.gif";
const Ze = {},
  et = (e) => (ve("data-v-51408ddc"), (e = e()), Se(), e),
  tt = { class: "wrapper" },
  it = et(() =>
    A(
      "div",
      null,
      [
        A("img", {
          class: "wrapper__icon",
          src: Qe,
          alt: "You've Been Logged Out",
          width: "72",
          height: "67",
        }),
        A("div", { class: "wrapper__title" }, "You've Been Logged Out"),
        A("div", { class: "wrapper__content" }, "Please login Luckco7 again."),
      ],
      -1,
    ),
  ),
  nt = [it];
function st(e, t) {
  return (te(), ie("div", tt, nt));
}
var Mn = ee(Ze, [
    ["render", st],
    ["__scopeId", "data-v-51408ddc"],
  ]),
  at = "/images/um/icon-um.gif";
const rt = {},
  lt = (e) => (ve("data-v-6ea48e18"), (e = e()), Se(), e),
  ot = { class: "wrapper" },
  dt = lt(() =>
    A(
      "div",
      null,
      [
        A("img", {
          class: "wrapper__icon",
          src: at,
          alt: "System Maintenance",
          width: "72",
          height: "67",
        }),
        A("div", { class: "wrapper__title" }, "System Maintenance"),
        A("div", { class: "wrapper__content" }, [
          oe(" A system maintenance is currently underway "),
          A("br"),
          oe(" Please visit us again shortly "),
        ]),
      ],
      -1,
    ),
  ),
  ut = [dt];
function ft(e, t) {
  return (te(), ie("div", ot, ut));
}
var $n = ee(rt, [
  ["render", ft],
  ["__scopeId", "data-v-6ea48e18"],
]);
function ue(e) {
  return (
    e !== null &&
    typeof e == "object" &&
    "constructor" in e &&
    e.constructor === Object
  );
}
function ne(e = {}, t = {}) {
  Object.keys(t).forEach((i) => {
    typeof e[i] == "undefined"
      ? (e[i] = t[i])
      : ue(t[i]) && ue(e[i]) && Object.keys(t[i]).length > 0 && ne(e[i], t[i]);
  });
}
const Ce = {
  body: {},
  addEventListener() {},
  removeEventListener() {},
  activeElement: { blur() {}, nodeName: "" },
  querySelector() {
    return null;
  },
  querySelectorAll() {
    return [];
  },
  getElementById() {
    return null;
  },
  createEvent() {
    return { initEvent() {} };
  },
  createElement() {
    return {
      children: [],
      childNodes: [],
      style: {},
      setAttribute() {},
      getElementsByTagName() {
        return [];
      },
    };
  },
  createElementNS() {
    return {};
  },
  importNode() {
    return null;
  },
  location: {
    hash: "",
    host: "",
    hostname: "",
    href: "",
    origin: "",
    pathname: "",
    protocol: "",
    search: "",
  },
};
function B() {
  const e = typeof document != "undefined" ? document : {};
  return (ne(e, Ce), e);
}
const ct = {
  document: Ce,
  navigator: { userAgent: "" },
  location: {
    hash: "",
    host: "",
    hostname: "",
    href: "",
    origin: "",
    pathname: "",
    protocol: "",
    search: "",
  },
  history: { replaceState() {}, pushState() {}, go() {}, back() {} },
  CustomEvent: function () {
    return this;
  },
  addEventListener() {},
  removeEventListener() {},
  getComputedStyle() {
    return {
      getPropertyValue() {
        return "";
      },
    };
  },
  Image() {},
  Date() {},
  screen: {},
  setTimeout() {},
  clearTimeout() {},
  matchMedia() {
    return {};
  },
  requestAnimationFrame(e) {
    return typeof setTimeout == "undefined" ? (e(), null) : setTimeout(e, 0);
  },
  cancelAnimationFrame(e) {
    typeof setTimeout != "undefined" && clearTimeout(e);
  },
};
function $() {
  const e = typeof window != "undefined" ? window : {};
  return (ne(e, ct), e);
}
function pt(e) {
  const t = e.__proto__;
  Object.defineProperty(e, "__proto__", {
    get() {
      return t;
    },
    set(i) {
      t.__proto__ = i;
    },
  });
}
class D extends Array {
  constructor(t) {
    typeof t == "number" ? super(t) : (super(...(t || [])), pt(this));
  }
}
function F(e = []) {
  const t = [];
  return (
    e.forEach((i) => {
      Array.isArray(i) ? t.push(...F(i)) : t.push(i);
    }),
    t
  );
}
function Te(e, t) {
  return Array.prototype.filter.call(e, t);
}
function ht(e) {
  const t = [];
  for (let i = 0; i < e.length; i += 1) t.indexOf(e[i]) === -1 && t.push(e[i]);
  return t;
}
function gt(e, t) {
  if (typeof e != "string") return [e];
  const i = [],
    n = t.querySelectorAll(e);
  for (let s = 0; s < n.length; s += 1) i.push(n[s]);
  return i;
}
function v(e, t) {
  const i = $(),
    n = B();
  let s = [];
  if (!t && e instanceof D) return e;
  if (!e) return new D(s);
  if (typeof e == "string") {
    const a = e.trim();
    if (a.indexOf("<") >= 0 && a.indexOf(">") >= 0) {
      let l = "div";
      (a.indexOf("<li") === 0 && (l = "ul"),
        a.indexOf("<tr") === 0 && (l = "tbody"),
        (a.indexOf("<td") === 0 || a.indexOf("<th") === 0) && (l = "tr"),
        a.indexOf("<tbody") === 0 && (l = "table"),
        a.indexOf("<option") === 0 && (l = "select"));
      const d = n.createElement(l);
      d.innerHTML = a;
      for (let r = 0; r < d.childNodes.length; r += 1) s.push(d.childNodes[r]);
    } else s = gt(e.trim(), t || n);
  } else if (e.nodeType || e === i || e === n) s.push(e);
  else if (Array.isArray(e)) {
    if (e instanceof D) return e;
    s = e;
  }
  return new D(ht(s));
}
v.fn = D.prototype;
function mt(...e) {
  const t = F(e.map((i) => i.split(" ")));
  return (
    this.forEach((i) => {
      i.classList.add(...t);
    }),
    this
  );
}
function vt(...e) {
  const t = F(e.map((i) => i.split(" ")));
  return (
    this.forEach((i) => {
      i.classList.remove(...t);
    }),
    this
  );
}
function St(...e) {
  const t = F(e.map((i) => i.split(" ")));
  this.forEach((i) => {
    t.forEach((n) => {
      i.classList.toggle(n);
    });
  });
}
function bt(...e) {
  const t = F(e.map((i) => i.split(" ")));
  return (
    Te(this, (i) => t.filter((n) => i.classList.contains(n)).length > 0)
      .length > 0
  );
}
function yt(e, t) {
  if (arguments.length === 1 && typeof e == "string")
    return this[0] ? this[0].getAttribute(e) : void 0;
  for (let i = 0; i < this.length; i += 1)
    if (arguments.length === 2) this[i].setAttribute(e, t);
    else
      for (const n in e) ((this[i][n] = e[n]), this[i].setAttribute(n, e[n]));
  return this;
}
function wt(e) {
  for (let t = 0; t < this.length; t += 1) this[t].removeAttribute(e);
  return this;
}
function Ct(e) {
  for (let t = 0; t < this.length; t += 1) this[t].style.transform = e;
  return this;
}
function Tt(e) {
  for (let t = 0; t < this.length; t += 1)
    this[t].style.transitionDuration = typeof e != "string" ? `${e}ms` : e;
  return this;
}
function xt(...e) {
  let [t, i, n, s] = e;
  (typeof e[1] == "function" && (([t, n, s] = e), (i = void 0)), s || (s = !1));
  function a(o) {
    const u = o.target;
    if (!u) return;
    const p = o.target.dom7EventData || [];
    if ((p.indexOf(o) < 0 && p.unshift(o), v(u).is(i))) n.apply(u, p);
    else {
      const f = v(u).parents();
      for (let c = 0; c < f.length; c += 1) v(f[c]).is(i) && n.apply(f[c], p);
    }
  }
  function l(o) {
    const u = o && o.target ? o.target.dom7EventData || [] : [];
    (u.indexOf(o) < 0 && u.unshift(o), n.apply(this, u));
  }
  const d = t.split(" ");
  let r;
  for (let o = 0; o < this.length; o += 1) {
    const u = this[o];
    if (i)
      for (r = 0; r < d.length; r += 1) {
        const p = d[r];
        (u.dom7LiveListeners || (u.dom7LiveListeners = {}),
          u.dom7LiveListeners[p] || (u.dom7LiveListeners[p] = []),
          u.dom7LiveListeners[p].push({ listener: n, proxyListener: a }),
          u.addEventListener(p, a, s));
      }
    else
      for (r = 0; r < d.length; r += 1) {
        const p = d[r];
        (u.dom7Listeners || (u.dom7Listeners = {}),
          u.dom7Listeners[p] || (u.dom7Listeners[p] = []),
          u.dom7Listeners[p].push({ listener: n, proxyListener: l }),
          u.addEventListener(p, l, s));
      }
  }
  return this;
}
function Et(...e) {
  let [t, i, n, s] = e;
  (typeof e[1] == "function" && (([t, n, s] = e), (i = void 0)), s || (s = !1));
  const a = t.split(" ");
  for (let l = 0; l < a.length; l += 1) {
    const d = a[l];
    for (let r = 0; r < this.length; r += 1) {
      const o = this[r];
      let u;
      if (
        (!i && o.dom7Listeners
          ? (u = o.dom7Listeners[d])
          : i && o.dom7LiveListeners && (u = o.dom7LiveListeners[d]),
        u && u.length)
      )
        for (let p = u.length - 1; p >= 0; p -= 1) {
          const f = u[p];
          (n && f.listener === n) ||
          (n &&
            f.listener &&
            f.listener.dom7proxy &&
            f.listener.dom7proxy === n)
            ? (o.removeEventListener(d, f.proxyListener, s), u.splice(p, 1))
            : n ||
              (o.removeEventListener(d, f.proxyListener, s), u.splice(p, 1));
        }
    }
  }
  return this;
}
function _t(...e) {
  const t = $(),
    i = e[0].split(" "),
    n = e[1];
  for (let s = 0; s < i.length; s += 1) {
    const a = i[s];
    for (let l = 0; l < this.length; l += 1) {
      const d = this[l];
      if (t.CustomEvent) {
        const r = new t.CustomEvent(a, {
          detail: n,
          bubbles: !0,
          cancelable: !0,
        });
        ((d.dom7EventData = e.filter((o, u) => u > 0)),
          d.dispatchEvent(r),
          (d.dom7EventData = []),
          delete d.dom7EventData);
      }
    }
  }
  return this;
}
function Ot(e) {
  const t = this;
  function i(n) {
    n.target === this && (e.call(this, n), t.off("transitionend", i));
  }
  return (e && t.on("transitionend", i), this);
}
function Mt(e) {
  if (this.length > 0) {
    if (e) {
      const t = this.styles();
      return (
        this[0].offsetWidth +
        parseFloat(t.getPropertyValue("margin-right")) +
        parseFloat(t.getPropertyValue("margin-left"))
      );
    }
    return this[0].offsetWidth;
  }
  return null;
}
function $t(e) {
  if (this.length > 0) {
    if (e) {
      const t = this.styles();
      return (
        this[0].offsetHeight +
        parseFloat(t.getPropertyValue("margin-top")) +
        parseFloat(t.getPropertyValue("margin-bottom"))
      );
    }
    return this[0].offsetHeight;
  }
  return null;
}
function Pt() {
  if (this.length > 0) {
    const e = $(),
      t = B(),
      i = this[0],
      n = i.getBoundingClientRect(),
      s = t.body,
      a = i.clientTop || s.clientTop || 0,
      l = i.clientLeft || s.clientLeft || 0,
      d = i === e ? e.scrollY : i.scrollTop,
      r = i === e ? e.scrollX : i.scrollLeft;
    return { top: n.top + d - a, left: n.left + r - l };
  }
  return null;
}
function Lt() {
  const e = $();
  return this[0] ? e.getComputedStyle(this[0], null) : {};
}
function Bt(e, t) {
  const i = $();
  let n;
  if (arguments.length === 1)
    if (typeof e == "string") {
      if (this[0]) return i.getComputedStyle(this[0], null).getPropertyValue(e);
    } else {
      for (n = 0; n < this.length; n += 1)
        for (const s in e) this[n].style[s] = e[s];
      return this;
    }
  if (arguments.length === 2 && typeof e == "string") {
    for (n = 0; n < this.length; n += 1) this[n].style[e] = t;
    return this;
  }
  return this;
}
function It(e) {
  return e
    ? (this.forEach((t, i) => {
        e.apply(t, [t, i]);
      }),
      this)
    : this;
}
function zt(e) {
  const t = Te(this, e);
  return v(t);
}
function kt(e) {
  if (typeof e == "undefined") return this[0] ? this[0].innerHTML : null;
  for (let t = 0; t < this.length; t += 1) this[t].innerHTML = e;
  return this;
}
function At(e) {
  if (typeof e == "undefined")
    return this[0] ? this[0].textContent.trim() : null;
  for (let t = 0; t < this.length; t += 1) this[t].textContent = e;
  return this;
}
function Dt(e) {
  const t = $(),
    i = B(),
    n = this[0];
  let s, a;
  if (!n || typeof e == "undefined") return !1;
  if (typeof e == "string") {
    if (n.matches) return n.matches(e);
    if (n.webkitMatchesSelector) return n.webkitMatchesSelector(e);
    if (n.msMatchesSelector) return n.msMatchesSelector(e);
    for (s = v(e), a = 0; a < s.length; a += 1) if (s[a] === n) return !0;
    return !1;
  }
  if (e === i) return n === i;
  if (e === t) return n === t;
  if (e.nodeType || e instanceof D) {
    for (s = e.nodeType ? [e] : e, a = 0; a < s.length; a += 1)
      if (s[a] === n) return !0;
    return !1;
  }
  return !1;
}
function Nt() {
  let e = this[0],
    t;
  if (e) {
    for (t = 0; (e = e.previousSibling) !== null; )
      e.nodeType === 1 && (t += 1);
    return t;
  }
}
function Gt(e) {
  if (typeof e == "undefined") return this;
  const t = this.length;
  if (e > t - 1) return v([]);
  if (e < 0) {
    const i = t + e;
    return i < 0 ? v([]) : v([this[i]]);
  }
  return v([this[e]]);
}
function jt(...e) {
  let t;
  const i = B();
  for (let n = 0; n < e.length; n += 1) {
    t = e[n];
    for (let s = 0; s < this.length; s += 1)
      if (typeof t == "string") {
        const a = i.createElement("div");
        for (a.innerHTML = t; a.firstChild; ) this[s].appendChild(a.firstChild);
      } else if (t instanceof D)
        for (let a = 0; a < t.length; a += 1) this[s].appendChild(t[a]);
      else this[s].appendChild(t);
  }
  return this;
}
function Rt(e) {
  const t = B();
  let i, n;
  for (i = 0; i < this.length; i += 1)
    if (typeof e == "string") {
      const s = t.createElement("div");
      for (s.innerHTML = e, n = s.childNodes.length - 1; n >= 0; n -= 1)
        this[i].insertBefore(s.childNodes[n], this[i].childNodes[0]);
    } else if (e instanceof D)
      for (n = 0; n < e.length; n += 1)
        this[i].insertBefore(e[n], this[i].childNodes[0]);
    else this[i].insertBefore(e, this[i].childNodes[0]);
  return this;
}
function Vt(e) {
  return this.length > 0
    ? e
      ? this[0].nextElementSibling && v(this[0].nextElementSibling).is(e)
        ? v([this[0].nextElementSibling])
        : v([])
      : this[0].nextElementSibling
        ? v([this[0].nextElementSibling])
        : v([])
    : v([]);
}
function Ft(e) {
  const t = [];
  let i = this[0];
  if (!i) return v([]);
  for (; i.nextElementSibling; ) {
    const n = i.nextElementSibling;
    (e ? v(n).is(e) && t.push(n) : t.push(n), (i = n));
  }
  return v(t);
}
function Ht(e) {
  if (this.length > 0) {
    const t = this[0];
    return e
      ? t.previousElementSibling && v(t.previousElementSibling).is(e)
        ? v([t.previousElementSibling])
        : v([])
      : t.previousElementSibling
        ? v([t.previousElementSibling])
        : v([]);
  }
  return v([]);
}
function Wt(e) {
  const t = [];
  let i = this[0];
  if (!i) return v([]);
  for (; i.previousElementSibling; ) {
    const n = i.previousElementSibling;
    (e ? v(n).is(e) && t.push(n) : t.push(n), (i = n));
  }
  return v(t);
}
function qt(e) {
  const t = [];
  for (let i = 0; i < this.length; i += 1)
    this[i].parentNode !== null &&
      (e
        ? v(this[i].parentNode).is(e) && t.push(this[i].parentNode)
        : t.push(this[i].parentNode));
  return v(t);
}
function Yt(e) {
  const t = [];
  for (let i = 0; i < this.length; i += 1) {
    let n = this[i].parentNode;
    for (; n; ) (e ? v(n).is(e) && t.push(n) : t.push(n), (n = n.parentNode));
  }
  return v(t);
}
function Xt(e) {
  let t = this;
  return typeof e == "undefined"
    ? v([])
    : (t.is(e) || (t = t.parents(e).eq(0)), t);
}
function Ut(e) {
  const t = [];
  for (let i = 0; i < this.length; i += 1) {
    const n = this[i].querySelectorAll(e);
    for (let s = 0; s < n.length; s += 1) t.push(n[s]);
  }
  return v(t);
}
function Kt(e) {
  const t = [];
  for (let i = 0; i < this.length; i += 1) {
    const n = this[i].children;
    for (let s = 0; s < n.length; s += 1) (!e || v(n[s]).is(e)) && t.push(n[s]);
  }
  return v(t);
}
function Jt() {
  for (let e = 0; e < this.length; e += 1)
    this[e].parentNode && this[e].parentNode.removeChild(this[e]);
  return this;
}
const fe = {
  addClass: mt,
  removeClass: vt,
  hasClass: bt,
  toggleClass: St,
  attr: yt,
  removeAttr: wt,
  transform: Ct,
  transition: Tt,
  on: xt,
  off: Et,
  trigger: _t,
  transitionEnd: Ot,
  outerWidth: Mt,
  outerHeight: $t,
  styles: Lt,
  offset: Pt,
  css: Bt,
  each: It,
  html: kt,
  text: At,
  is: Dt,
  index: Nt,
  eq: Gt,
  append: jt,
  prepend: Rt,
  next: Vt,
  nextAll: Ft,
  prev: Ht,
  prevAll: Wt,
  parent: qt,
  parents: Yt,
  closest: Xt,
  find: Ut,
  children: Kt,
  filter: zt,
  remove: Jt,
};
Object.keys(fe).forEach((e) => {
  Object.defineProperty(v.fn, e, { value: fe[e], writable: !0 });
});
function Qt(e) {
  const t = e;
  Object.keys(t).forEach((i) => {
    try {
      t[i] = null;
    } catch {}
    try {
      delete t[i];
    } catch {}
  });
}
function Z(e, t = 0) {
  return setTimeout(e, t);
}
function V() {
  return Date.now();
}
function Zt(e) {
  const t = $();
  let i;
  return (
    t.getComputedStyle && (i = t.getComputedStyle(e, null)),
    !i && e.currentStyle && (i = e.currentStyle),
    i || (i = e.style),
    i
  );
}
function ei(e, t = "x") {
  const i = $();
  let n, s, a;
  const l = Zt(e);
  return (
    i.WebKitCSSMatrix
      ? ((s = l.transform || l.webkitTransform),
        s.split(",").length > 6 &&
          (s = s
            .split(", ")
            .map((d) => d.replace(",", "."))
            .join(", ")),
        (a = new i.WebKitCSSMatrix(s === "none" ? "" : s)))
      : ((a =
          l.MozTransform ||
          l.OTransform ||
          l.MsTransform ||
          l.msTransform ||
          l.transform ||
          l
            .getPropertyValue("transform")
            .replace("translate(", "matrix(1, 0, 0, 1,")),
        (n = a.toString().split(","))),
    t === "x" &&
      (i.WebKitCSSMatrix
        ? (s = a.m41)
        : n.length === 16
          ? (s = parseFloat(n[12]))
          : (s = parseFloat(n[4]))),
    t === "y" &&
      (i.WebKitCSSMatrix
        ? (s = a.m42)
        : n.length === 16
          ? (s = parseFloat(n[13]))
          : (s = parseFloat(n[5]))),
    s || 0
  );
}
function H(e) {
  return (
    typeof e == "object" &&
    e !== null &&
    e.constructor &&
    Object.prototype.toString.call(e).slice(8, -1) === "Object"
  );
}
function ti(e) {
  return typeof window != "undefined" &&
    typeof window.HTMLElement != "undefined"
    ? e instanceof HTMLElement
    : e && (e.nodeType === 1 || e.nodeType === 11);
}
function I(...e) {
  const t = Object(e[0]),
    i = ["__proto__", "constructor", "prototype"];
  for (let n = 1; n < e.length; n += 1) {
    const s = e[n];
    if (s != null && !ti(s)) {
      const a = Object.keys(Object(s)).filter((l) => i.indexOf(l) < 0);
      for (let l = 0, d = a.length; l < d; l += 1) {
        const r = a[l],
          o = Object.getOwnPropertyDescriptor(s, r);
        o !== void 0 &&
          o.enumerable &&
          (H(t[r]) && H(s[r])
            ? s[r].__swiper__
              ? (t[r] = s[r])
              : I(t[r], s[r])
            : !H(t[r]) && H(s[r])
              ? ((t[r] = {}), s[r].__swiper__ ? (t[r] = s[r]) : I(t[r], s[r]))
              : (t[r] = s[r]));
      }
    }
  }
  return t;
}
function W(e, t, i) {
  e.style.setProperty(t, i);
}
function xe({ swiper: e, targetPosition: t, side: i }) {
  const n = $(),
    s = -e.translate;
  let a = null,
    l;
  const d = e.params.speed;
  ((e.wrapperEl.style.scrollSnapType = "none"),
    n.cancelAnimationFrame(e.cssModeFrameID));
  const r = t > s ? "next" : "prev",
    o = (p, f) => (r === "next" && p >= f) || (r === "prev" && p <= f),
    u = () => {
      ((l = new Date().getTime()), a === null && (a = l));
      const p = Math.max(Math.min((l - a) / d, 1), 0),
        f = 0.5 - Math.cos(p * Math.PI) / 2;
      let c = s + f * (t - s);
      if ((o(c, t) && (c = t), e.wrapperEl.scrollTo({ [i]: c }), o(c, t))) {
        ((e.wrapperEl.style.overflow = "hidden"),
          (e.wrapperEl.style.scrollSnapType = ""),
          setTimeout(() => {
            ((e.wrapperEl.style.overflow = ""),
              e.wrapperEl.scrollTo({ [i]: c }));
          }),
          n.cancelAnimationFrame(e.cssModeFrameID));
        return;
      }
      e.cssModeFrameID = n.requestAnimationFrame(u);
    };
  u();
}
let Y;
function ii() {
  const e = $(),
    t = B();
  return {
    smoothScroll:
      t.documentElement && "scrollBehavior" in t.documentElement.style,
    touch: !!(
      "ontouchstart" in e ||
      (e.DocumentTouch && t instanceof e.DocumentTouch)
    ),
    passiveListener: (function () {
      let n = !1;
      try {
        const s = Object.defineProperty({}, "passive", {
          get() {
            n = !0;
          },
        });
        e.addEventListener("testPassiveListener", null, s);
      } catch {}
      return n;
    })(),
    gestures: (function () {
      return "ongesturestart" in e;
    })(),
  };
}
function Ee() {
  return (Y || (Y = ii()), Y);
}
let X;
function ni({ userAgent: e } = {}) {
  const t = Ee(),
    i = $(),
    n = i.navigator.platform,
    s = e || i.navigator.userAgent,
    a = { ios: !1, android: !1 },
    l = i.screen.width,
    d = i.screen.height,
    r = s.match(/(Android);?[\s\/]+([\d.]+)?/);
  let o = s.match(/(iPad).*OS\s([\d_]+)/);
  const u = s.match(/(iPod)(.*OS\s([\d_]+))?/),
    p = !o && s.match(/(iPhone\sOS|iOS)\s([\d_]+)/),
    f = n === "Win32";
  let c = n === "MacIntel";
  const h = [
    "1024x1366",
    "1366x1024",
    "834x1194",
    "1194x834",
    "834x1112",
    "1112x834",
    "768x1024",
    "1024x768",
    "820x1180",
    "1180x820",
    "810x1080",
    "1080x810",
  ];
  return (
    !o &&
      c &&
      t.touch &&
      h.indexOf(`${l}x${d}`) >= 0 &&
      ((o = s.match(/(Version)\/([\d.]+)/)),
      o || (o = [0, 1, "13_0_0"]),
      (c = !1)),
    r && !f && ((a.os = "android"), (a.android = !0)),
    (o || p || u) && ((a.os = "ios"), (a.ios = !0)),
    a
  );
}
function si(e = {}) {
  return (X || (X = ni(e)), X);
}
let U;
function ai() {
  const e = $();
  function t() {
    const i = e.navigator.userAgent.toLowerCase();
    return (
      i.indexOf("safari") >= 0 &&
      i.indexOf("chrome") < 0 &&
      i.indexOf("android") < 0
    );
  }
  return {
    isSafari: t(),
    isWebView: /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(
      e.navigator.userAgent,
    ),
  };
}
function ri() {
  return (U || (U = ai()), U);
}
function li({ swiper: e, on: t, emit: i }) {
  const n = $();
  let s = null;
  const a = () => {
      !e || e.destroyed || !e.initialized || (i("beforeResize"), i("resize"));
    },
    l = () => {
      !e ||
        e.destroyed ||
        !e.initialized ||
        ((s = new ResizeObserver((o) => {
          const { width: u, height: p } = e;
          let f = u,
            c = p;
          (o.forEach(({ contentBoxSize: h, contentRect: m, target: g }) => {
            (g && g !== e.el) ||
              ((f = m ? m.width : (h[0] || h).inlineSize),
              (c = m ? m.height : (h[0] || h).blockSize));
          }),
            (f !== u || c !== p) && a());
        })),
        s.observe(e.el));
    },
    d = () => {
      s && s.unobserve && e.el && (s.unobserve(e.el), (s = null));
    },
    r = () => {
      !e || e.destroyed || !e.initialized || i("orientationchange");
    };
  (t("init", () => {
    if (e.params.resizeObserver && typeof n.ResizeObserver != "undefined") {
      l();
      return;
    }
    (n.addEventListener("resize", a),
      n.addEventListener("orientationchange", r));
  }),
    t("destroy", () => {
      (d(),
        n.removeEventListener("resize", a),
        n.removeEventListener("orientationchange", r));
    }));
}
function oi({ swiper: e, extendParams: t, on: i, emit: n }) {
  const s = [],
    a = $(),
    l = (o, u = {}) => {
      const p = a.MutationObserver || a.WebkitMutationObserver,
        f = new p((c) => {
          if (c.length === 1) {
            n("observerUpdate", c[0]);
            return;
          }
          const h = function () {
            n("observerUpdate", c[0]);
          };
          a.requestAnimationFrame
            ? a.requestAnimationFrame(h)
            : a.setTimeout(h, 0);
        });
      (f.observe(o, {
        attributes: typeof u.attributes == "undefined" ? !0 : u.attributes,
        childList: typeof u.childList == "undefined" ? !0 : u.childList,
        characterData:
          typeof u.characterData == "undefined" ? !0 : u.characterData,
      }),
        s.push(f));
    },
    d = () => {
      if (!!e.params.observer) {
        if (e.params.observeParents) {
          const o = e.$el.parents();
          for (let u = 0; u < o.length; u += 1) l(o[u]);
        }
        (l(e.$el[0], { childList: e.params.observeSlideChildren }),
          l(e.$wrapperEl[0], { attributes: !1 }));
      }
    },
    r = () => {
      (s.forEach((o) => {
        o.disconnect();
      }),
        s.splice(0, s.length));
    };
  (t({ observer: !1, observeParents: !1, observeSlideChildren: !1 }),
    i("init", d),
    i("destroy", r));
}
var di = {
  on(e, t, i) {
    const n = this;
    if (typeof t != "function") return n;
    const s = i ? "unshift" : "push";
    return (
      e.split(" ").forEach((a) => {
        (n.eventsListeners[a] || (n.eventsListeners[a] = []),
          n.eventsListeners[a][s](t));
      }),
      n
    );
  },
  once(e, t, i) {
    const n = this;
    if (typeof t != "function") return n;
    function s(...a) {
      (n.off(e, s), s.__emitterProxy && delete s.__emitterProxy, t.apply(n, a));
    }
    return ((s.__emitterProxy = t), n.on(e, s, i));
  },
  onAny(e, t) {
    const i = this;
    if (typeof e != "function") return i;
    const n = t ? "unshift" : "push";
    return (
      i.eventsAnyListeners.indexOf(e) < 0 && i.eventsAnyListeners[n](e),
      i
    );
  },
  offAny(e) {
    const t = this;
    if (!t.eventsAnyListeners) return t;
    const i = t.eventsAnyListeners.indexOf(e);
    return (i >= 0 && t.eventsAnyListeners.splice(i, 1), t);
  },
  off(e, t) {
    const i = this;
    return (
      i.eventsListeners &&
        e.split(" ").forEach((n) => {
          typeof t == "undefined"
            ? (i.eventsListeners[n] = [])
            : i.eventsListeners[n] &&
              i.eventsListeners[n].forEach((s, a) => {
                (s === t || (s.__emitterProxy && s.__emitterProxy === t)) &&
                  i.eventsListeners[n].splice(a, 1);
              });
        }),
      i
    );
  },
  emit(...e) {
    const t = this;
    if (!t.eventsListeners) return t;
    let i, n, s;
    return (
      typeof e[0] == "string" || Array.isArray(e[0])
        ? ((i = e[0]), (n = e.slice(1, e.length)), (s = t))
        : ((i = e[0].events), (n = e[0].data), (s = e[0].context || t)),
      n.unshift(s),
      (Array.isArray(i) ? i : i.split(" ")).forEach((l) => {
        (t.eventsAnyListeners &&
          t.eventsAnyListeners.length &&
          t.eventsAnyListeners.forEach((d) => {
            d.apply(s, [l, ...n]);
          }),
          t.eventsListeners &&
            t.eventsListeners[l] &&
            t.eventsListeners[l].forEach((d) => {
              d.apply(s, n);
            }));
      }),
      t
    );
  },
};
function ui() {
  const e = this;
  let t, i;
  const n = e.$el;
  (typeof e.params.width != "undefined" && e.params.width !== null
    ? (t = e.params.width)
    : (t = n[0].clientWidth),
    typeof e.params.height != "undefined" && e.params.height !== null
      ? (i = e.params.height)
      : (i = n[0].clientHeight),
    !((t === 0 && e.isHorizontal()) || (i === 0 && e.isVertical())) &&
      ((t =
        t -
        parseInt(n.css("padding-left") || 0, 10) -
        parseInt(n.css("padding-right") || 0, 10)),
      (i =
        i -
        parseInt(n.css("padding-top") || 0, 10) -
        parseInt(n.css("padding-bottom") || 0, 10)),
      Number.isNaN(t) && (t = 0),
      Number.isNaN(i) && (i = 0),
      Object.assign(e, {
        width: t,
        height: i,
        size: e.isHorizontal() ? t : i,
      })));
}
function fi() {
  const e = this;
  function t(x) {
    return e.isHorizontal()
      ? x
      : {
          width: "height",
          "margin-top": "margin-left",
          "margin-bottom ": "margin-right",
          "margin-left": "margin-top",
          "margin-right": "margin-bottom",
          "padding-left": "padding-top",
          "padding-right": "padding-bottom",
          marginRight: "marginBottom",
        }[x];
  }
  function i(x, T) {
    return parseFloat(x.getPropertyValue(t(T)) || 0);
  }
  const n = e.params,
    { $wrapperEl: s, size: a, rtlTranslate: l, wrongRTL: d } = e,
    r = e.virtual && n.virtual.enabled,
    o = r ? e.virtual.slides.length : e.slides.length,
    u = s.children(`.${e.params.slideClass}`),
    p = r ? e.virtual.slides.length : u.length;
  let f = [];
  const c = [],
    h = [];
  let m = n.slidesOffsetBefore;
  typeof m == "function" && (m = n.slidesOffsetBefore.call(e));
  let g = n.slidesOffsetAfter;
  typeof g == "function" && (g = n.slidesOffsetAfter.call(e));
  const S = e.snapGrid.length,
    C = e.slidesGrid.length;
  let b = n.spaceBetween,
    w = -m,
    y = 0,
    E = 0;
  if (typeof a == "undefined") return;
  (typeof b == "string" &&
    b.indexOf("%") >= 0 &&
    (b = (parseFloat(b.replace("%", "")) / 100) * a),
    (e.virtualSize = -b),
    l
      ? u.css({ marginLeft: "", marginBottom: "", marginTop: "" })
      : u.css({ marginRight: "", marginBottom: "", marginTop: "" }),
    n.centeredSlides &&
      n.cssMode &&
      (W(e.wrapperEl, "--swiper-centered-offset-before", ""),
      W(e.wrapperEl, "--swiper-centered-offset-after", "")));
  const _ = n.grid && n.grid.rows > 1 && e.grid;
  _ && e.grid.initSlides(p);
  let O;
  const z =
    n.slidesPerView === "auto" &&
    n.breakpoints &&
    Object.keys(n.breakpoints).filter(
      (x) => typeof n.breakpoints[x].slidesPerView != "undefined",
    ).length > 0;
  for (let x = 0; x < p; x += 1) {
    O = 0;
    const T = u.eq(x);
    if ((_ && e.grid.updateSlide(x, T, p, t), T.css("display") !== "none")) {
      if (n.slidesPerView === "auto") {
        z && (u[x].style[t("width")] = "");
        const M = getComputedStyle(T[0]),
          G = T[0].style.transform,
          q = T[0].style.webkitTransform;
        if (
          (G && (T[0].style.transform = "none"),
          q && (T[0].style.webkitTransform = "none"),
          n.roundLengths)
        )
          O = e.isHorizontal() ? T.outerWidth(!0) : T.outerHeight(!0);
        else {
          const se = i(M, "width"),
            ze = i(M, "padding-left"),
            ke = i(M, "padding-right"),
            ae = i(M, "margin-left"),
            re = i(M, "margin-right"),
            le = M.getPropertyValue("box-sizing");
          if (le && le === "border-box") O = se + ae + re;
          else {
            const { clientWidth: Ae, offsetWidth: De } = T[0];
            O = se + ze + ke + ae + re + (De - Ae);
          }
        }
        (G && (T[0].style.transform = G),
          q && (T[0].style.webkitTransform = q),
          n.roundLengths && (O = Math.floor(O)));
      } else
        ((O = (a - (n.slidesPerView - 1) * b) / n.slidesPerView),
          n.roundLengths && (O = Math.floor(O)),
          u[x] && (u[x].style[t("width")] = `${O}px`));
      (u[x] && (u[x].swiperSlideSize = O),
        h.push(O),
        n.centeredSlides
          ? ((w = w + O / 2 + y / 2 + b),
            y === 0 && x !== 0 && (w = w - a / 2 - b),
            x === 0 && (w = w - a / 2 - b),
            Math.abs(w) < 1 / 1e3 && (w = 0),
            n.roundLengths && (w = Math.floor(w)),
            E % n.slidesPerGroup === 0 && f.push(w),
            c.push(w))
          : (n.roundLengths && (w = Math.floor(w)),
            (E - Math.min(e.params.slidesPerGroupSkip, E)) %
              e.params.slidesPerGroup ===
              0 && f.push(w),
            c.push(w),
            (w = w + O + b)),
        (e.virtualSize += O + b),
        (y = O),
        (E += 1));
    }
  }
  if (
    ((e.virtualSize = Math.max(e.virtualSize, a) + g),
    l &&
      d &&
      (n.effect === "slide" || n.effect === "coverflow") &&
      s.css({ width: `${e.virtualSize + n.spaceBetween}px` }),
    n.setWrapperSize &&
      s.css({ [t("width")]: `${e.virtualSize + n.spaceBetween}px` }),
    _ && e.grid.updateWrapperSize(O, f, t),
    !n.centeredSlides)
  ) {
    const x = [];
    for (let T = 0; T < f.length; T += 1) {
      let M = f[T];
      (n.roundLengths && (M = Math.floor(M)),
        f[T] <= e.virtualSize - a && x.push(M));
    }
    ((f = x),
      Math.floor(e.virtualSize - a) - Math.floor(f[f.length - 1]) > 1 &&
        f.push(e.virtualSize - a));
  }
  if ((f.length === 0 && (f = [0]), n.spaceBetween !== 0)) {
    const x = e.isHorizontal() && l ? "marginLeft" : t("marginRight");
    u.filter((T, M) => (n.cssMode ? M !== u.length - 1 : !0)).css({
      [x]: `${b}px`,
    });
  }
  if (n.centeredSlides && n.centeredSlidesBounds) {
    let x = 0;
    (h.forEach((M) => {
      x += M + (n.spaceBetween ? n.spaceBetween : 0);
    }),
      (x -= n.spaceBetween));
    const T = x - a;
    f = f.map((M) => (M < 0 ? -m : M > T ? T + g : M));
  }
  if (n.centerInsufficientSlides) {
    let x = 0;
    if (
      (h.forEach((T) => {
        x += T + (n.spaceBetween ? n.spaceBetween : 0);
      }),
      (x -= n.spaceBetween),
      x < a)
    ) {
      const T = (a - x) / 2;
      (f.forEach((M, G) => {
        f[G] = M - T;
      }),
        c.forEach((M, G) => {
          c[G] = M + T;
        }));
    }
  }
  if (
    (Object.assign(e, {
      slides: u,
      snapGrid: f,
      slidesGrid: c,
      slidesSizesGrid: h,
    }),
    n.centeredSlides && n.cssMode && !n.centeredSlidesBounds)
  ) {
    (W(e.wrapperEl, "--swiper-centered-offset-before", `${-f[0]}px`),
      W(
        e.wrapperEl,
        "--swiper-centered-offset-after",
        `${e.size / 2 - h[h.length - 1] / 2}px`,
      ));
    const x = -e.snapGrid[0],
      T = -e.slidesGrid[0];
    ((e.snapGrid = e.snapGrid.map((M) => M + x)),
      (e.slidesGrid = e.slidesGrid.map((M) => M + T)));
  }
  (p !== o && e.emit("slidesLengthChange"),
    f.length !== S &&
      (e.params.watchOverflow && e.checkOverflow(),
      e.emit("snapGridLengthChange")),
    c.length !== C && e.emit("slidesGridLengthChange"),
    n.watchSlidesProgress && e.updateSlidesOffset());
}
function ci(e) {
  const t = this,
    i = [],
    n = t.virtual && t.params.virtual.enabled;
  let s = 0,
    a;
  typeof e == "number"
    ? t.setTransition(e)
    : e === !0 && t.setTransition(t.params.speed);
  const l = (d) =>
    n
      ? t.slides.filter(
          (r) => parseInt(r.getAttribute("data-swiper-slide-index"), 10) === d,
        )[0]
      : t.slides.eq(d)[0];
  if (t.params.slidesPerView !== "auto" && t.params.slidesPerView > 1)
    if (t.params.centeredSlides)
      t.visibleSlides.each((d) => {
        i.push(d);
      });
    else
      for (a = 0; a < Math.ceil(t.params.slidesPerView); a += 1) {
        const d = t.activeIndex + a;
        if (d > t.slides.length && !n) break;
        i.push(l(d));
      }
  else i.push(l(t.activeIndex));
  for (a = 0; a < i.length; a += 1)
    if (typeof i[a] != "undefined") {
      const d = i[a].offsetHeight;
      s = d > s ? d : s;
    }
  (s || s === 0) && t.$wrapperEl.css("height", `${s}px`);
}
function pi() {
  const e = this,
    t = e.slides;
  for (let i = 0; i < t.length; i += 1)
    t[i].swiperSlideOffset = e.isHorizontal()
      ? t[i].offsetLeft
      : t[i].offsetTop;
}
function hi(e = (this && this.translate) || 0) {
  const t = this,
    i = t.params,
    { slides: n, rtlTranslate: s, snapGrid: a } = t;
  if (n.length === 0) return;
  typeof n[0].swiperSlideOffset == "undefined" && t.updateSlidesOffset();
  let l = -e;
  (s && (l = e),
    n.removeClass(i.slideVisibleClass),
    (t.visibleSlidesIndexes = []),
    (t.visibleSlides = []));
  for (let d = 0; d < n.length; d += 1) {
    const r = n[d];
    let o = r.swiperSlideOffset;
    i.cssMode && i.centeredSlides && (o -= n[0].swiperSlideOffset);
    const u =
        (l + (i.centeredSlides ? t.minTranslate() : 0) - o) /
        (r.swiperSlideSize + i.spaceBetween),
      p =
        (l - a[0] + (i.centeredSlides ? t.minTranslate() : 0) - o) /
        (r.swiperSlideSize + i.spaceBetween),
      f = -(l - o),
      c = f + t.slidesSizesGrid[d];
    (((f >= 0 && f < t.size - 1) ||
      (c > 1 && c <= t.size) ||
      (f <= 0 && c >= t.size)) &&
      (t.visibleSlides.push(r),
      t.visibleSlidesIndexes.push(d),
      n.eq(d).addClass(i.slideVisibleClass)),
      (r.progress = s ? -u : u),
      (r.originalProgress = s ? -p : p));
  }
  t.visibleSlides = v(t.visibleSlides);
}
function gi(e) {
  const t = this;
  if (typeof e == "undefined") {
    const o = t.rtlTranslate ? -1 : 1;
    e = (t && t.translate && t.translate * o) || 0;
  }
  const i = t.params,
    n = t.maxTranslate() - t.minTranslate();
  let { progress: s, isBeginning: a, isEnd: l } = t;
  const d = a,
    r = l;
  (n === 0
    ? ((s = 0), (a = !0), (l = !0))
    : ((s = (e - t.minTranslate()) / n), (a = s <= 0), (l = s >= 1)),
    Object.assign(t, { progress: s, isBeginning: a, isEnd: l }),
    (i.watchSlidesProgress || (i.centeredSlides && i.autoHeight)) &&
      t.updateSlidesProgress(e),
    a && !d && t.emit("reachBeginning toEdge"),
    l && !r && t.emit("reachEnd toEdge"),
    ((d && !a) || (r && !l)) && t.emit("fromEdge"),
    t.emit("progress", s));
}
function mi() {
  const e = this,
    { slides: t, params: i, $wrapperEl: n, activeIndex: s, realIndex: a } = e,
    l = e.virtual && i.virtual.enabled;
  t.removeClass(
    `${i.slideActiveClass} ${i.slideNextClass} ${i.slidePrevClass} ${i.slideDuplicateActiveClass} ${i.slideDuplicateNextClass} ${i.slideDuplicatePrevClass}`,
  );
  let d;
  (l
    ? (d = e.$wrapperEl.find(
        `.${i.slideClass}[data-swiper-slide-index="${s}"]`,
      ))
    : (d = t.eq(s)),
    d.addClass(i.slideActiveClass),
    i.loop &&
      (d.hasClass(i.slideDuplicateClass)
        ? n
            .children(
              `.${i.slideClass}:not(.${i.slideDuplicateClass})[data-swiper-slide-index="${a}"]`,
            )
            .addClass(i.slideDuplicateActiveClass)
        : n
            .children(
              `.${i.slideClass}.${i.slideDuplicateClass}[data-swiper-slide-index="${a}"]`,
            )
            .addClass(i.slideDuplicateActiveClass)));
  let r = d.nextAll(`.${i.slideClass}`).eq(0).addClass(i.slideNextClass);
  i.loop && r.length === 0 && ((r = t.eq(0)), r.addClass(i.slideNextClass));
  let o = d.prevAll(`.${i.slideClass}`).eq(0).addClass(i.slidePrevClass);
  (i.loop && o.length === 0 && ((o = t.eq(-1)), o.addClass(i.slidePrevClass)),
    i.loop &&
      (r.hasClass(i.slideDuplicateClass)
        ? n
            .children(
              `.${i.slideClass}:not(.${i.slideDuplicateClass})[data-swiper-slide-index="${r.attr("data-swiper-slide-index")}"]`,
            )
            .addClass(i.slideDuplicateNextClass)
        : n
            .children(
              `.${i.slideClass}.${i.slideDuplicateClass}[data-swiper-slide-index="${r.attr("data-swiper-slide-index")}"]`,
            )
            .addClass(i.slideDuplicateNextClass),
      o.hasClass(i.slideDuplicateClass)
        ? n
            .children(
              `.${i.slideClass}:not(.${i.slideDuplicateClass})[data-swiper-slide-index="${o.attr("data-swiper-slide-index")}"]`,
            )
            .addClass(i.slideDuplicatePrevClass)
        : n
            .children(
              `.${i.slideClass}.${i.slideDuplicateClass}[data-swiper-slide-index="${o.attr("data-swiper-slide-index")}"]`,
            )
            .addClass(i.slideDuplicatePrevClass)),
    e.emitSlidesClasses());
}
function vi(e) {
  const t = this,
    i = t.rtlTranslate ? t.translate : -t.translate,
    {
      slidesGrid: n,
      snapGrid: s,
      params: a,
      activeIndex: l,
      realIndex: d,
      snapIndex: r,
    } = t;
  let o = e,
    u;
  if (typeof o == "undefined") {
    for (let f = 0; f < n.length; f += 1)
      typeof n[f + 1] != "undefined"
        ? i >= n[f] && i < n[f + 1] - (n[f + 1] - n[f]) / 2
          ? (o = f)
          : i >= n[f] && i < n[f + 1] && (o = f + 1)
        : i >= n[f] && (o = f);
    a.normalizeSlideIndex && (o < 0 || typeof o == "undefined") && (o = 0);
  }
  if (s.indexOf(i) >= 0) u = s.indexOf(i);
  else {
    const f = Math.min(a.slidesPerGroupSkip, o);
    u = f + Math.floor((o - f) / a.slidesPerGroup);
  }
  if ((u >= s.length && (u = s.length - 1), o === l)) {
    u !== r && ((t.snapIndex = u), t.emit("snapIndexChange"));
    return;
  }
  const p = parseInt(t.slides.eq(o).attr("data-swiper-slide-index") || o, 10);
  (Object.assign(t, {
    snapIndex: u,
    realIndex: p,
    previousIndex: l,
    activeIndex: o,
  }),
    t.emit("activeIndexChange"),
    t.emit("snapIndexChange"),
    d !== p && t.emit("realIndexChange"),
    (t.initialized || t.params.runCallbacksOnInit) && t.emit("slideChange"));
}
function Si(e) {
  const t = this,
    i = t.params,
    n = v(e).closest(`.${i.slideClass}`)[0];
  let s = !1,
    a;
  if (n) {
    for (let l = 0; l < t.slides.length; l += 1)
      if (t.slides[l] === n) {
        ((s = !0), (a = l));
        break;
      }
  }
  if (n && s)
    ((t.clickedSlide = n),
      t.virtual && t.params.virtual.enabled
        ? (t.clickedIndex = parseInt(v(n).attr("data-swiper-slide-index"), 10))
        : (t.clickedIndex = a));
  else {
    ((t.clickedSlide = void 0), (t.clickedIndex = void 0));
    return;
  }
  i.slideToClickedSlide &&
    t.clickedIndex !== void 0 &&
    t.clickedIndex !== t.activeIndex &&
    t.slideToClickedSlide();
}
var bi = {
  updateSize: ui,
  updateSlides: fi,
  updateAutoHeight: ci,
  updateSlidesOffset: pi,
  updateSlidesProgress: hi,
  updateProgress: gi,
  updateSlidesClasses: mi,
  updateActiveIndex: vi,
  updateClickedSlide: Si,
};
function yi(e = this.isHorizontal() ? "x" : "y") {
  const t = this,
    { params: i, rtlTranslate: n, translate: s, $wrapperEl: a } = t;
  if (i.virtualTranslate) return n ? -s : s;
  if (i.cssMode) return s;
  let l = ei(a[0], e);
  return (n && (l = -l), l || 0);
}
function wi(e, t) {
  const i = this,
    {
      rtlTranslate: n,
      params: s,
      $wrapperEl: a,
      wrapperEl: l,
      progress: d,
    } = i;
  let r = 0,
    o = 0;
  const u = 0;
  (i.isHorizontal() ? (r = n ? -e : e) : (o = e),
    s.roundLengths && ((r = Math.floor(r)), (o = Math.floor(o))),
    s.cssMode
      ? (l[i.isHorizontal() ? "scrollLeft" : "scrollTop"] = i.isHorizontal()
          ? -r
          : -o)
      : s.virtualTranslate ||
        a.transform(`translate3d(${r}px, ${o}px, ${u}px)`),
    (i.previousTranslate = i.translate),
    (i.translate = i.isHorizontal() ? r : o));
  let p;
  const f = i.maxTranslate() - i.minTranslate();
  (f === 0 ? (p = 0) : (p = (e - i.minTranslate()) / f),
    p !== d && i.updateProgress(e),
    i.emit("setTranslate", i.translate, t));
}
function Ci() {
  return -this.snapGrid[0];
}
function Ti() {
  return -this.snapGrid[this.snapGrid.length - 1];
}
function xi(e = 0, t = this.params.speed, i = !0, n = !0, s) {
  const a = this,
    { params: l, wrapperEl: d } = a;
  if (a.animating && l.preventInteractionOnTransition) return !1;
  const r = a.minTranslate(),
    o = a.maxTranslate();
  let u;
  if (
    (n && e > r ? (u = r) : n && e < o ? (u = o) : (u = e),
    a.updateProgress(u),
    l.cssMode)
  ) {
    const p = a.isHorizontal();
    if (t === 0) d[p ? "scrollLeft" : "scrollTop"] = -u;
    else {
      if (!a.support.smoothScroll)
        return (
          xe({ swiper: a, targetPosition: -u, side: p ? "left" : "top" }),
          !0
        );
      d.scrollTo({ [p ? "left" : "top"]: -u, behavior: "smooth" });
    }
    return !0;
  }
  return (
    t === 0
      ? (a.setTransition(0),
        a.setTranslate(u),
        i && (a.emit("beforeTransitionStart", t, s), a.emit("transitionEnd")))
      : (a.setTransition(t),
        a.setTranslate(u),
        i && (a.emit("beforeTransitionStart", t, s), a.emit("transitionStart")),
        a.animating ||
          ((a.animating = !0),
          a.onTranslateToWrapperTransitionEnd ||
            (a.onTranslateToWrapperTransitionEnd = function (f) {
              !a ||
                a.destroyed ||
                (f.target === this &&
                  (a.$wrapperEl[0].removeEventListener(
                    "transitionend",
                    a.onTranslateToWrapperTransitionEnd,
                  ),
                  a.$wrapperEl[0].removeEventListener(
                    "webkitTransitionEnd",
                    a.onTranslateToWrapperTransitionEnd,
                  ),
                  (a.onTranslateToWrapperTransitionEnd = null),
                  delete a.onTranslateToWrapperTransitionEnd,
                  i && a.emit("transitionEnd")));
            }),
          a.$wrapperEl[0].addEventListener(
            "transitionend",
            a.onTranslateToWrapperTransitionEnd,
          ),
          a.$wrapperEl[0].addEventListener(
            "webkitTransitionEnd",
            a.onTranslateToWrapperTransitionEnd,
          ))),
    !0
  );
}
var Ei = {
  getTranslate: yi,
  setTranslate: wi,
  minTranslate: Ci,
  maxTranslate: Ti,
  translateTo: xi,
};
function _i(e, t) {
  const i = this;
  (i.params.cssMode || i.$wrapperEl.transition(e),
    i.emit("setTransition", e, t));
}
function _e({ swiper: e, runCallbacks: t, direction: i, step: n }) {
  const { activeIndex: s, previousIndex: a } = e;
  let l = i;
  if (
    (l || (s > a ? (l = "next") : s < a ? (l = "prev") : (l = "reset")),
    e.emit(`transition${n}`),
    t && s !== a)
  ) {
    if (l === "reset") {
      e.emit(`slideResetTransition${n}`);
      return;
    }
    (e.emit(`slideChangeTransition${n}`),
      l === "next"
        ? e.emit(`slideNextTransition${n}`)
        : e.emit(`slidePrevTransition${n}`));
  }
}
function Oi(e = !0, t) {
  const i = this,
    { params: n } = i;
  n.cssMode ||
    (n.autoHeight && i.updateAutoHeight(),
    _e({ swiper: i, runCallbacks: e, direction: t, step: "Start" }));
}
function Mi(e = !0, t) {
  const i = this,
    { params: n } = i;
  ((i.animating = !1),
    !n.cssMode &&
      (i.setTransition(0),
      _e({ swiper: i, runCallbacks: e, direction: t, step: "End" })));
}
var $i = { setTransition: _i, transitionStart: Oi, transitionEnd: Mi };
function Pi(e = 0, t = this.params.speed, i = !0, n, s) {
  if (typeof e != "number" && typeof e != "string")
    throw new Error(
      `The 'index' argument cannot have type other than 'number' or 'string'. [${typeof e}] given.`,
    );
  if (typeof e == "string") {
    const b = parseInt(e, 10);
    if (!isFinite(b))
      throw new Error(
        `The passed-in 'index' (string) couldn't be converted to 'number'. [${e}] given.`,
      );
    e = b;
  }
  const a = this;
  let l = e;
  l < 0 && (l = 0);
  const {
    params: d,
    snapGrid: r,
    slidesGrid: o,
    previousIndex: u,
    activeIndex: p,
    rtlTranslate: f,
    wrapperEl: c,
    enabled: h,
  } = a;
  if ((a.animating && d.preventInteractionOnTransition) || (!h && !n && !s))
    return !1;
  const m = Math.min(a.params.slidesPerGroupSkip, l);
  let g = m + Math.floor((l - m) / a.params.slidesPerGroup);
  (g >= r.length && (g = r.length - 1),
    (p || d.initialSlide || 0) === (u || 0) &&
      i &&
      a.emit("beforeSlideChangeStart"));
  const S = -r[g];
  if ((a.updateProgress(S), d.normalizeSlideIndex))
    for (let b = 0; b < o.length; b += 1) {
      const w = -Math.floor(S * 100),
        y = Math.floor(o[b] * 100),
        E = Math.floor(o[b + 1] * 100);
      typeof o[b + 1] != "undefined"
        ? w >= y && w < E - (E - y) / 2
          ? (l = b)
          : w >= y && w < E && (l = b + 1)
        : w >= y && (l = b);
    }
  if (
    a.initialized &&
    l !== p &&
    ((!a.allowSlideNext && S < a.translate && S < a.minTranslate()) ||
      (!a.allowSlidePrev &&
        S > a.translate &&
        S > a.maxTranslate() &&
        (p || 0) !== l))
  )
    return !1;
  let C;
  if (
    (l > p ? (C = "next") : l < p ? (C = "prev") : (C = "reset"),
    (f && -S === a.translate) || (!f && S === a.translate))
  )
    return (
      a.updateActiveIndex(l),
      d.autoHeight && a.updateAutoHeight(),
      a.updateSlidesClasses(),
      d.effect !== "slide" && a.setTranslate(S),
      C !== "reset" && (a.transitionStart(i, C), a.transitionEnd(i, C)),
      !1
    );
  if (d.cssMode) {
    const b = a.isHorizontal(),
      w = f ? S : -S;
    if (t === 0) {
      const y = a.virtual && a.params.virtual.enabled;
      (y &&
        ((a.wrapperEl.style.scrollSnapType = "none"),
        (a._immediateVirtual = !0)),
        (c[b ? "scrollLeft" : "scrollTop"] = w),
        y &&
          requestAnimationFrame(() => {
            ((a.wrapperEl.style.scrollSnapType = ""),
              (a._swiperImmediateVirtual = !1));
          }));
    } else {
      if (!a.support.smoothScroll)
        return (
          xe({ swiper: a, targetPosition: w, side: b ? "left" : "top" }),
          !0
        );
      c.scrollTo({ [b ? "left" : "top"]: w, behavior: "smooth" });
    }
    return !0;
  }
  return (
    a.setTransition(t),
    a.setTranslate(S),
    a.updateActiveIndex(l),
    a.updateSlidesClasses(),
    a.emit("beforeTransitionStart", t, n),
    a.transitionStart(i, C),
    t === 0
      ? a.transitionEnd(i, C)
      : a.animating ||
        ((a.animating = !0),
        a.onSlideToWrapperTransitionEnd ||
          (a.onSlideToWrapperTransitionEnd = function (w) {
            !a ||
              a.destroyed ||
              (w.target === this &&
                (a.$wrapperEl[0].removeEventListener(
                  "transitionend",
                  a.onSlideToWrapperTransitionEnd,
                ),
                a.$wrapperEl[0].removeEventListener(
                  "webkitTransitionEnd",
                  a.onSlideToWrapperTransitionEnd,
                ),
                (a.onSlideToWrapperTransitionEnd = null),
                delete a.onSlideToWrapperTransitionEnd,
                a.transitionEnd(i, C)));
          }),
        a.$wrapperEl[0].addEventListener(
          "transitionend",
          a.onSlideToWrapperTransitionEnd,
        ),
        a.$wrapperEl[0].addEventListener(
          "webkitTransitionEnd",
          a.onSlideToWrapperTransitionEnd,
        )),
    !0
  );
}
function Li(e = 0, t = this.params.speed, i = !0, n) {
  const s = this;
  let a = e;
  return (s.params.loop && (a += s.loopedSlides), s.slideTo(a, t, i, n));
}
function Bi(e = this.params.speed, t = !0, i) {
  const n = this,
    { animating: s, enabled: a, params: l } = n;
  if (!a) return n;
  let d = l.slidesPerGroup;
  l.slidesPerView === "auto" &&
    l.slidesPerGroup === 1 &&
    l.slidesPerGroupAuto &&
    (d = Math.max(n.slidesPerViewDynamic("current", !0), 1));
  const r = n.activeIndex < l.slidesPerGroupSkip ? 1 : d;
  if (l.loop) {
    if (s && l.loopPreventsSlide) return !1;
    (n.loopFix(), (n._clientLeft = n.$wrapperEl[0].clientLeft));
  }
  return l.rewind && n.isEnd
    ? n.slideTo(0, e, t, i)
    : n.slideTo(n.activeIndex + r, e, t, i);
}
function Ii(e = this.params.speed, t = !0, i) {
  const n = this,
    {
      params: s,
      animating: a,
      snapGrid: l,
      slidesGrid: d,
      rtlTranslate: r,
      enabled: o,
    } = n;
  if (!o) return n;
  if (s.loop) {
    if (a && s.loopPreventsSlide) return !1;
    (n.loopFix(), (n._clientLeft = n.$wrapperEl[0].clientLeft));
  }
  const u = r ? n.translate : -n.translate;
  function p(g) {
    return g < 0 ? -Math.floor(Math.abs(g)) : Math.floor(g);
  }
  const f = p(u),
    c = l.map((g) => p(g));
  let h = l[c.indexOf(f) - 1];
  if (typeof h == "undefined" && s.cssMode) {
    let g;
    (l.forEach((S, C) => {
      f >= S && (g = C);
    }),
      typeof g != "undefined" && (h = l[g > 0 ? g - 1 : g]));
  }
  let m = 0;
  return (
    typeof h != "undefined" &&
      ((m = d.indexOf(h)),
      m < 0 && (m = n.activeIndex - 1),
      s.slidesPerView === "auto" &&
        s.slidesPerGroup === 1 &&
        s.slidesPerGroupAuto &&
        ((m = m - n.slidesPerViewDynamic("previous", !0) + 1),
        (m = Math.max(m, 0)))),
    s.rewind && n.isBeginning
      ? n.slideTo(n.slides.length - 1, e, t, i)
      : n.slideTo(m, e, t, i)
  );
}
function zi(e = this.params.speed, t = !0, i) {
  const n = this;
  return n.slideTo(n.activeIndex, e, t, i);
}
function ki(e = this.params.speed, t = !0, i, n = 0.5) {
  const s = this;
  let a = s.activeIndex;
  const l = Math.min(s.params.slidesPerGroupSkip, a),
    d = l + Math.floor((a - l) / s.params.slidesPerGroup),
    r = s.rtlTranslate ? s.translate : -s.translate;
  if (r >= s.snapGrid[d]) {
    const o = s.snapGrid[d],
      u = s.snapGrid[d + 1];
    r - o > (u - o) * n && (a += s.params.slidesPerGroup);
  } else {
    const o = s.snapGrid[d - 1],
      u = s.snapGrid[d];
    r - o <= (u - o) * n && (a -= s.params.slidesPerGroup);
  }
  return (
    (a = Math.max(a, 0)),
    (a = Math.min(a, s.slidesGrid.length - 1)),
    s.slideTo(a, e, t, i)
  );
}
function Ai() {
  const e = this,
    { params: t, $wrapperEl: i } = e,
    n = t.slidesPerView === "auto" ? e.slidesPerViewDynamic() : t.slidesPerView;
  let s = e.clickedIndex,
    a;
  if (t.loop) {
    if (e.animating) return;
    ((a = parseInt(v(e.clickedSlide).attr("data-swiper-slide-index"), 10)),
      t.centeredSlides
        ? s < e.loopedSlides - n / 2 ||
          s > e.slides.length - e.loopedSlides + n / 2
          ? (e.loopFix(),
            (s = i
              .children(
                `.${t.slideClass}[data-swiper-slide-index="${a}"]:not(.${t.slideDuplicateClass})`,
              )
              .eq(0)
              .index()),
            Z(() => {
              e.slideTo(s);
            }))
          : e.slideTo(s)
        : s > e.slides.length - n
          ? (e.loopFix(),
            (s = i
              .children(
                `.${t.slideClass}[data-swiper-slide-index="${a}"]:not(.${t.slideDuplicateClass})`,
              )
              .eq(0)
              .index()),
            Z(() => {
              e.slideTo(s);
            }))
          : e.slideTo(s));
  } else e.slideTo(s);
}
var Di = {
  slideTo: Pi,
  slideToLoop: Li,
  slideNext: Bi,
  slidePrev: Ii,
  slideReset: zi,
  slideToClosest: ki,
  slideToClickedSlide: Ai,
};
function Ni() {
  const e = this,
    t = B(),
    { params: i, $wrapperEl: n } = e,
    s = n.children().length > 0 ? v(n.children()[0].parentNode) : n;
  s.children(`.${i.slideClass}.${i.slideDuplicateClass}`).remove();
  let a = s.children(`.${i.slideClass}`);
  if (i.loopFillGroupWithBlank) {
    const r = i.slidesPerGroup - (a.length % i.slidesPerGroup);
    if (r !== i.slidesPerGroup) {
      for (let o = 0; o < r; o += 1) {
        const u = v(t.createElement("div")).addClass(
          `${i.slideClass} ${i.slideBlankClass}`,
        );
        s.append(u);
      }
      a = s.children(`.${i.slideClass}`);
    }
  }
  (i.slidesPerView === "auto" && !i.loopedSlides && (i.loopedSlides = a.length),
    (e.loopedSlides = Math.ceil(
      parseFloat(i.loopedSlides || i.slidesPerView, 10),
    )),
    (e.loopedSlides += i.loopAdditionalSlides),
    e.loopedSlides > a.length && (e.loopedSlides = a.length));
  const l = [],
    d = [];
  a.each((r, o) => {
    const u = v(r);
    (o < e.loopedSlides && d.push(r),
      o < a.length && o >= a.length - e.loopedSlides && l.push(r),
      u.attr("data-swiper-slide-index", o));
  });
  for (let r = 0; r < d.length; r += 1)
    s.append(v(d[r].cloneNode(!0)).addClass(i.slideDuplicateClass));
  for (let r = l.length - 1; r >= 0; r -= 1)
    s.prepend(v(l[r].cloneNode(!0)).addClass(i.slideDuplicateClass));
}
function Gi() {
  const e = this;
  e.emit("beforeLoopFix");
  const {
    activeIndex: t,
    slides: i,
    loopedSlides: n,
    allowSlidePrev: s,
    allowSlideNext: a,
    snapGrid: l,
    rtlTranslate: d,
  } = e;
  let r;
  ((e.allowSlidePrev = !0), (e.allowSlideNext = !0));
  const u = -l[t] - e.getTranslate();
  (t < n
    ? ((r = i.length - n * 3 + t),
      (r += n),
      e.slideTo(r, 0, !1, !0) &&
        u !== 0 &&
        e.setTranslate((d ? -e.translate : e.translate) - u))
    : t >= i.length - n &&
      ((r = -i.length + t + n),
      (r += n),
      e.slideTo(r, 0, !1, !0) &&
        u !== 0 &&
        e.setTranslate((d ? -e.translate : e.translate) - u)),
    (e.allowSlidePrev = s),
    (e.allowSlideNext = a),
    e.emit("loopFix"));
}
function ji() {
  const e = this,
    { $wrapperEl: t, params: i, slides: n } = e;
  (t
    .children(
      `.${i.slideClass}.${i.slideDuplicateClass},.${i.slideClass}.${i.slideBlankClass}`,
    )
    .remove(),
    n.removeAttr("data-swiper-slide-index"));
}
var Ri = { loopCreate: Ni, loopFix: Gi, loopDestroy: ji };
function Vi(e) {
  const t = this;
  if (
    t.support.touch ||
    !t.params.simulateTouch ||
    (t.params.watchOverflow && t.isLocked) ||
    t.params.cssMode
  )
    return;
  const i = t.params.touchEventsTarget === "container" ? t.el : t.wrapperEl;
  ((i.style.cursor = "move"),
    (i.style.cursor = e ? "-webkit-grabbing" : "-webkit-grab"),
    (i.style.cursor = e ? "-moz-grabbin" : "-moz-grab"),
    (i.style.cursor = e ? "grabbing" : "grab"));
}
function Fi() {
  const e = this;
  e.support.touch ||
    (e.params.watchOverflow && e.isLocked) ||
    e.params.cssMode ||
    (e[
      e.params.touchEventsTarget === "container" ? "el" : "wrapperEl"
    ].style.cursor = "");
}
var Hi = { setGrabCursor: Vi, unsetGrabCursor: Fi };
function Wi(e, t = this) {
  function i(n) {
    return !n || n === B() || n === $()
      ? null
      : (n.assignedSlot && (n = n.assignedSlot),
        n.closest(e) || i(n.getRootNode().host));
  }
  return i(t);
}
function qi(e) {
  const t = this,
    i = B(),
    n = $(),
    s = t.touchEventsData,
    { params: a, touches: l, enabled: d } = t;
  if (!d || (t.animating && a.preventInteractionOnTransition)) return;
  !t.animating && a.cssMode && a.loop && t.loopFix();
  let r = e;
  r.originalEvent && (r = r.originalEvent);
  let o = v(r.target);
  if (
    (a.touchEventsTarget === "wrapper" && !o.closest(t.wrapperEl).length) ||
    ((s.isTouchEvent = r.type === "touchstart"),
    !s.isTouchEvent && "which" in r && r.which === 3) ||
    (!s.isTouchEvent && "button" in r && r.button > 0) ||
    (s.isTouched && s.isMoved)
  )
    return;
  !!a.noSwipingClass &&
    a.noSwipingClass !== "" &&
    r.target &&
    r.target.shadowRoot &&
    e.path &&
    e.path[0] &&
    (o = v(e.path[0]));
  const p = a.noSwipingSelector ? a.noSwipingSelector : `.${a.noSwipingClass}`,
    f = !!(r.target && r.target.shadowRoot);
  if (a.noSwiping && (f ? Wi(p, r.target) : o.closest(p)[0])) {
    t.allowClick = !0;
    return;
  }
  if (a.swipeHandler && !o.closest(a.swipeHandler)[0]) return;
  ((l.currentX = r.type === "touchstart" ? r.targetTouches[0].pageX : r.pageX),
    (l.currentY =
      r.type === "touchstart" ? r.targetTouches[0].pageY : r.pageY));
  const c = l.currentX,
    h = l.currentY,
    m = a.edgeSwipeDetection || a.iOSEdgeSwipeDetection,
    g = a.edgeSwipeThreshold || a.iOSEdgeSwipeThreshold;
  if (m && (c <= g || c >= n.innerWidth - g))
    if (m === "prevent") e.preventDefault();
    else return;
  if (
    (Object.assign(s, {
      isTouched: !0,
      isMoved: !1,
      allowTouchCallbacks: !0,
      isScrolling: void 0,
      startMoving: void 0,
    }),
    (l.startX = c),
    (l.startY = h),
    (s.touchStartTime = V()),
    (t.allowClick = !0),
    t.updateSize(),
    (t.swipeDirection = void 0),
    a.threshold > 0 && (s.allowThresholdMove = !1),
    r.type !== "touchstart")
  ) {
    let S = !0;
    (o.is(s.focusableElements) && (S = !1),
      i.activeElement &&
        v(i.activeElement).is(s.focusableElements) &&
        i.activeElement !== o[0] &&
        i.activeElement.blur());
    const C = S && t.allowTouchMove && a.touchStartPreventDefault;
    (a.touchStartForcePreventDefault || C) &&
      !o[0].isContentEditable &&
      r.preventDefault();
  }
  t.emit("touchStart", r);
}
function Yi(e) {
  const t = B(),
    i = this,
    n = i.touchEventsData,
    { params: s, touches: a, rtlTranslate: l, enabled: d } = i;
  if (!d) return;
  let r = e;
  if ((r.originalEvent && (r = r.originalEvent), !n.isTouched)) {
    n.startMoving && n.isScrolling && i.emit("touchMoveOpposite", r);
    return;
  }
  if (n.isTouchEvent && r.type !== "touchmove") return;
  const o =
      r.type === "touchmove" &&
      r.targetTouches &&
      (r.targetTouches[0] || r.changedTouches[0]),
    u = r.type === "touchmove" ? o.pageX : r.pageX,
    p = r.type === "touchmove" ? o.pageY : r.pageY;
  if (r.preventedByNestedSwiper) {
    ((a.startX = u), (a.startY = p));
    return;
  }
  if (!i.allowTouchMove) {
    ((i.allowClick = !1),
      n.isTouched &&
        (Object.assign(a, { startX: u, startY: p, currentX: u, currentY: p }),
        (n.touchStartTime = V())));
    return;
  }
  if (n.isTouchEvent && s.touchReleaseOnEdges && !s.loop) {
    if (i.isVertical()) {
      if (
        (p < a.startY && i.translate <= i.maxTranslate()) ||
        (p > a.startY && i.translate >= i.minTranslate())
      ) {
        ((n.isTouched = !1), (n.isMoved = !1));
        return;
      }
    } else if (
      (u < a.startX && i.translate <= i.maxTranslate()) ||
      (u > a.startX && i.translate >= i.minTranslate())
    )
      return;
  }
  if (
    n.isTouchEvent &&
    t.activeElement &&
    r.target === t.activeElement &&
    v(r.target).is(n.focusableElements)
  ) {
    ((n.isMoved = !0), (i.allowClick = !1));
    return;
  }
  if (
    (n.allowTouchCallbacks && i.emit("touchMove", r),
    r.targetTouches && r.targetTouches.length > 1)
  )
    return;
  ((a.currentX = u), (a.currentY = p));
  const f = a.currentX - a.startX,
    c = a.currentY - a.startY;
  if (i.params.threshold && Math.sqrt(f ** 2 + c ** 2) < i.params.threshold)
    return;
  if (typeof n.isScrolling == "undefined") {
    let S;
    (i.isHorizontal() && a.currentY === a.startY) ||
    (i.isVertical() && a.currentX === a.startX)
      ? (n.isScrolling = !1)
      : f * f + c * c >= 25 &&
        ((S = (Math.atan2(Math.abs(c), Math.abs(f)) * 180) / Math.PI),
        (n.isScrolling = i.isHorizontal()
          ? S > s.touchAngle
          : 90 - S > s.touchAngle));
  }
  if (
    (n.isScrolling && i.emit("touchMoveOpposite", r),
    typeof n.startMoving == "undefined" &&
      (a.currentX !== a.startX || a.currentY !== a.startY) &&
      (n.startMoving = !0),
    n.isScrolling)
  ) {
    n.isTouched = !1;
    return;
  }
  if (!n.startMoving) return;
  ((i.allowClick = !1),
    !s.cssMode && r.cancelable && r.preventDefault(),
    s.touchMoveStopPropagation && !s.nested && r.stopPropagation(),
    n.isMoved ||
      (s.loop && !s.cssMode && i.loopFix(),
      (n.startTranslate = i.getTranslate()),
      i.setTransition(0),
      i.animating && i.$wrapperEl.trigger("webkitTransitionEnd transitionend"),
      (n.allowMomentumBounce = !1),
      s.grabCursor &&
        (i.allowSlideNext === !0 || i.allowSlidePrev === !0) &&
        i.setGrabCursor(!0),
      i.emit("sliderFirstMove", r)),
    i.emit("sliderMove", r),
    (n.isMoved = !0));
  let h = i.isHorizontal() ? f : c;
  ((a.diff = h),
    (h *= s.touchRatio),
    l && (h = -h),
    (i.swipeDirection = h > 0 ? "prev" : "next"),
    (n.currentTranslate = h + n.startTranslate));
  let m = !0,
    g = s.resistanceRatio;
  if (
    (s.touchReleaseOnEdges && (g = 0),
    h > 0 && n.currentTranslate > i.minTranslate()
      ? ((m = !1),
        s.resistance &&
          (n.currentTranslate =
            i.minTranslate() -
            1 +
            (-i.minTranslate() + n.startTranslate + h) ** g))
      : h < 0 &&
        n.currentTranslate < i.maxTranslate() &&
        ((m = !1),
        s.resistance &&
          (n.currentTranslate =
            i.maxTranslate() +
            1 -
            (i.maxTranslate() - n.startTranslate - h) ** g)),
    m && (r.preventedByNestedSwiper = !0),
    !i.allowSlideNext &&
      i.swipeDirection === "next" &&
      n.currentTranslate < n.startTranslate &&
      (n.currentTranslate = n.startTranslate),
    !i.allowSlidePrev &&
      i.swipeDirection === "prev" &&
      n.currentTranslate > n.startTranslate &&
      (n.currentTranslate = n.startTranslate),
    !i.allowSlidePrev &&
      !i.allowSlideNext &&
      (n.currentTranslate = n.startTranslate),
    s.threshold > 0)
  )
    if (Math.abs(h) > s.threshold || n.allowThresholdMove) {
      if (!n.allowThresholdMove) {
        ((n.allowThresholdMove = !0),
          (a.startX = a.currentX),
          (a.startY = a.currentY),
          (n.currentTranslate = n.startTranslate),
          (a.diff = i.isHorizontal()
            ? a.currentX - a.startX
            : a.currentY - a.startY));
        return;
      }
    } else {
      n.currentTranslate = n.startTranslate;
      return;
    }
  !s.followFinger ||
    s.cssMode ||
    (((s.freeMode && s.freeMode.enabled && i.freeMode) ||
      s.watchSlidesProgress) &&
      (i.updateActiveIndex(), i.updateSlidesClasses()),
    i.params.freeMode &&
      s.freeMode.enabled &&
      i.freeMode &&
      i.freeMode.onTouchMove(),
    i.updateProgress(n.currentTranslate),
    i.setTranslate(n.currentTranslate));
}
function Xi(e) {
  const t = this,
    i = t.touchEventsData,
    { params: n, touches: s, rtlTranslate: a, slidesGrid: l, enabled: d } = t;
  if (!d) return;
  let r = e;
  if (
    (r.originalEvent && (r = r.originalEvent),
    i.allowTouchCallbacks && t.emit("touchEnd", r),
    (i.allowTouchCallbacks = !1),
    !i.isTouched)
  ) {
    (i.isMoved && n.grabCursor && t.setGrabCursor(!1),
      (i.isMoved = !1),
      (i.startMoving = !1));
    return;
  }
  n.grabCursor &&
    i.isMoved &&
    i.isTouched &&
    (t.allowSlideNext === !0 || t.allowSlidePrev === !0) &&
    t.setGrabCursor(!1);
  const o = V(),
    u = o - i.touchStartTime;
  if (t.allowClick) {
    const g = r.path || (r.composedPath && r.composedPath());
    (t.updateClickedSlide((g && g[0]) || r.target),
      t.emit("tap click", r),
      u < 300 &&
        o - i.lastClickTime < 300 &&
        t.emit("doubleTap doubleClick", r));
  }
  if (
    ((i.lastClickTime = V()),
    Z(() => {
      t.destroyed || (t.allowClick = !0);
    }),
    !i.isTouched ||
      !i.isMoved ||
      !t.swipeDirection ||
      s.diff === 0 ||
      i.currentTranslate === i.startTranslate)
  ) {
    ((i.isTouched = !1), (i.isMoved = !1), (i.startMoving = !1));
    return;
  }
  ((i.isTouched = !1), (i.isMoved = !1), (i.startMoving = !1));
  let p;
  if (
    (n.followFinger
      ? (p = a ? t.translate : -t.translate)
      : (p = -i.currentTranslate),
    n.cssMode)
  )
    return;
  if (t.params.freeMode && n.freeMode.enabled) {
    t.freeMode.onTouchEnd({ currentPos: p });
    return;
  }
  let f = 0,
    c = t.slidesSizesGrid[0];
  for (
    let g = 0;
    g < l.length;
    g += g < n.slidesPerGroupSkip ? 1 : n.slidesPerGroup
  ) {
    const S = g < n.slidesPerGroupSkip - 1 ? 1 : n.slidesPerGroup;
    typeof l[g + S] != "undefined"
      ? p >= l[g] && p < l[g + S] && ((f = g), (c = l[g + S] - l[g]))
      : p >= l[g] && ((f = g), (c = l[l.length - 1] - l[l.length - 2]));
  }
  const h = (p - l[f]) / c,
    m = f < n.slidesPerGroupSkip - 1 ? 1 : n.slidesPerGroup;
  if (u > n.longSwipesMs) {
    if (!n.longSwipes) {
      t.slideTo(t.activeIndex);
      return;
    }
    (t.swipeDirection === "next" &&
      (h >= n.longSwipesRatio ? t.slideTo(f + m) : t.slideTo(f)),
      t.swipeDirection === "prev" &&
        (h > 1 - n.longSwipesRatio ? t.slideTo(f + m) : t.slideTo(f)));
  } else {
    if (!n.shortSwipes) {
      t.slideTo(t.activeIndex);
      return;
    }
    t.navigation &&
    (r.target === t.navigation.nextEl || r.target === t.navigation.prevEl)
      ? r.target === t.navigation.nextEl
        ? t.slideTo(f + m)
        : t.slideTo(f)
      : (t.swipeDirection === "next" && t.slideTo(f + m),
        t.swipeDirection === "prev" && t.slideTo(f));
  }
}
function ce() {
  const e = this,
    { params: t, el: i } = e;
  if (i && i.offsetWidth === 0) return;
  t.breakpoints && e.setBreakpoint();
  const { allowSlideNext: n, allowSlidePrev: s, snapGrid: a } = e;
  ((e.allowSlideNext = !0),
    (e.allowSlidePrev = !0),
    e.updateSize(),
    e.updateSlides(),
    e.updateSlidesClasses(),
    (t.slidesPerView === "auto" || t.slidesPerView > 1) &&
    e.isEnd &&
    !e.isBeginning &&
    !e.params.centeredSlides
      ? e.slideTo(e.slides.length - 1, 0, !1, !0)
      : e.slideTo(e.activeIndex, 0, !1, !0),
    e.autoplay && e.autoplay.running && e.autoplay.paused && e.autoplay.run(),
    (e.allowSlidePrev = s),
    (e.allowSlideNext = n),
    e.params.watchOverflow && a !== e.snapGrid && e.checkOverflow());
}
function Ui(e) {
  const t = this;
  !t.enabled ||
    t.allowClick ||
    (t.params.preventClicks && e.preventDefault(),
    t.params.preventClicksPropagation &&
      t.animating &&
      (e.stopPropagation(), e.stopImmediatePropagation()));
}
function Ki() {
  const e = this,
    { wrapperEl: t, rtlTranslate: i, enabled: n } = e;
  if (!n) return;
  ((e.previousTranslate = e.translate),
    e.isHorizontal()
      ? (e.translate = -t.scrollLeft)
      : (e.translate = -t.scrollTop),
    e.translate === -0 && (e.translate = 0),
    e.updateActiveIndex(),
    e.updateSlidesClasses());
  let s;
  const a = e.maxTranslate() - e.minTranslate();
  (a === 0 ? (s = 0) : (s = (e.translate - e.minTranslate()) / a),
    s !== e.progress && e.updateProgress(i ? -e.translate : e.translate),
    e.emit("setTranslate", e.translate, !1));
}
let pe = !1;
function Ji() {}
const Oe = (e, t) => {
  const i = B(),
    {
      params: n,
      touchEvents: s,
      el: a,
      wrapperEl: l,
      device: d,
      support: r,
    } = e,
    o = !!n.nested,
    u = t === "on" ? "addEventListener" : "removeEventListener",
    p = t;
  if (!r.touch)
    (a[u](s.start, e.onTouchStart, !1),
      i[u](s.move, e.onTouchMove, o),
      i[u](s.end, e.onTouchEnd, !1));
  else {
    const f =
      s.start === "touchstart" && r.passiveListener && n.passiveListeners
        ? { passive: !0, capture: !1 }
        : !1;
    (a[u](s.start, e.onTouchStart, f),
      a[u](
        s.move,
        e.onTouchMove,
        r.passiveListener ? { passive: !1, capture: o } : o,
      ),
      a[u](s.end, e.onTouchEnd, f),
      s.cancel && a[u](s.cancel, e.onTouchEnd, f));
  }
  ((n.preventClicks || n.preventClicksPropagation) &&
    a[u]("click", e.onClick, !0),
    n.cssMode && l[u]("scroll", e.onScroll),
    n.updateOnWindowResize
      ? e[p](
          d.ios || d.android
            ? "resize orientationchange observerUpdate"
            : "resize observerUpdate",
          ce,
          !0,
        )
      : e[p]("observerUpdate", ce, !0));
};
function Qi() {
  const e = this,
    t = B(),
    { params: i, support: n } = e;
  ((e.onTouchStart = qi.bind(e)),
    (e.onTouchMove = Yi.bind(e)),
    (e.onTouchEnd = Xi.bind(e)),
    i.cssMode && (e.onScroll = Ki.bind(e)),
    (e.onClick = Ui.bind(e)),
    n.touch && !pe && (t.addEventListener("touchstart", Ji), (pe = !0)),
    Oe(e, "on"));
}
function Zi() {
  Oe(this, "off");
}
var en = { attachEvents: Qi, detachEvents: Zi };
const he = (e, t) => e.grid && t.grid && t.grid.rows > 1;
function tn() {
  const e = this,
    {
      activeIndex: t,
      initialized: i,
      loopedSlides: n = 0,
      params: s,
      $el: a,
    } = e,
    l = s.breakpoints;
  if (!l || (l && Object.keys(l).length === 0)) return;
  const d = e.getBreakpoint(l, e.params.breakpointsBase, e.el);
  if (!d || e.currentBreakpoint === d) return;
  const o = (d in l ? l[d] : void 0) || e.originalParams,
    u = he(e, s),
    p = he(e, o),
    f = s.enabled;
  u && !p
    ? (a.removeClass(
        `${s.containerModifierClass}grid ${s.containerModifierClass}grid-column`,
      ),
      e.emitContainerClasses())
    : !u &&
      p &&
      (a.addClass(`${s.containerModifierClass}grid`),
      ((o.grid.fill && o.grid.fill === "column") ||
        (!o.grid.fill && s.grid.fill === "column")) &&
        a.addClass(`${s.containerModifierClass}grid-column`),
      e.emitContainerClasses());
  const c = o.direction && o.direction !== s.direction,
    h = s.loop && (o.slidesPerView !== s.slidesPerView || c);
  (c && i && e.changeDirection(), I(e.params, o));
  const m = e.params.enabled;
  (Object.assign(e, {
    allowTouchMove: e.params.allowTouchMove,
    allowSlideNext: e.params.allowSlideNext,
    allowSlidePrev: e.params.allowSlidePrev,
  }),
    f && !m ? e.disable() : !f && m && e.enable(),
    (e.currentBreakpoint = d),
    e.emit("_beforeBreakpoint", o),
    h &&
      i &&
      (e.loopDestroy(),
      e.loopCreate(),
      e.updateSlides(),
      e.slideTo(t - n + e.loopedSlides, 0, !1)),
    e.emit("breakpoint", o));
}
function nn(e, t = "window", i) {
  if (!e || (t === "container" && !i)) return;
  let n = !1;
  const s = $(),
    a = t === "window" ? s.innerHeight : i.clientHeight,
    l = Object.keys(e).map((d) => {
      if (typeof d == "string" && d.indexOf("@") === 0) {
        const r = parseFloat(d.substr(1));
        return { value: a * r, point: d };
      }
      return { value: d, point: d };
    });
  l.sort((d, r) => parseInt(d.value, 10) - parseInt(r.value, 10));
  for (let d = 0; d < l.length; d += 1) {
    const { point: r, value: o } = l[d];
    t === "window"
      ? s.matchMedia(`(min-width: ${o}px)`).matches && (n = r)
      : o <= i.clientWidth && (n = r);
  }
  return n || "max";
}
var sn = { setBreakpoint: tn, getBreakpoint: nn };
function an(e, t) {
  const i = [];
  return (
    e.forEach((n) => {
      typeof n == "object"
        ? Object.keys(n).forEach((s) => {
            n[s] && i.push(t + s);
          })
        : typeof n == "string" && i.push(t + n);
    }),
    i
  );
}
function rn() {
  const e = this,
    { classNames: t, params: i, rtl: n, $el: s, device: a, support: l } = e,
    d = an(
      [
        "initialized",
        i.direction,
        { "pointer-events": !l.touch },
        { "free-mode": e.params.freeMode && i.freeMode.enabled },
        { autoheight: i.autoHeight },
        { rtl: n },
        { grid: i.grid && i.grid.rows > 1 },
        {
          "grid-column": i.grid && i.grid.rows > 1 && i.grid.fill === "column",
        },
        { android: a.android },
        { ios: a.ios },
        { "css-mode": i.cssMode },
        { centered: i.cssMode && i.centeredSlides },
      ],
      i.containerModifierClass,
    );
  (t.push(...d), s.addClass([...t].join(" ")), e.emitContainerClasses());
}
function ln() {
  const e = this,
    { $el: t, classNames: i } = e;
  (t.removeClass(i.join(" ")), e.emitContainerClasses());
}
var on = { addClasses: rn, removeClasses: ln };
function dn(e, t, i, n, s, a) {
  const l = $();
  let d;
  function r() {
    a && a();
  }
  !v(e).parent("picture")[0] && (!e.complete || !s) && t
    ? ((d = new l.Image()),
      (d.onload = r),
      (d.onerror = r),
      n && (d.sizes = n),
      i && (d.srcset = i),
      t && (d.src = t))
    : r();
}
function un() {
  const e = this;
  e.imagesToLoad = e.$el.find("img");
  function t() {
    typeof e == "undefined" ||
      e === null ||
      !e ||
      e.destroyed ||
      (e.imagesLoaded !== void 0 && (e.imagesLoaded += 1),
      e.imagesLoaded === e.imagesToLoad.length &&
        (e.params.updateOnImagesReady && e.update(), e.emit("imagesReady")));
  }
  for (let i = 0; i < e.imagesToLoad.length; i += 1) {
    const n = e.imagesToLoad[i];
    e.loadImage(
      n,
      n.currentSrc || n.getAttribute("src"),
      n.srcset || n.getAttribute("srcset"),
      n.sizes || n.getAttribute("sizes"),
      !0,
      t,
    );
  }
}
var fn = { loadImage: dn, preloadImages: un };
function cn() {
  const e = this,
    { isLocked: t, params: i } = e,
    { slidesOffsetBefore: n } = i;
  if (n) {
    const s = e.slides.length - 1,
      a = e.slidesGrid[s] + e.slidesSizesGrid[s] + n * 2;
    e.isLocked = e.size > a;
  } else e.isLocked = e.snapGrid.length === 1;
  (i.allowSlideNext === !0 && (e.allowSlideNext = !e.isLocked),
    i.allowSlidePrev === !0 && (e.allowSlidePrev = !e.isLocked),
    t && t !== e.isLocked && (e.isEnd = !1),
    t !== e.isLocked && e.emit(e.isLocked ? "lock" : "unlock"));
}
var pn = { checkOverflow: cn },
  ge = {
    init: !0,
    direction: "horizontal",
    touchEventsTarget: "wrapper",
    initialSlide: 0,
    speed: 300,
    cssMode: !1,
    updateOnWindowResize: !0,
    resizeObserver: !0,
    nested: !1,
    createElements: !1,
    enabled: !0,
    focusableElements: "input, select, option, textarea, button, video, label",
    width: null,
    height: null,
    preventInteractionOnTransition: !1,
    userAgent: null,
    url: null,
    edgeSwipeDetection: !1,
    edgeSwipeThreshold: 20,
    autoHeight: !1,
    setWrapperSize: !1,
    virtualTranslate: !1,
    effect: "slide",
    breakpoints: void 0,
    breakpointsBase: "window",
    spaceBetween: 0,
    slidesPerView: 1,
    slidesPerGroup: 1,
    slidesPerGroupSkip: 0,
    slidesPerGroupAuto: !1,
    centeredSlides: !1,
    centeredSlidesBounds: !1,
    slidesOffsetBefore: 0,
    slidesOffsetAfter: 0,
    normalizeSlideIndex: !0,
    centerInsufficientSlides: !1,
    watchOverflow: !0,
    roundLengths: !1,
    touchRatio: 1,
    touchAngle: 45,
    simulateTouch: !0,
    shortSwipes: !0,
    longSwipes: !0,
    longSwipesRatio: 0.5,
    longSwipesMs: 300,
    followFinger: !0,
    allowTouchMove: !0,
    threshold: 0,
    touchMoveStopPropagation: !1,
    touchStartPreventDefault: !0,
    touchStartForcePreventDefault: !1,
    touchReleaseOnEdges: !1,
    uniqueNavElements: !0,
    resistance: !0,
    resistanceRatio: 0.85,
    watchSlidesProgress: !1,
    grabCursor: !1,
    preventClicks: !0,
    preventClicksPropagation: !0,
    slideToClickedSlide: !1,
    preloadImages: !0,
    updateOnImagesReady: !0,
    loop: !1,
    loopAdditionalSlides: 0,
    loopedSlides: null,
    loopFillGroupWithBlank: !1,
    loopPreventsSlide: !0,
    rewind: !1,
    allowSlidePrev: !0,
    allowSlideNext: !0,
    swipeHandler: null,
    noSwiping: !0,
    noSwipingClass: "swiper-no-swiping",
    noSwipingSelector: null,
    passiveListeners: !0,
    containerModifierClass: "swiper-",
    slideClass: "swiper-slide",
    slideBlankClass: "swiper-slide-invisible-blank",
    slideActiveClass: "swiper-slide-active",
    slideDuplicateActiveClass: "swiper-slide-duplicate-active",
    slideVisibleClass: "swiper-slide-visible",
    slideDuplicateClass: "swiper-slide-duplicate",
    slideNextClass: "swiper-slide-next",
    slideDuplicateNextClass: "swiper-slide-duplicate-next",
    slidePrevClass: "swiper-slide-prev",
    slideDuplicatePrevClass: "swiper-slide-duplicate-prev",
    wrapperClass: "swiper-wrapper",
    runCallbacksOnInit: !0,
    _emitClasses: !1,
  };
function hn(e, t) {
  return function (n = {}) {
    const s = Object.keys(n)[0],
      a = n[s];
    if (typeof a != "object" || a === null) {
      I(t, n);
      return;
    }
    if (
      (["navigation", "pagination", "scrollbar"].indexOf(s) >= 0 &&
        e[s] === !0 &&
        (e[s] = { auto: !0 }),
      !(s in e && "enabled" in a))
    ) {
      I(t, n);
      return;
    }
    (e[s] === !0 && (e[s] = { enabled: !0 }),
      typeof e[s] == "object" && !("enabled" in e[s]) && (e[s].enabled = !0),
      e[s] || (e[s] = { enabled: !1 }),
      I(t, n));
  };
}
const K = {
    eventsEmitter: di,
    update: bi,
    translate: Ei,
    transition: $i,
    slide: Di,
    loop: Ri,
    grabCursor: Hi,
    events: en,
    breakpoints: sn,
    checkOverflow: pn,
    classes: on,
    images: fn,
  },
  J = {};
class L {
  constructor(...t) {
    let i, n;
    if (
      (t.length === 1 &&
      t[0].constructor &&
      Object.prototype.toString.call(t[0]).slice(8, -1) === "Object"
        ? (n = t[0])
        : ([i, n] = t),
      n || (n = {}),
      (n = I({}, n)),
      i && !n.el && (n.el = i),
      n.el && v(n.el).length > 1)
    ) {
      const d = [];
      return (
        v(n.el).each((r) => {
          const o = I({}, n, { el: r });
          d.push(new L(o));
        }),
        d
      );
    }
    const s = this;
    ((s.__swiper__ = !0),
      (s.support = Ee()),
      (s.device = si({ userAgent: n.userAgent })),
      (s.browser = ri()),
      (s.eventsListeners = {}),
      (s.eventsAnyListeners = []),
      (s.modules = [...s.__modules__]),
      n.modules && Array.isArray(n.modules) && s.modules.push(...n.modules));
    const a = {};
    s.modules.forEach((d) => {
      d({
        swiper: s,
        extendParams: hn(n, a),
        on: s.on.bind(s),
        once: s.once.bind(s),
        off: s.off.bind(s),
        emit: s.emit.bind(s),
      });
    });
    const l = I({}, ge, a);
    return (
      (s.params = I({}, l, J, n)),
      (s.originalParams = I({}, s.params)),
      (s.passedParams = I({}, n)),
      s.params &&
        s.params.on &&
        Object.keys(s.params.on).forEach((d) => {
          s.on(d, s.params.on[d]);
        }),
      s.params && s.params.onAny && s.onAny(s.params.onAny),
      (s.$ = v),
      Object.assign(s, {
        enabled: s.params.enabled,
        el: i,
        classNames: [],
        slides: v(),
        slidesGrid: [],
        snapGrid: [],
        slidesSizesGrid: [],
        isHorizontal() {
          return s.params.direction === "horizontal";
        },
        isVertical() {
          return s.params.direction === "vertical";
        },
        activeIndex: 0,
        realIndex: 0,
        isBeginning: !0,
        isEnd: !1,
        translate: 0,
        previousTranslate: 0,
        progress: 0,
        velocity: 0,
        animating: !1,
        allowSlideNext: s.params.allowSlideNext,
        allowSlidePrev: s.params.allowSlidePrev,
        touchEvents: (function () {
          const r = ["touchstart", "touchmove", "touchend", "touchcancel"],
            o = ["pointerdown", "pointermove", "pointerup"];
          return (
            (s.touchEventsTouch = {
              start: r[0],
              move: r[1],
              end: r[2],
              cancel: r[3],
            }),
            (s.touchEventsDesktop = { start: o[0], move: o[1], end: o[2] }),
            s.support.touch || !s.params.simulateTouch
              ? s.touchEventsTouch
              : s.touchEventsDesktop
          );
        })(),
        touchEventsData: {
          isTouched: void 0,
          isMoved: void 0,
          allowTouchCallbacks: void 0,
          touchStartTime: void 0,
          isScrolling: void 0,
          currentTranslate: void 0,
          startTranslate: void 0,
          allowThresholdMove: void 0,
          focusableElements: s.params.focusableElements,
          lastClickTime: V(),
          clickTimeout: void 0,
          velocities: [],
          allowMomentumBounce: void 0,
          isTouchEvent: void 0,
          startMoving: void 0,
        },
        allowClick: !0,
        allowTouchMove: s.params.allowTouchMove,
        touches: { startX: 0, startY: 0, currentX: 0, currentY: 0, diff: 0 },
        imagesToLoad: [],
        imagesLoaded: 0,
      }),
      s.emit("_swiper"),
      s.params.init && s.init(),
      s
    );
  }
  enable() {
    const t = this;
    t.enabled ||
      ((t.enabled = !0),
      t.params.grabCursor && t.setGrabCursor(),
      t.emit("enable"));
  }
  disable() {
    const t = this;
    !t.enabled ||
      ((t.enabled = !1),
      t.params.grabCursor && t.unsetGrabCursor(),
      t.emit("disable"));
  }
  setProgress(t, i) {
    const n = this;
    t = Math.min(Math.max(t, 0), 1);
    const s = n.minTranslate(),
      l = (n.maxTranslate() - s) * t + s;
    (n.translateTo(l, typeof i == "undefined" ? 0 : i),
      n.updateActiveIndex(),
      n.updateSlidesClasses());
  }
  emitContainerClasses() {
    const t = this;
    if (!t.params._emitClasses || !t.el) return;
    const i = t.el.className
      .split(" ")
      .filter(
        (n) =>
          n.indexOf("swiper") === 0 ||
          n.indexOf(t.params.containerModifierClass) === 0,
      );
    t.emit("_containerClasses", i.join(" "));
  }
  getSlideClasses(t) {
    const i = this;
    return t.className
      .split(" ")
      .filter(
        (n) =>
          n.indexOf("swiper-slide") === 0 ||
          n.indexOf(i.params.slideClass) === 0,
      )
      .join(" ");
  }
  emitSlidesClasses() {
    const t = this;
    if (!t.params._emitClasses || !t.el) return;
    const i = [];
    (t.slides.each((n) => {
      const s = t.getSlideClasses(n);
      (i.push({ slideEl: n, classNames: s }), t.emit("_slideClass", n, s));
    }),
      t.emit("_slideClasses", i));
  }
  slidesPerViewDynamic(t = "current", i = !1) {
    const n = this,
      {
        params: s,
        slides: a,
        slidesGrid: l,
        slidesSizesGrid: d,
        size: r,
        activeIndex: o,
      } = n;
    let u = 1;
    if (s.centeredSlides) {
      let p = a[o].swiperSlideSize,
        f;
      for (let c = o + 1; c < a.length; c += 1)
        a[c] &&
          !f &&
          ((p += a[c].swiperSlideSize), (u += 1), p > r && (f = !0));
      for (let c = o - 1; c >= 0; c -= 1)
        a[c] &&
          !f &&
          ((p += a[c].swiperSlideSize), (u += 1), p > r && (f = !0));
    } else if (t === "current")
      for (let p = o + 1; p < a.length; p += 1)
        (i ? l[p] + d[p] - l[o] < r : l[p] - l[o] < r) && (u += 1);
    else for (let p = o - 1; p >= 0; p -= 1) l[o] - l[p] < r && (u += 1);
    return u;
  }
  update() {
    const t = this;
    if (!t || t.destroyed) return;
    const { snapGrid: i, params: n } = t;
    (n.breakpoints && t.setBreakpoint(),
      t.updateSize(),
      t.updateSlides(),
      t.updateProgress(),
      t.updateSlidesClasses());
    function s() {
      const l = t.rtlTranslate ? t.translate * -1 : t.translate,
        d = Math.min(Math.max(l, t.maxTranslate()), t.minTranslate());
      (t.setTranslate(d), t.updateActiveIndex(), t.updateSlidesClasses());
    }
    let a;
    (t.params.freeMode && t.params.freeMode.enabled
      ? (s(), t.params.autoHeight && t.updateAutoHeight())
      : ((t.params.slidesPerView === "auto" || t.params.slidesPerView > 1) &&
        t.isEnd &&
        !t.params.centeredSlides
          ? (a = t.slideTo(t.slides.length - 1, 0, !1, !0))
          : (a = t.slideTo(t.activeIndex, 0, !1, !0)),
        a || s()),
      n.watchOverflow && i !== t.snapGrid && t.checkOverflow(),
      t.emit("update"));
  }
  changeDirection(t, i = !0) {
    const n = this,
      s = n.params.direction;
    return (
      t || (t = s === "horizontal" ? "vertical" : "horizontal"),
      t === s ||
        (t !== "horizontal" && t !== "vertical") ||
        (n.$el
          .removeClass(`${n.params.containerModifierClass}${s}`)
          .addClass(`${n.params.containerModifierClass}${t}`),
        n.emitContainerClasses(),
        (n.params.direction = t),
        n.slides.each((a) => {
          t === "vertical" ? (a.style.width = "") : (a.style.height = "");
        }),
        n.emit("changeDirection"),
        i && n.update()),
      n
    );
  }
  mount(t) {
    const i = this;
    if (i.mounted) return !0;
    const n = v(t || i.params.el);
    if (((t = n[0]), !t)) return !1;
    t.swiper = i;
    const s = () =>
      `.${(i.params.wrapperClass || "").trim().split(" ").join(".")}`;
    let l = (() => {
      if (t && t.shadowRoot && t.shadowRoot.querySelector) {
        const d = v(t.shadowRoot.querySelector(s()));
        return ((d.children = (r) => n.children(r)), d);
      }
      return n.children(s());
    })();
    if (l.length === 0 && i.params.createElements) {
      const r = B().createElement("div");
      ((l = v(r)),
        (r.className = i.params.wrapperClass),
        n.append(r),
        n.children(`.${i.params.slideClass}`).each((o) => {
          l.append(o);
        }));
    }
    return (
      Object.assign(i, {
        $el: n,
        el: t,
        $wrapperEl: l,
        wrapperEl: l[0],
        mounted: !0,
        rtl: t.dir.toLowerCase() === "rtl" || n.css("direction") === "rtl",
        rtlTranslate:
          i.params.direction === "horizontal" &&
          (t.dir.toLowerCase() === "rtl" || n.css("direction") === "rtl"),
        wrongRTL: l.css("display") === "-webkit-box",
      }),
      !0
    );
  }
  init(t) {
    const i = this;
    return (
      i.initialized ||
        i.mount(t) === !1 ||
        (i.emit("beforeInit"),
        i.params.breakpoints && i.setBreakpoint(),
        i.addClasses(),
        i.params.loop && i.loopCreate(),
        i.updateSize(),
        i.updateSlides(),
        i.params.watchOverflow && i.checkOverflow(),
        i.params.grabCursor && i.enabled && i.setGrabCursor(),
        i.params.preloadImages && i.preloadImages(),
        i.params.loop
          ? i.slideTo(
              i.params.initialSlide + i.loopedSlides,
              0,
              i.params.runCallbacksOnInit,
              !1,
              !0,
            )
          : i.slideTo(
              i.params.initialSlide,
              0,
              i.params.runCallbacksOnInit,
              !1,
              !0,
            ),
        i.attachEvents(),
        (i.initialized = !0),
        i.emit("init"),
        i.emit("afterInit")),
      i
    );
  }
  destroy(t = !0, i = !0) {
    const n = this,
      { params: s, $el: a, $wrapperEl: l, slides: d } = n;
    return (
      typeof n.params == "undefined" ||
        n.destroyed ||
        (n.emit("beforeDestroy"),
        (n.initialized = !1),
        n.detachEvents(),
        s.loop && n.loopDestroy(),
        i &&
          (n.removeClasses(),
          a.removeAttr("style"),
          l.removeAttr("style"),
          d &&
            d.length &&
            d
              .removeClass(
                [
                  s.slideVisibleClass,
                  s.slideActiveClass,
                  s.slideNextClass,
                  s.slidePrevClass,
                ].join(" "),
              )
              .removeAttr("style")
              .removeAttr("data-swiper-slide-index")),
        n.emit("destroy"),
        Object.keys(n.eventsListeners).forEach((r) => {
          n.off(r);
        }),
        t !== !1 && ((n.$el[0].swiper = null), Qt(n)),
        (n.destroyed = !0)),
      null
    );
  }
  static extendDefaults(t) {
    I(J, t);
  }
  static get extendedDefaults() {
    return J;
  }
  static get defaults() {
    return ge;
  }
  static installModule(t) {
    L.prototype.__modules__ || (L.prototype.__modules__ = []);
    const i = L.prototype.__modules__;
    typeof t == "function" && i.indexOf(t) < 0 && i.push(t);
  }
  static use(t) {
    return Array.isArray(t)
      ? (t.forEach((i) => L.installModule(i)), L)
      : (L.installModule(t), L);
  }
}
Object.keys(K).forEach((e) => {
  Object.keys(K[e]).forEach((t) => {
    L.prototype[t] = K[e][t];
  });
});
L.use([li, oi]);
function gn(e, t, i, n) {
  const s = B();
  return (
    e.params.createElements &&
      Object.keys(n).forEach((a) => {
        if (!i[a] && i.auto === !0) {
          let l = e.$el.children(`.${n[a]}`)[0];
          (l ||
            ((l = s.createElement("div")),
            (l.className = n[a]),
            e.$el.append(l)),
            (i[a] = l),
            (t[a] = l));
        }
      }),
    i
  );
}
function R(e = "") {
  return `.${e
    .trim()
    .replace(/([\.:!\/])/g, "\\$1")
    .replace(/ /g, ".")}`;
}
function Pn({ swiper: e, extendParams: t, on: i, emit: n }) {
  const s = "swiper-pagination";
  (t({
    pagination: {
      el: null,
      bulletElement: "span",
      clickable: !1,
      hideOnClick: !1,
      renderBullet: null,
      renderProgressbar: null,
      renderFraction: null,
      renderCustom: null,
      progressbarOpposite: !1,
      type: "bullets",
      dynamicBullets: !1,
      dynamicMainBullets: 1,
      formatFractionCurrent: (c) => c,
      formatFractionTotal: (c) => c,
      bulletClass: `${s}-bullet`,
      bulletActiveClass: `${s}-bullet-active`,
      modifierClass: `${s}-`,
      currentClass: `${s}-current`,
      totalClass: `${s}-total`,
      hiddenClass: `${s}-hidden`,
      progressbarFillClass: `${s}-progressbar-fill`,
      progressbarOppositeClass: `${s}-progressbar-opposite`,
      clickableClass: `${s}-clickable`,
      lockClass: `${s}-lock`,
      horizontalClass: `${s}-horizontal`,
      verticalClass: `${s}-vertical`,
    },
  }),
    (e.pagination = { el: null, $el: null, bullets: [] }));
  let a,
    l = 0;
  function d() {
    return (
      !e.params.pagination.el ||
      !e.pagination.el ||
      !e.pagination.$el ||
      e.pagination.$el.length === 0
    );
  }
  function r(c, h) {
    const { bulletActiveClass: m } = e.params.pagination;
    c[h]().addClass(`${m}-${h}`)[h]().addClass(`${m}-${h}-${h}`);
  }
  function o() {
    const c = e.rtl,
      h = e.params.pagination;
    if (d()) return;
    const m =
        e.virtual && e.params.virtual.enabled
          ? e.virtual.slides.length
          : e.slides.length,
      g = e.pagination.$el;
    let S;
    const C = e.params.loop
      ? Math.ceil((m - e.loopedSlides * 2) / e.params.slidesPerGroup)
      : e.snapGrid.length;
    if (
      (e.params.loop
        ? ((S = Math.ceil(
            (e.activeIndex - e.loopedSlides) / e.params.slidesPerGroup,
          )),
          S > m - 1 - e.loopedSlides * 2 && (S -= m - e.loopedSlides * 2),
          S > C - 1 && (S -= C),
          S < 0 && e.params.paginationType !== "bullets" && (S = C + S))
        : typeof e.snapIndex != "undefined"
          ? (S = e.snapIndex)
          : (S = e.activeIndex || 0),
      h.type === "bullets" &&
        e.pagination.bullets &&
        e.pagination.bullets.length > 0)
    ) {
      const b = e.pagination.bullets;
      let w, y, E;
      if (
        (h.dynamicBullets &&
          ((a = b.eq(0)[e.isHorizontal() ? "outerWidth" : "outerHeight"](!0)),
          g.css(
            e.isHorizontal() ? "width" : "height",
            `${a * (h.dynamicMainBullets + 4)}px`,
          ),
          h.dynamicMainBullets > 1 &&
            e.previousIndex !== void 0 &&
            ((l += S - (e.previousIndex - e.loopedSlides || 0)),
            l > h.dynamicMainBullets - 1
              ? (l = h.dynamicMainBullets - 1)
              : l < 0 && (l = 0)),
          (w = Math.max(S - l, 0)),
          (y = w + (Math.min(b.length, h.dynamicMainBullets) - 1)),
          (E = (y + w) / 2)),
        b.removeClass(
          ["", "-next", "-next-next", "-prev", "-prev-prev", "-main"]
            .map((_) => `${h.bulletActiveClass}${_}`)
            .join(" "),
        ),
        g.length > 1)
      )
        b.each((_) => {
          const O = v(_),
            z = O.index();
          (z === S && O.addClass(h.bulletActiveClass),
            h.dynamicBullets &&
              (z >= w && z <= y && O.addClass(`${h.bulletActiveClass}-main`),
              z === w && r(O, "prev"),
              z === y && r(O, "next")));
        });
      else {
        const _ = b.eq(S),
          O = _.index();
        if ((_.addClass(h.bulletActiveClass), h.dynamicBullets)) {
          const z = b.eq(w),
            x = b.eq(y);
          for (let T = w; T <= y; T += 1)
            b.eq(T).addClass(`${h.bulletActiveClass}-main`);
          if (e.params.loop)
            if (O >= b.length) {
              for (let T = h.dynamicMainBullets; T >= 0; T -= 1)
                b.eq(b.length - T).addClass(`${h.bulletActiveClass}-main`);
              b.eq(b.length - h.dynamicMainBullets - 1).addClass(
                `${h.bulletActiveClass}-prev`,
              );
            } else (r(z, "prev"), r(x, "next"));
          else (r(z, "prev"), r(x, "next"));
        }
      }
      if (h.dynamicBullets) {
        const _ = Math.min(b.length, h.dynamicMainBullets + 4),
          O = (a * _ - a) / 2 - E * a,
          z = c ? "right" : "left";
        b.css(e.isHorizontal() ? z : "top", `${O}px`);
      }
    }
    if (
      (h.type === "fraction" &&
        (g.find(R(h.currentClass)).text(h.formatFractionCurrent(S + 1)),
        g.find(R(h.totalClass)).text(h.formatFractionTotal(C))),
      h.type === "progressbar")
    ) {
      let b;
      h.progressbarOpposite
        ? (b = e.isHorizontal() ? "vertical" : "horizontal")
        : (b = e.isHorizontal() ? "horizontal" : "vertical");
      const w = (S + 1) / C;
      let y = 1,
        E = 1;
      (b === "horizontal" ? (y = w) : (E = w),
        g
          .find(R(h.progressbarFillClass))
          .transform(`translate3d(0,0,0) scaleX(${y}) scaleY(${E})`)
          .transition(e.params.speed));
    }
    (h.type === "custom" && h.renderCustom
      ? (g.html(h.renderCustom(e, S + 1, C)), n("paginationRender", g[0]))
      : n("paginationUpdate", g[0]),
      e.params.watchOverflow &&
        e.enabled &&
        g[e.isLocked ? "addClass" : "removeClass"](h.lockClass));
  }
  function u() {
    const c = e.params.pagination;
    if (d()) return;
    const h =
        e.virtual && e.params.virtual.enabled
          ? e.virtual.slides.length
          : e.slides.length,
      m = e.pagination.$el;
    let g = "";
    if (c.type === "bullets") {
      let S = e.params.loop
        ? Math.ceil((h - e.loopedSlides * 2) / e.params.slidesPerGroup)
        : e.snapGrid.length;
      e.params.freeMode &&
        e.params.freeMode.enabled &&
        !e.params.loop &&
        S > h &&
        (S = h);
      for (let C = 0; C < S; C += 1)
        c.renderBullet
          ? (g += c.renderBullet.call(e, C, c.bulletClass))
          : (g += `<${c.bulletElement} class="${c.bulletClass}"></${c.bulletElement}>`);
      (m.html(g), (e.pagination.bullets = m.find(R(c.bulletClass))));
    }
    (c.type === "fraction" &&
      (c.renderFraction
        ? (g = c.renderFraction.call(e, c.currentClass, c.totalClass))
        : (g = `<span class="${c.currentClass}"></span> / <span class="${c.totalClass}"></span>`),
      m.html(g)),
      c.type === "progressbar" &&
        (c.renderProgressbar
          ? (g = c.renderProgressbar.call(e, c.progressbarFillClass))
          : (g = `<span class="${c.progressbarFillClass}"></span>`),
        m.html(g)),
      c.type !== "custom" && n("paginationRender", e.pagination.$el[0]));
  }
  function p() {
    e.params.pagination = gn(
      e,
      e.originalParams.pagination,
      e.params.pagination,
      { el: "swiper-pagination" },
    );
    const c = e.params.pagination;
    if (!c.el) return;
    let h = v(c.el);
    h.length !== 0 &&
      (e.params.uniqueNavElements &&
        typeof c.el == "string" &&
        h.length > 1 &&
        ((h = e.$el.find(c.el)),
        h.length > 1 &&
          (h = h.filter((m) => v(m).parents(".swiper")[0] === e.el))),
      c.type === "bullets" && c.clickable && h.addClass(c.clickableClass),
      h.addClass(c.modifierClass + c.type),
      h.addClass(c.modifierClass + e.params.direction),
      c.type === "bullets" &&
        c.dynamicBullets &&
        (h.addClass(`${c.modifierClass}${c.type}-dynamic`),
        (l = 0),
        c.dynamicMainBullets < 1 && (c.dynamicMainBullets = 1)),
      c.type === "progressbar" &&
        c.progressbarOpposite &&
        h.addClass(c.progressbarOppositeClass),
      c.clickable &&
        h.on("click", R(c.bulletClass), function (g) {
          g.preventDefault();
          let S = v(this).index() * e.params.slidesPerGroup;
          (e.params.loop && (S += e.loopedSlides), e.slideTo(S));
        }),
      Object.assign(e.pagination, { $el: h, el: h[0] }),
      e.enabled || h.addClass(c.lockClass));
  }
  function f() {
    const c = e.params.pagination;
    if (d()) return;
    const h = e.pagination.$el;
    (h.removeClass(c.hiddenClass),
      h.removeClass(c.modifierClass + c.type),
      h.removeClass(c.modifierClass + e.params.direction),
      e.pagination.bullets &&
        e.pagination.bullets.removeClass &&
        e.pagination.bullets.removeClass(c.bulletActiveClass),
      c.clickable && h.off("click", R(c.bulletClass)));
  }
  (i("init", () => {
    (p(), u(), o());
  }),
    i("activeIndexChange", () => {
      (e.params.loop || typeof e.snapIndex == "undefined") && o();
    }),
    i("snapIndexChange", () => {
      e.params.loop || o();
    }),
    i("slidesLengthChange", () => {
      e.params.loop && (u(), o());
    }),
    i("snapGridLengthChange", () => {
      e.params.loop || (u(), o());
    }),
    i("destroy", () => {
      f();
    }),
    i("enable disable", () => {
      const { $el: c } = e.pagination;
      c &&
        c[e.enabled ? "removeClass" : "addClass"](
          e.params.pagination.lockClass,
        );
    }),
    i("lock unlock", () => {
      o();
    }),
    i("click", (c, h) => {
      const m = h.target,
        { $el: g } = e.pagination;
      if (
        e.params.pagination.el &&
        e.params.pagination.hideOnClick &&
        g.length > 0 &&
        !v(m).hasClass(e.params.pagination.bulletClass)
      ) {
        if (
          e.navigation &&
          ((e.navigation.nextEl && m === e.navigation.nextEl) ||
            (e.navigation.prevEl && m === e.navigation.prevEl))
        )
          return;
        const S = g.hasClass(e.params.pagination.hiddenClass);
        (n(S === !0 ? "paginationShow" : "paginationHide"),
          g.toggleClass(e.params.pagination.hiddenClass));
      }
    }),
    Object.assign(e.pagination, { render: u, update: o, init: p, destroy: f }));
}
function j(e) {
  return (
    typeof e == "object" &&
    e !== null &&
    e.constructor &&
    Object.prototype.toString.call(e).slice(8, -1) === "Object"
  );
}
function N(e, t) {
  const i = ["__proto__", "constructor", "prototype"];
  Object.keys(t)
    .filter((n) => i.indexOf(n) < 0)
    .forEach((n) => {
      typeof e[n] == "undefined"
        ? (e[n] = t[n])
        : j(t[n]) && j(e[n]) && Object.keys(t[n]).length > 0
          ? t[n].__swiper__
            ? (e[n] = t[n])
            : N(e[n], t[n])
          : (e[n] = t[n]);
    });
}
function Me(e = {}) {
  return (
    e.navigation &&
    typeof e.navigation.nextEl == "undefined" &&
    typeof e.navigation.prevEl == "undefined"
  );
}
function $e(e = {}) {
  return e.pagination && typeof e.pagination.el == "undefined";
}
function Pe(e = {}) {
  return e.scrollbar && typeof e.scrollbar.el == "undefined";
}
function Le(e = "") {
  const t = e
      .split(" ")
      .map((n) => n.trim())
      .filter((n) => !!n),
    i = [];
  return (
    t.forEach((n) => {
      i.indexOf(n) < 0 && i.push(n);
    }),
    i.join(" ")
  );
}
const Be = [
  "modules",
  "init",
  "_direction",
  "touchEventsTarget",
  "initialSlide",
  "_speed",
  "cssMode",
  "updateOnWindowResize",
  "resizeObserver",
  "nested",
  "focusableElements",
  "_enabled",
  "_width",
  "_height",
  "preventInteractionOnTransition",
  "userAgent",
  "url",
  "_edgeSwipeDetection",
  "_edgeSwipeThreshold",
  "_freeMode",
  "_autoHeight",
  "setWrapperSize",
  "virtualTranslate",
  "_effect",
  "breakpoints",
  "_spaceBetween",
  "_slidesPerView",
  "_grid",
  "_slidesPerGroup",
  "_slidesPerGroupSkip",
  "_slidesPerGroupAuto",
  "_centeredSlides",
  "_centeredSlidesBounds",
  "_slidesOffsetBefore",
  "_slidesOffsetAfter",
  "normalizeSlideIndex",
  "_centerInsufficientSlides",
  "_watchOverflow",
  "roundLengths",
  "touchRatio",
  "touchAngle",
  "simulateTouch",
  "_shortSwipes",
  "_longSwipes",
  "longSwipesRatio",
  "longSwipesMs",
  "_followFinger",
  "allowTouchMove",
  "_threshold",
  "touchMoveStopPropagation",
  "touchStartPreventDefault",
  "touchStartForcePreventDefault",
  "touchReleaseOnEdges",
  "uniqueNavElements",
  "_resistance",
  "_resistanceRatio",
  "_watchSlidesProgress",
  "_grabCursor",
  "preventClicks",
  "preventClicksPropagation",
  "_slideToClickedSlide",
  "_preloadImages",
  "updateOnImagesReady",
  "_loop",
  "_loopAdditionalSlides",
  "_loopedSlides",
  "_loopFillGroupWithBlank",
  "loopPreventsSlide",
  "_rewind",
  "_allowSlidePrev",
  "_allowSlideNext",
  "_swipeHandler",
  "_noSwiping",
  "noSwipingClass",
  "noSwipingSelector",
  "passiveListeners",
  "containerModifierClass",
  "slideClass",
  "slideBlankClass",
  "slideActiveClass",
  "slideDuplicateActiveClass",
  "slideVisibleClass",
  "slideDuplicateClass",
  "slideNextClass",
  "slideDuplicateNextClass",
  "slidePrevClass",
  "slideDuplicatePrevClass",
  "wrapperClass",
  "runCallbacksOnInit",
  "observer",
  "observeParents",
  "observeSlideChildren",
  "a11y",
  "autoplay",
  "_controller",
  "coverflowEffect",
  "cubeEffect",
  "fadeEffect",
  "flipEffect",
  "creativeEffect",
  "cardsEffect",
  "hashNavigation",
  "history",
  "keyboard",
  "lazy",
  "mousewheel",
  "_navigation",
  "_pagination",
  "parallax",
  "_scrollbar",
  "_thumbs",
  "virtual",
  "zoom",
];
function me(e = {}) {
  const t = { on: {} },
    i = {};
  (N(t, L.defaults),
    N(t, L.extendedDefaults),
    (t._emitClasses = !0),
    (t.init = !1));
  const n = {},
    s = Be.map((l) => l.replace(/_/, "")),
    a = Object.assign({}, e);
  return (
    Object.keys(a).forEach((l) => {
      typeof e[l] != "undefined" &&
        (s.indexOf(l) >= 0
          ? j(e[l])
            ? ((t[l] = {}), (i[l] = {}), N(t[l], e[l]), N(i[l], e[l]))
            : ((t[l] = e[l]), (i[l] = e[l]))
          : l.search(/on[A-Z]/) === 0 && typeof e[l] == "function"
            ? (t.on[`${l[2].toLowerCase()}${l.substr(3)}`] = e[l])
            : (n[l] = e[l]));
    }),
    ["navigation", "pagination", "scrollbar"].forEach((l) => {
      (t[l] === !0 && (t[l] = {}), t[l] === !1 && delete t[l]);
    }),
    { params: t, passedParams: i, rest: n }
  );
}
function mn(e) {
  return new L(e);
}
function vn(
  { el: e, nextEl: t, prevEl: i, paginationEl: n, scrollbarEl: s, swiper: a },
  l,
) {
  (Me(l) &&
    t &&
    i &&
    ((a.params.navigation.nextEl = t),
    (a.originalParams.navigation.nextEl = t),
    (a.params.navigation.prevEl = i),
    (a.originalParams.navigation.prevEl = i)),
    $e(l) &&
      n &&
      ((a.params.pagination.el = n), (a.originalParams.pagination.el = n)),
    Pe(l) &&
      s &&
      ((a.params.scrollbar.el = s), (a.originalParams.scrollbar.el = s)),
    a.init(e));
}
function Ie(e, t) {
  let i = t.slidesPerView;
  if (t.breakpoints) {
    const s = L.prototype.getBreakpoint(t.breakpoints),
      a = s in t.breakpoints ? t.breakpoints[s] : void 0;
    a && a.slidesPerView && (i = a.slidesPerView);
  }
  let n = Math.ceil(parseFloat(t.loopedSlides || i, 10));
  return ((n += t.loopAdditionalSlides), n > e.length && (n = e.length), n);
}
function Sn(e, t, i) {
  const n = t.map(
    (r, o) => (
      r.props || (r.props = {}),
      (r.props.swiperRef = e),
      (r.props["data-swiper-slide-index"] = o),
      r
    ),
  );
  function s(r, o, u) {
    return (
      r.props || (r.props = {}),
      k(
        r.type,
        {
          ...r.props,
          key: `${r.key}-duplicate-${o}-${u}`,
          class: `${r.props.className || ""} ${i.slideDuplicateClass} ${r.props.class || ""}`,
        },
        r.children,
      )
    );
  }
  if (i.loopFillGroupWithBlank) {
    const r = i.slidesPerGroup - (n.length % i.slidesPerGroup);
    if (r !== i.slidesPerGroup)
      for (let o = 0; o < r; o += 1) {
        const u = k("div", { class: `${i.slideClass} ${i.slideBlankClass}` });
        n.push(u);
      }
  }
  i.slidesPerView === "auto" && !i.loopedSlides && (i.loopedSlides = n.length);
  const a = Ie(n, i),
    l = [],
    d = [];
  return (
    n.forEach((r, o) => {
      (o < a && d.push(s(r, o, "prepend")),
        o < n.length && o >= n.length - a && l.push(s(r, o, "append")));
    }),
    e.value && (e.value.loopedSlides = a),
    [...l, ...n, ...d]
  );
}
function bn(e, t, i, n) {
  const s = [];
  if (!t) return s;
  const a = (o) => {
      s.indexOf(o) < 0 && s.push(o);
    },
    l = n.map((o) => o.props && o.props.key),
    d = i.map((o) => o.props && o.props.key);
  return (
    l.join("") !== d.join("") && s.push("children"),
    n.length !== i.length && s.push("children"),
    Be.filter((o) => o[0] === "_")
      .map((o) => o.replace(/_/, ""))
      .forEach((o) => {
        if (o in e && o in t)
          if (j(e[o]) && j(t[o])) {
            const u = Object.keys(e[o]),
              p = Object.keys(t[o]);
            u.length !== p.length
              ? a(o)
              : (u.forEach((f) => {
                  e[o][f] !== t[o][f] && a(o);
                }),
                p.forEach((f) => {
                  e[o][f] !== t[o][f] && a(o);
                }));
          } else e[o] !== t[o] && a(o);
      }),
    s
  );
}
function Q(e = {}, t, i) {
  const n = [],
    s = {
      "container-start": [],
      "container-end": [],
      "wrapper-start": [],
      "wrapper-end": [],
    },
    a = (l, d) => {
      !Array.isArray(l) ||
        l.forEach((r) => {
          const o = typeof r.type == "symbol";
          (d === "default" && (d = "container-end"),
            o && r.children
              ? a(r.children, "default")
              : r.type &&
                  (r.type.name === "SwiperSlide" ||
                    r.type.name === "AsyncComponentWrapper")
                ? n.push(r)
                : s[d] && s[d].push(r));
        });
    };
  return (
    Object.keys(e).forEach((l) => {
      const d = e[l]();
      a(d, l);
    }),
    (i.value = t.value),
    (t.value = n),
    { slides: n, slots: s }
  );
}
function yn({
  swiper: e,
  slides: t,
  passedParams: i,
  changedParams: n,
  nextEl: s,
  prevEl: a,
  paginationEl: l,
  scrollbarEl: d,
}) {
  const r = n.filter((y) => y !== "children" && y !== "direction"),
    {
      params: o,
      pagination: u,
      navigation: p,
      scrollbar: f,
      virtual: c,
      thumbs: h,
    } = e;
  let m, g, S, C, b;
  (n.includes("thumbs") &&
    i.thumbs &&
    i.thumbs.swiper &&
    o.thumbs &&
    !o.thumbs.swiper &&
    (m = !0),
    n.includes("controller") &&
      i.controller &&
      i.controller.control &&
      o.controller &&
      !o.controller.control &&
      (g = !0),
    n.includes("pagination") &&
      i.pagination &&
      (i.pagination.el || l) &&
      (o.pagination || o.pagination === !1) &&
      u &&
      !u.el &&
      (S = !0),
    n.includes("scrollbar") &&
      i.scrollbar &&
      (i.scrollbar.el || d) &&
      (o.scrollbar || o.scrollbar === !1) &&
      f &&
      !f.el &&
      (C = !0),
    n.includes("navigation") &&
      i.navigation &&
      (i.navigation.prevEl || a) &&
      (i.navigation.nextEl || s) &&
      (o.navigation || o.navigation === !1) &&
      p &&
      !p.prevEl &&
      !p.nextEl &&
      (b = !0));
  const w = (y) => {
    !e[y] ||
      (e[y].destroy(),
      y === "navigation"
        ? ((o[y].prevEl = void 0),
          (o[y].nextEl = void 0),
          (e[y].prevEl = void 0),
          (e[y].nextEl = void 0))
        : ((o[y].el = void 0), (e[y].el = void 0)));
  };
  (r.forEach((y) => {
    if (j(o[y]) && j(i[y])) N(o[y], i[y]);
    else {
      const E = i[y];
      (E === !0 || E === !1) &&
      (y === "navigation" || y === "pagination" || y === "scrollbar")
        ? E === !1 && w(y)
        : (o[y] = i[y]);
    }
  }),
    n.includes("children") && c && o.virtual.enabled
      ? ((c.slides = t), c.update(!0))
      : n.includes("children") &&
        e.lazy &&
        e.params.lazy.enabled &&
        e.lazy.load(),
    m && h.init() && h.update(!0),
    g && (e.controller.control = o.controller.control),
    S && (l && (o.pagination.el = l), u.init(), u.render(), u.update()),
    C &&
      (d && (o.scrollbar.el = d), f.init(), f.updateSize(), f.setTranslate()),
    b &&
      (s && (o.navigation.nextEl = s),
      a && (o.navigation.prevEl = a),
      p.init(),
      p.update()),
    n.includes("allowSlideNext") && (e.allowSlideNext = i.allowSlideNext),
    n.includes("allowSlidePrev") && (e.allowSlidePrev = i.allowSlidePrev),
    n.includes("direction") && e.changeDirection(i.direction, !1),
    e.update());
}
function wn(e) {
  !e ||
    e.destroyed ||
    !e.params.virtual ||
    (e.params.virtual && !e.params.virtual.enabled) ||
    (e.updateSlides(),
    e.updateProgress(),
    e.updateSlidesClasses(),
    e.lazy && e.params.lazy.enabled && e.lazy.load(),
    e.parallax &&
      e.params.parallax &&
      e.params.parallax.enabled &&
      e.parallax.setTranslate());
}
function Cn(e, t, i) {
  if (!i) return null;
  const n = e.value.isHorizontal()
    ? { [e.value.rtlTranslate ? "right" : "left"]: `${i.offset}px` }
    : { top: `${i.offset}px` };
  return t
    .filter((s, a) => a >= i.from && a <= i.to)
    .map(
      (s) => (
        s.props || (s.props = {}),
        s.props.style || (s.props.style = {}),
        (s.props.swiperRef = e),
        (s.props.style = n),
        k(s.type, { ...s.props }, s.children)
      ),
    );
}
const Ln = {
    name: "Swiper",
    props: {
      tag: { type: String, default: "div" },
      wrapperTag: { type: String, default: "div" },
      modules: { type: Array, default: void 0 },
      init: { type: Boolean, default: void 0 },
      direction: { type: String, default: void 0 },
      touchEventsTarget: { type: String, default: void 0 },
      initialSlide: { type: Number, default: void 0 },
      speed: { type: Number, default: void 0 },
      cssMode: { type: Boolean, default: void 0 },
      updateOnWindowResize: { type: Boolean, default: void 0 },
      resizeObserver: { type: Boolean, default: void 0 },
      nested: { type: Boolean, default: void 0 },
      focusableElements: { type: String, default: void 0 },
      width: { type: Number, default: void 0 },
      height: { type: Number, default: void 0 },
      preventInteractionOnTransition: { type: Boolean, default: void 0 },
      userAgent: { type: String, default: void 0 },
      url: { type: String, default: void 0 },
      edgeSwipeDetection: { type: [Boolean, String], default: void 0 },
      edgeSwipeThreshold: { type: Number, default: void 0 },
      autoHeight: { type: Boolean, default: void 0 },
      setWrapperSize: { type: Boolean, default: void 0 },
      virtualTranslate: { type: Boolean, default: void 0 },
      effect: { type: String, default: void 0 },
      breakpoints: { type: Object, default: void 0 },
      spaceBetween: { type: Number, default: void 0 },
      slidesPerView: { type: [Number, String], default: void 0 },
      slidesPerGroup: { type: Number, default: void 0 },
      slidesPerGroupSkip: { type: Number, default: void 0 },
      slidesPerGroupAuto: { type: Boolean, default: void 0 },
      centeredSlides: { type: Boolean, default: void 0 },
      centeredSlidesBounds: { type: Boolean, default: void 0 },
      slidesOffsetBefore: { type: Number, default: void 0 },
      slidesOffsetAfter: { type: Number, default: void 0 },
      normalizeSlideIndex: { type: Boolean, default: void 0 },
      centerInsufficientSlides: { type: Boolean, default: void 0 },
      watchOverflow: { type: Boolean, default: void 0 },
      roundLengths: { type: Boolean, default: void 0 },
      touchRatio: { type: Number, default: void 0 },
      touchAngle: { type: Number, default: void 0 },
      simulateTouch: { type: Boolean, default: void 0 },
      shortSwipes: { type: Boolean, default: void 0 },
      longSwipes: { type: Boolean, default: void 0 },
      longSwipesRatio: { type: Number, default: void 0 },
      longSwipesMs: { type: Number, default: void 0 },
      followFinger: { type: Boolean, default: void 0 },
      allowTouchMove: { type: Boolean, default: void 0 },
      threshold: { type: Number, default: void 0 },
      touchMoveStopPropagation: { type: Boolean, default: void 0 },
      touchStartPreventDefault: { type: Boolean, default: void 0 },
      touchStartForcePreventDefault: { type: Boolean, default: void 0 },
      touchReleaseOnEdges: { type: Boolean, default: void 0 },
      uniqueNavElements: { type: Boolean, default: void 0 },
      resistance: { type: Boolean, default: void 0 },
      resistanceRatio: { type: Number, default: void 0 },
      watchSlidesProgress: { type: Boolean, default: void 0 },
      grabCursor: { type: Boolean, default: void 0 },
      preventClicks: { type: Boolean, default: void 0 },
      preventClicksPropagation: { type: Boolean, default: void 0 },
      slideToClickedSlide: { type: Boolean, default: void 0 },
      preloadImages: { type: Boolean, default: void 0 },
      updateOnImagesReady: { type: Boolean, default: void 0 },
      loop: { type: Boolean, default: void 0 },
      loopAdditionalSlides: { type: Number, default: void 0 },
      loopedSlides: { type: Number, default: void 0 },
      loopFillGroupWithBlank: { type: Boolean, default: void 0 },
      loopPreventsSlide: { type: Boolean, default: void 0 },
      rewind: { type: Boolean, default: void 0 },
      allowSlidePrev: { type: Boolean, default: void 0 },
      allowSlideNext: { type: Boolean, default: void 0 },
      swipeHandler: { type: Boolean, default: void 0 },
      noSwiping: { type: Boolean, default: void 0 },
      noSwipingClass: { type: String, default: void 0 },
      noSwipingSelector: { type: String, default: void 0 },
      passiveListeners: { type: Boolean, default: void 0 },
      containerModifierClass: { type: String, default: void 0 },
      slideClass: { type: String, default: void 0 },
      slideBlankClass: { type: String, default: void 0 },
      slideActiveClass: { type: String, default: void 0 },
      slideDuplicateActiveClass: { type: String, default: void 0 },
      slideVisibleClass: { type: String, default: void 0 },
      slideDuplicateClass: { type: String, default: void 0 },
      slideNextClass: { type: String, default: void 0 },
      slideDuplicateNextClass: { type: String, default: void 0 },
      slidePrevClass: { type: String, default: void 0 },
      slideDuplicatePrevClass: { type: String, default: void 0 },
      wrapperClass: { type: String, default: void 0 },
      runCallbacksOnInit: { type: Boolean, default: void 0 },
      observer: { type: Boolean, default: void 0 },
      observeParents: { type: Boolean, default: void 0 },
      observeSlideChildren: { type: Boolean, default: void 0 },
      a11y: { type: [Boolean, Object], default: void 0 },
      autoplay: { type: [Boolean, Object], default: void 0 },
      controller: { type: Object, default: void 0 },
      coverflowEffect: { type: Object, default: void 0 },
      cubeEffect: { type: Object, default: void 0 },
      fadeEffect: { type: Object, default: void 0 },
      flipEffect: { type: Object, default: void 0 },
      creativeEffect: { type: Object, default: void 0 },
      cardsEffect: { type: Object, default: void 0 },
      hashNavigation: { type: [Boolean, Object], default: void 0 },
      history: { type: [Boolean, Object], default: void 0 },
      keyboard: { type: [Boolean, Object], default: void 0 },
      lazy: { type: [Boolean, Object], default: void 0 },
      mousewheel: { type: [Boolean, Object], default: void 0 },
      navigation: { type: [Boolean, Object], default: void 0 },
      pagination: { type: [Boolean, Object], default: void 0 },
      parallax: { type: [Boolean, Object], default: void 0 },
      scrollbar: { type: [Boolean, Object], default: void 0 },
      thumbs: { type: Object, default: void 0 },
      virtual: { type: [Boolean, Object], default: void 0 },
      zoom: { type: [Boolean, Object], default: void 0 },
      grid: { type: [Object], default: void 0 },
      freeMode: { type: [Boolean, Object], default: void 0 },
    },
    emits: [
      "_beforeBreakpoint",
      "_containerClasses",
      "_slideClass",
      "_slideClasses",
      "_swiper",
      "activeIndexChange",
      "afterInit",
      "autoplay",
      "autoplayStart",
      "autoplayStop",
      "beforeDestroy",
      "beforeInit",
      "beforeLoopFix",
      "beforeResize",
      "beforeSlideChangeStart",
      "beforeTransitionStart",
      "breakpoint",
      "changeDirection",
      "click",
      "disable",
      "doubleTap",
      "doubleClick",
      "destroy",
      "enable",
      "fromEdge",
      "hashChange",
      "hashSet",
      "imagesReady",
      "init",
      "keyPress",
      "lazyImageLoad",
      "lazyImageReady",
      "lock",
      "loopFix",
      "momentumBounce",
      "navigationHide",
      "navigationShow",
      "observerUpdate",
      "orientationchange",
      "paginationHide",
      "paginationRender",
      "paginationShow",
      "paginationUpdate",
      "progress",
      "reachBeginning",
      "reachEnd",
      "realIndexChange",
      "resize",
      "scroll",
      "scrollbarDragEnd",
      "scrollbarDragMove",
      "scrollbarDragStart",
      "setTransition",
      "setTranslate",
      "slideChange",
      "slideChangeTransitionEnd",
      "slideChangeTransitionStart",
      "slideNextTransitionEnd",
      "slideNextTransitionStart",
      "slidePrevTransitionEnd",
      "slidePrevTransitionStart",
      "slideResetTransitionStart",
      "slideResetTransitionEnd",
      "sliderMove",
      "sliderFirstMove",
      "slidesLengthChange",
      "slidesGridLengthChange",
      "snapGridLengthChange",
      "snapIndexChange",
      "swiper",
      "tap",
      "toEdge",
      "touchEnd",
      "touchMove",
      "touchMoveOpposite",
      "touchStart",
      "transitionEnd",
      "transitionStart",
      "unlock",
      "update",
      "zoomChange",
    ],
    setup(e, { slots: t, emit: i }) {
      const { tag: n, wrapperTag: s } = e,
        a = P("swiper"),
        l = P(null),
        d = P(!1),
        r = P(!1),
        o = P(null),
        u = P(null),
        p = P(null),
        f = { value: [] },
        c = { value: [] },
        h = P(null),
        m = P(null),
        g = P(null),
        S = P(null),
        { params: C, passedParams: b } = me(e);
      (Q(t, f, c), (p.value = b), (c.value = f.value));
      const w = () => {
        (Q(t, f, c), (d.value = !0));
      };
      if (
        ((C.onAny = (E, ..._) => {
          i(E, ..._);
        }),
        Object.assign(C.on, {
          _beforeBreakpoint: w,
          _containerClasses(E, _) {
            a.value = _;
          },
        }),
        (u.value = mn(C)),
        (u.value.loopCreate = () => {}),
        (u.value.loopDestroy = () => {}),
        C.loop && (u.value.loopedSlides = Ie(f.value, C)),
        u.value.virtual && u.value.params.virtual.enabled)
      ) {
        u.value.virtual.slides = f.value;
        const E = {
          cache: !1,
          slides: f.value,
          renderExternal: (_) => {
            l.value = _;
          },
          renderExternalUpdate: !1,
        };
        (N(u.value.params.virtual, E), N(u.value.originalParams.virtual, E));
      }
      (be(() => {
        !r.value && u.value && (u.value.emitSlidesClasses(), (r.value = !0));
        const { passedParams: E } = me(e),
          _ = bn(E, p.value, f.value, c.value);
        ((p.value = E),
          (_.length || d.value) &&
            u.value &&
            !u.value.destroyed &&
            yn({
              swiper: u.value,
              slides: f.value,
              passedParams: E,
              changedParams: _,
              nextEl: h.value,
              prevEl: m.value,
              scrollbarEl: S.value,
              paginationEl: g.value,
            }),
          (d.value = !1));
      }),
        je(l, () => {
          Re(() => {
            wn(u.value);
          });
        }),
        ye(() => {
          !o.value ||
            (vn(
              {
                el: o.value,
                nextEl: h.value,
                prevEl: m.value,
                paginationEl: g.value,
                scrollbarEl: S.value,
                swiper: u.value,
              },
              C,
            ),
            i("swiper", u.value));
        }),
        we(() => {
          u.value && !u.value.destroyed && u.value.destroy(!0, !1);
        }));
      function y(E) {
        return C.virtual
          ? Cn(u, E, l.value)
          : !C.loop || (u.value && u.value.destroyed)
            ? (E.forEach((_) => {
                (_.props || (_.props = {}), (_.props.swiperRef = u));
              }),
              E)
            : Sn(u, E, C);
      }
      return () => {
        const { slides: E, slots: _ } = Q(t, f, c);
        return k(n, { ref: o, class: Le(a.value) }, [
          _["container-start"],
          Me(e) && [
            k("div", { ref: m, class: "swiper-button-prev" }),
            k("div", { ref: h, class: "swiper-button-next" }),
          ],
          Pe(e) && k("div", { ref: S, class: "swiper-scrollbar" }),
          $e(e) && k("div", { ref: g, class: "swiper-pagination" }),
          k(s, { class: "swiper-wrapper" }, [
            _["wrapper-start"],
            y(E),
            _["wrapper-end"],
          ]),
          _["container-end"],
        ]);
      };
    },
  },
  Bn = {
    name: "SwiperSlide",
    props: {
      tag: { type: String, default: "div" },
      swiperRef: { type: Object, required: !1 },
      zoom: { type: Boolean, default: void 0 },
      virtualIndex: { type: [String, Number], default: void 0 },
    },
    setup(e, { slots: t }) {
      let i = !1;
      const { swiperRef: n } = e,
        s = P(null),
        a = P("swiper-slide");
      function l(r, o, u) {
        o === s.value && (a.value = u);
      }
      (ye(() => {
        !n.value || (n.value.on("_slideClass", l), (i = !0));
      }),
        Ve(() => {
          i || !n || !n.value || (n.value.on("_slideClass", l), (i = !0));
        }),
        be(() => {
          !s.value ||
            !n ||
            !n.value ||
            (n.value.destroyed &&
              a.value !== "swiper-slide" &&
              (a.value = "swiper-slide"));
        }),
        we(() => {
          !n || !n.value || n.value.off("_slideClass", l);
        }));
      const d = Fe(() => ({
        isActive:
          a.value.indexOf("swiper-slide-active") >= 0 ||
          a.value.indexOf("swiper-slide-duplicate-active") >= 0,
        isVisible: a.value.indexOf("swiper-slide-visible") >= 0,
        isDuplicate: a.value.indexOf("swiper-slide-duplicate") >= 0,
        isPrev:
          a.value.indexOf("swiper-slide-prev") >= 0 ||
          a.value.indexOf("swiper-slide-duplicate-prev") >= 0,
        isNext:
          a.value.indexOf("swiper-slide-next") >= 0 ||
          a.value.indexOf("swiper-slide-duplicate-next") >= 0,
      }));
      return () =>
        k(
          e.tag,
          {
            class: Le(`${a.value}`),
            ref: s,
            "data-swiper-slide-index": e.virtualIndex,
          },
          e.zoom
            ? k(
                "div",
                {
                  class: "swiper-zoom-container",
                  "data-swiper-zoom":
                    typeof e.zoom == "number" ? e.zoom : void 0,
                },
                t.default && t.default(d.value),
              )
            : t.default && t.default(d.value),
        );
    },
  };
const Tn = (e, t, i) => {
    const { tableId: n, roundId: s } = t.tableInfo,
      a = (l) => {
        var o, u;
        const { cashOutOdds: d } = l,
          r = {
            tableId: (o = i == null ? void 0 : i.tableId) != null ? o : n,
            roundId: (u = i == null ? void 0 : i.roundId) != null ? u : s,
            categoryType: l.categoryType,
            stake: l.stake,
          };
        return d ? { ...r, cashOutOdds: d } : r;
      };
    return { bets: Array.isArray(e) ? e.map(a) : [a(e)] };
  },
  xn = (e) => {
    var t;
    return {
      isError: e.result[0].status === "FAILURE",
      message: (t = e.result[0].error) != null ? t : "",
    };
  },
  En = (e, t) => {
    throw (t.show(e), new Error(e));
  };
var In = (e) => {
  const t = He(),
    i = We(),
    n = P(!1),
    s = P([]),
    a = P({ code: de.Fail, message: "", result: [] }),
    l = (r) => {
      r.forEach((o) => {
        o.status === "FAILURE" && s.value.push(+o.betUnique);
      });
    };
  return {
    isSending: n,
    sendBet: async (r, o, u) => {
      let p = !1;
      s.value = [];
      const f = o === qe.CricketCrash;
      if (n.value && !f) return p;
      ((n.value = !0), (a.value = { code: de.Fail, message: "", result: [] }));
      try {
        const c = Tn(r, e, u);
        a.value = await Ye.bet(c, o != null ? o : t.value);
        const { isError: h, message: m } = xn(a.value);
        h
          ? (l(a.value.result),
            (i.messageType = o != null ? o : t.value),
            En(i.setMessage(m), i))
          : ((p = !0), i.clearMessagePrefix());
      } finally {
        n.value = !1;
      }
      return p;
    },
    resData: a,
    errorAreas: s,
  };
};
export {
  Pn as P,
  Bn as S,
  On as _,
  Ln as a,
  $n as b,
  Mn as c,
  L as d,
  V as n,
  In as u,
};
