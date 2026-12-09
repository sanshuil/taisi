import { A as _0x3a0ee3, B as _0xecd295, C as _0x41d076, G as _0x57d522, H as _0x27f5de, L as _0x10abcd, M as _0x2ec9ed, P as _0x35ea2d, Q as _0x96030f, R as _0x16d974, S as _0x575cb9, U as _0x32d467, V as _0x560222, _ as _0x5711e3, ca as _0x51c36b, da as _0x1f7ab, fa as _0x4ca1b6, ga as _0x42fdb1, ka as _0x5b09cc, la as _0x359f21, na as _0x5abd6d, oa as _0x13e2ba, q as _0x39637b, r as _0xaa8661, s as _0x17b89c, t as _0x116f60, u as _0x11941d, v as _0xfd64c2, w as _0x4dad75, x as _0x183914, y as _0xad8861, z as _0x56122d } from "./c-XVFYWZC5.js?v=961d8a6";
import "./c-Z6SMJ3PX.js";
var Re = 3;
var S = (_0x40b759, _0x39380c) => ({
  order: _0x40b759.map(String),
  label: _0x39380c
});
var bt = {
  preset: S(_0x27f5de.map((_0x558a49, _0x3bafad) => _0x3bafad), _0x47f417 => _0x27f5de[_0x47f417].name),
  pose: S(_0x359f21, _0x2f1438 => _0x5b09cc[_0x2f1438].label),
  length: S(_0xaa8661, _0x1f159c => _0x39637b[_0x1f159c].label),
  cuff: S(_0x116f60, _0x18a8a6 => _0x17b89c[_0x18a8a6].label),
  garter: S(["0", "1"], _0x246d05 => _0x246d05 === "1" ? "吊带" : "不要吊带"),
  material: S(_0xfd64c2, _0x110e03 => _0x11941d[_0x110e03].label),
  denier: S(_0x4dad75, _0x309e7b => _0x309e7b + "D"),
  pattern: S(_0xad8861, _0x58d31c => _0x183914[_0x58d31c].label),
  color: S(_0x41d076, _0x166c30 => _0xecd295[_0x166c30].label),
  secret: S(_0x3a0ee3, _0x1f5271 => _0x1f5271 === "none" ? "不藏" : "藏" + _0x56122d[_0x1f5271].label),
  wetColor: S(_0x5abd6d.map(([_0x2005d0]) => _0x2005d0), _0x5d404b => _0x5abd6d.find(([_0x219ea0]) => _0x219ea0 === _0x5d404b)[1]),
  cut: S(_0x2ec9ed, _0x3d3875 => _0x10abcd[_0x3d3875].label + "内裤"),
  edge: S(_0x13e2ba.map(([_0x516700]) => _0x516700), _0x526cca => _0x13e2ba.find(([_0x3f82d0]) => _0x3f82d0 === _0x526cca)[1] + "边饰"),
  bow: S(["0", "1", "small"], _0x45d513 => ({
    0: "不要结饰",
    1: "蝴蝶结",
    small: "同色小结"
  })[_0x45d513]),
  belt: S(_0x560222, _0x2fec51 => _0x32d467[_0x2fec51].label + "腰带"),
  fabric: S(_0x96030f, _0x4f7a75 => _0x35ea2d[_0x4f7a75].label + "面料"),
  print: S(_0x575cb9, _0x363161 => _0x16d974[_0x363161].label + "印花"),
  scene: S(_0x51c36b, _0x5b5f54 => _0x1f7ab[_0x5b5f54].label),
  backdrop: S(_0x4ca1b6, _0x3fc8ad => _0x42fdb1[_0x3fc8ad].label + "底色")
};
var At = {
  random: "随机一套",
  customColor: "自选颜色",
  customBackdrop: "自选底色"
};
function R(_0x4bd2f3, _0x201388) {
  if (_0x4bd2f3 === "wetColor") {
    return _0x201388 || "";
  } else if (_0x4bd2f3 === "garter") {
    if (_0x201388 === true || _0x201388 === "1" || _0x201388 === 1) {
      return "1";
    } else {
      return "0";
    }
  } else if (_0x4bd2f3 === "bow") {
    if (_0x201388 === "small") {
      return "small";
    } else if (_0x201388 === true || _0x201388 === "1") {
      return "1";
    } else if (_0x201388 === false || _0x201388 === "0") {
      return "0";
    } else {
      return String(_0x201388);
    }
  } else if (_0x201388 == null) {
    return "";
  } else {
    return String(_0x201388);
  }
}
var $e = (_0x499ff7, _0x5cd1d2) => (_0x499ff7 === "color" || _0x499ff7 === "backdrop") && /^#/.test(String(_0x5cd1d2));
function I(_0x3a93d7, _0x984ef9) {
  if (At[_0x3a93d7]) {
    return false;
  }
  let _0x4211c7 = bt[_0x3a93d7];
  if (!_0x4211c7) {
    return true;
  }
  if ($e(_0x3a93d7, _0x984ef9)) {
    return false;
  }
  if (_0x4211c7.order.length <= Re) {
    return true;
  }
  let _0x1e49fe = _0x4211c7.order.indexOf(R(_0x3a93d7, _0x984ef9));
  return _0x1e49fe >= 0 && _0x1e49fe < Re;
}
function Z(_0x4e89de, _0x107e42) {
  if (At[_0x4e89de]) {
    return At[_0x4e89de];
  }
  if ($e(_0x4e89de, _0x107e42)) {
    if (_0x4e89de === "color") {
      return "自选颜色";
    } else {
      return "自选底色";
    }
  }
  let _0x2521ae = bt[_0x4e89de];
  try {
    return _0x2521ae && _0x2521ae.label(R(_0x4e89de, _0x107e42)) || String(_0x107e42);
  } catch {
    return String(_0x107e42);
  }
}
var V = _0x68e3aa => !_0x68e3aa.trimWaist && !_0x68e3aa.trimLeg ? "auto" : _0x68e3aa.trimLeg === "frill" ? "frill" : _0x68e3aa.trimWaist === "rib" ? "rib" : _0x68e3aa.trimLeg || _0x68e3aa.trimWaist;
var Dt = ["length", "cuff", "material", "denier", "pattern", "color", "secret", "wetColor"];
function Nt(_0x39c967, _0x12c807, _0x59d665) {
  for (let _0x4fcc68 of _0x39c967) {
    let _0x3b0480 = R(_0x4fcc68, _0x4fcc68 === "edge" ? V(_0x59d665) : _0x59d665[_0x4fcc68]);
    let _0x4f9ed5 = R(_0x4fcc68, _0x4fcc68 === "edge" ? V(_0x12c807) : _0x12c807[_0x4fcc68]);
    if (_0x3b0480 !== _0x4f9ed5 && !I(_0x4fcc68, _0x3b0480)) {
      return {
        key: _0x4fcc68,
        value: _0x3b0480,
        label: Z(_0x4fcc68, _0x3b0480)
      };
    }
  }
  return null;
}
var yt = (_0x394278, _0x564cee = document) => _0x564cee.querySelector(_0x394278);
var e = (_0xb76f4, _0x11ceb4 = {}, _0x5c606f = []) => {
  let _0x4570ef = document.createElement(_0xb76f4);
  for (let [_0x503b0f, _0x12a066] of Object.entries(_0x11ceb4)) {
    if (_0x12a066 != null && _0x12a066 !== false) {
      if (_0x503b0f === "text") {
        _0x4570ef.textContent = _0x12a066;
      } else if (_0x503b0f === "class") {
        _0x4570ef.className = _0x12a066;
      } else if (_0x503b0f === "html") {
        _0x4570ef.innerHTML = _0x12a066;
      } else if (_0x503b0f.startsWith("on")) {
        _0x4570ef.addEventListener(_0x503b0f.slice(2), _0x12a066);
      } else {
        _0x4570ef.setAttribute(_0x503b0f, _0x12a066 === true ? "" : _0x12a066);
      }
    }
  }
  for (let _0x50c4fe of [].concat(_0x5c606f)) {
    if (_0x50c4fe != null && _0x50c4fe !== false) {
      _0x4570ef.append(_0x50c4fe);
    }
  }
  return _0x4570ef;
};
var F = (_0x30e966, _0x2b3707 = "") => "<svg class=\"" + _0x2b3707 + "\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">" + _0x30e966 + "</svg>";
var P = {
  lock: F("<rect x=\"5.5\" y=\"10.6\" width=\"13\" height=\"9.4\" rx=\"2.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M8.6 10.6V8.2a3.4 3.4 0 0 1 6.8 0v2.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/>"),
  close: F("<path d=\"M7 7l10 10M17 7L7 17\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>"),
  person: F("<circle cx=\"12\" cy=\"8.4\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"/><path d=\"M5.2 19.2c1.1-3.5 3.7-5.3 6.8-5.3s5.7 1.8 6.8 5.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\"/>"),
  wish: F("<path d=\"M12 4.3l2.3 4.7 5.1.7-3.7 3.6.9 5.1L12 16l-4.6 2.4.9-5.1-3.7-3.6 5.1-.7z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/>"),
  eye: F("<path d=\"M2.8 12s3.4-6 9.2-6 9.2 6 9.2 6-3.4 6-9.2 6-9.2-6-9.2-6z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"12\" r=\"2.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"/>"),
  eyeOff: F("<path d=\"M2.8 12s3.4-6 9.2-6 9.2 6 9.2 6-3.4 6-9.2 6-9.2-6-9.2-6z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"12\" r=\"2.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"/><path d=\"M4.6 4.6l14.8 14.8\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\"/>"),
  check: F("<path d=\"M6.5 12.6l3.6 3.6 7.4-8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"),
  clock: F("<circle cx=\"12\" cy=\"12\" r=\"8.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"/><path d=\"M12 7.4V12l3.1 2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"),
  thumb: F("<path d=\"M7.6 10.6v8.6H5a1 1 0 0 1-1-1v-6.6a1 1 0 0 1 1-1zM7.6 10.6l3.2-5.8a1.7 1.7 0 0 1 3.1 1.3l-.8 3.4h5a2 2 0 0 1 2 2.3l-1 5.8a2 2 0 0 1-2 1.6H7.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/>"),
  telegram: F("<path d=\"M20.7 4.4 3.9 10.9c-.9.3-.9 1.5.1 1.7l4.2 1.2 1.6 5c.2.7 1.1.9 1.6.3l2.2-2.3 4.2 3.1c.6.4 1.4.1 1.6-.6l2.4-13.3c.2-.9-.7-1.5-1.1-1.6zM9.6 13.5l8.2-5.1-6.7 6.3-.2 2.7-1.3-3.9z\" fill=\"currentColor\"/>")
};
var G = {
  get(_0x4e0111) {
    try {
      return localStorage.getItem(_0x4e0111);
    } catch {
      return null;
    }
  },
  set(_0x4dc882, _0x4f452a) {
    try {
      localStorage.setItem(_0x4dc882, _0x4f452a);
    } catch {}
  },
  del(_0x350f72) {
    try {
      localStorage.removeItem(_0x350f72);
    } catch {}
  }
};
var Wt = "yusi.ref";
function Ae() {
  try {
    let _0xd7121e = JSON.parse(G.get(Wt) || "null");
    if (_0xd7121e && _0xd7121e.code && Number(_0xd7121e.at) > Date.now()) {
      return String(_0xd7121e.code);
    } else {
      return "";
    }
  } catch {
    return "";
  }
}
(function () {
  try {
    let _0x1b86a2 = (new URLSearchParams(location.search).get("ref") || "").trim().toUpperCase();
    if (/^[A-Z0-9]{4,16}$/.test(_0x1b86a2)) {
      G.set(Wt, JSON.stringify({
        code: _0x1b86a2,
        at: Date.now() + 2592000000
      }));
    }
  } catch {}
})();
var p = null;
var c = {
  known: false,
  user: null,
  member: null,
  free: null,
  now: 0,
  resetAt: 0,
  at: 0
};
var g = () => !!c.member && !!c.member.active;
var qt = null;
var vt = false;
function Ve() {
  let _0x52a7e2 = screen;
  let _0x2acafd = Math.max(_0x52a7e2.width, _0x52a7e2.height);
  let _0x5383ab = Math.min(_0x52a7e2.width, _0x52a7e2.height);
  let _0x1f2369 = navigator.userAgent;
  let _0x468d0b = /Android/i.test(_0x1f2369) ? "android" : /iPhone|iPad|iPod/.test(_0x1f2369) || /Macintosh/.test(_0x1f2369) && navigator.maxTouchPoints > 1 ? "ios" : /Macintosh|Mac OS/.test(_0x1f2369) ? "mac" : /Windows/.test(_0x1f2369) ? "win" : /CrOS/.test(_0x1f2369) ? "cros" : /Linux/.test(_0x1f2369) ? "linux" : "other";
  let _0x48828b = new Date().getTimezoneOffset();
  let _0x3c8d2d = (() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    } catch {
      return "";
    }
  })();
  return [_0x2acafd + "x" + _0x5383ab, Math.round(window.devicePixelRatio || 1), _0x52a7e2.colorDepth || 0, navigator.hardwareConcurrency || 0, navigator.maxTouchPoints || 0, _0x48828b, _0x3c8d2d, _0x468d0b].join("|");
}
var Ze = Ve();
var De = "yusi.vid";
async function v(_0x358b50, _0x4596bc, _0x5df0dc, _0x312112 = {}) {
  let _0x18c264 = new AbortController();
  let _0x29cc76 = setTimeout(() => _0x18c264.abort(), _0x312112.timeout || 12000);
  try {
    let _0x4ed5a7 = {
      method: _0x358b50,
      credentials: "same-origin",
      signal: _0x18c264.signal,
      keepalive: !!_0x312112.keepalive,
      headers: {}
    };
    if (_0x358b50 === "POST") {
      _0x4ed5a7.headers["Content-Type"] = "application/json";
      _0x4ed5a7.body = JSON.stringify({
        fp: Ze,
        vid: G.get(De) || "",
        ...(_0x5df0dc || {})
      });
    }
    let _0x317e91 = await fetch(_0x4596bc, _0x4ed5a7);
    let _0x31c79e = null;
    try {
      _0x31c79e = await _0x317e91.json();
    } catch {}
    if (_0x317e91.status < 500 && _0x31c79e && typeof _0x31c79e == "object") {
      Ls();
    }
    if (_0x31c79e && _0x31c79e.vid) {
      G.set(De, _0x31c79e.vid);
    }
    if (_0x31c79e && "free" in _0x31c79e && "member" in _0x31c79e) {
      ts(_0x31c79e);
    }
    return {
      status: _0x31c79e ? _0x317e91.status : 0,
      data: _0x31c79e || {}
    };
  } catch {
    return {
      status: 0,
      data: {}
    };
  } finally {
    clearTimeout(_0x29cc76);
  }
}
function ts(_0x10a225) {
  let _0x18a545 = g();
  c.known = true;
  c.user = _0x10a225.user || null;
  c.member = _0x10a225.member || null;
  c.free = _0x10a225.free || null;
  c.now = _0x10a225.now || Date.now();
  c.resetAt = _0x10a225.resetAt || 0;
  c.at = performance.now();
  document.body.classList.toggle("m-member", g());
  document.body.classList.toggle("m-signed", !!c.user);
  if (g() && !_0x18a545) {
    es();
  }
  ee();
}
function es() {
  if (qt && vt) {
    vt = false;
    p.applyLook(qt);
  }
  A("lock");
}
var Ne = () => e("i", {
  class: "m-lk",
  "aria-hidden": "true",
  html: P.lock
});
var _e = () => e("span", {
  class: "m-badge",
  "aria-hidden": "true",
  html: P.lock
});
function ss() {
  for (let _0xfd785d of [yt("#materials"), yt("#scenes")]) {
    if (_0xfd785d) {
      for (let _0x2223df of _0xfd785d.querySelectorAll("[data-key]")) {
        let _0x9ac324 = _0x2223df.dataset.key;
        if (bt[_0x9ac324]) {
          for (let _0x36da79 of _0x2223df.querySelectorAll("button[data-v]")) {
            if (!I(_0x9ac324, _0x36da79.dataset.v)) {
              _0x36da79.classList.add("m-locked");
              _0x36da79.append(_0x36da79.classList.contains("card") || _0x36da79.classList.contains("swatch") ? _e() : Ne());
              _0x36da79.title = (_0x36da79.title ? _0x36da79.title + " · " : "") + "会员专享";
            }
          }
        }
      }
      for (let _0x4d074c of _0xfd785d.querySelectorAll(".swatch.custom")) {
        let _0x22fa47 = _0xfd785d.id === "scenes" ? "customBackdrop" : "customColor";
        _0x4d074c.classList.add("m-locked");
        _0x4d074c.append(_e());
        _0x4d074c.addEventListener("click", _0x1fe773 => {
          if (!g()) {
            _0x1fe773.preventDefault();
            _0x1fe773.stopPropagation();
            Et({
              key: _0x22fa47,
              label: Z(_0x22fa47)
            });
          }
        }, true);
      }
    }
  }
  let _0x11583a = yt("#randomBtn");
  if (_0x11583a) {
    _0x11583a.classList.add("m-locked");
    _0x11583a.append(Ne());
  }
}
function ns(_0x3d7cd5, _0x28eb90) {
  let _0x3fb4f0 = (_0x183bd7, _0x3074a0, _0x1b6d04) => R(_0x183bd7, _0x3074a0) === R(_0x183bd7, _0x1b6d04) || I(_0x183bd7, _0x3074a0) ? null : {
    key: _0x183bd7,
    value: _0x3074a0,
    label: Z(_0x183bd7, _0x3074a0)
  };
  switch (_0x3d7cd5) {
    case "pose":
      return _0x3fb4f0("pose", _0x28eb90, p.body.name);
    case "preset":
    case "peek":
      if (I("preset", _0x28eb90)) {
        return null;
      } else {
        return {
          key: "preset",
          value: _0x28eb90,
          label: Z("preset", _0x28eb90)
        };
      }
    case "scene":
      return _0x3fb4f0("scene", _0x28eb90, p.state.scene);
    case "backdrop":
      return _0x3fb4f0("backdrop", _0x28eb90, p.state.backdrop);
    case "random":
      return {
        key: "random",
        label: Z("random")
      };
    case "wear":
      {
        let _0x1a784f = p.body.solo ? -1 : p.outfit.target;
        for (let _0x5cad88 of _0x1a784f === 0 || _0x1a784f === 1 ? [_0x1a784f] : [0, 1]) {
          let _0x876941 = p.outfit.legs[_0x5cad88];
          let _0x5e1d27 = Nt(Dt, _0x876941, _0x57d522({
            ..._0x876941,
            ..._0x28eb90
          }));
          if (_0x5e1d27) {
            return _0x5e1d27;
          }
        }
        return null;
      }
    case "panty":
      {
        let _0x2dadb7 = p.outfit.panty;
        return Nt(["cut", "edge", "fabric", "print", "color"], _0x2dadb7, _0x5711e3({
          ..._0x2dadb7,
          ..._0x28eb90
        }));
      }
  }
  return null;
}
function as(_0x1d8649, _0x547e69) {
  if (g()) {
    return true;
  }
  if (N && _0x1d8649 !== "peek") {
    Ht(false);
  }
  let _0x116ba7 = ns(_0x1d8649, _0x547e69);
  if (_0x116ba7) {
    if (_0x1d8649 !== "peek") {
      Et({
        ..._0x116ba7,
        kind: _0x1d8649,
        what: _0x547e69
      });
    }
    return false;
  } else {
    return true;
  }
}
var os = (_0x4671a8, _0x6cad77) => JSON.stringify(_0x57d522(_0x4671a8)) === JSON.stringify(_0x57d522(_0x6cad77));
var rs = (_0x16042c, _0x4a9e1d) => JSON.stringify(_0x5711e3(_0x16042c)) === JSON.stringify(_0x5711e3(_0x4a9e1d));
function is(_0x45fc75) {
  return p.PRESETS.some((_0x246809, _0x5d6a30) => I("preset", _0x5d6a30) && (_0x246809.legs || [_0x246809.both, _0x246809.both]).every((_0x2355d4, _0x4812aa) => os(_0x2355d4, _0x45fc75.legs[_0x4812aa])) && rs(_0x246809.panty || {}, _0x45fc75.panty));
}
function ls(_0x16c48b) {
  if (N) {
    Ht(false);
  }
  qt = _0x16c48b;
  vt = false;
  if (g()) {
    p.applyLook(_0x16c48b);
    return;
  }
  let _0x5205ce = p.currentLook();
  let _0x35f688 = false;
  let _0x4bb674 = {
    legs: _0x16c48b.legs,
    panty: _0x16c48b.panty
  };
  if (!is(_0x16c48b)) {
    _0x4bb674.legs = _0x16c48b.legs.map((_0x3e5e6d, _0x32e304) => {
      let _0x568695 = {
        ..._0x3e5e6d
      };
      for (let _0x3cee1f of Dt) {
        if (R(_0x3cee1f, _0x3e5e6d[_0x3cee1f]) !== R(_0x3cee1f, _0x5205ce.legs[_0x32e304][_0x3cee1f]) && !I(_0x3cee1f, _0x3e5e6d[_0x3cee1f])) {
          _0x568695[_0x3cee1f] = _0x5205ce.legs[_0x32e304][_0x3cee1f];
          _0x35f688 = true;
        }
      }
      return _0x568695;
    });
    let _0x2ddc0c = {
      ..._0x16c48b.panty
    };
    for (let _0x4bb7d9 of ["cut", "fabric", "print", "color"]) {
      if (R(_0x4bb7d9, _0x2ddc0c[_0x4bb7d9]) !== R(_0x4bb7d9, _0x5205ce.panty[_0x4bb7d9]) && !I(_0x4bb7d9, _0x2ddc0c[_0x4bb7d9])) {
        _0x2ddc0c[_0x4bb7d9] = _0x5205ce.panty[_0x4bb7d9];
        _0x35f688 = true;
      }
    }
    if (V(_0x2ddc0c) !== V(_0x5205ce.panty) && !I("edge", V(_0x2ddc0c))) {
      _0x2ddc0c.trimWaist = _0x5205ce.panty.trimWaist;
      _0x2ddc0c.trimLeg = _0x5205ce.panty.trimLeg;
      _0x35f688 = true;
    }
    _0x4bb674.panty = _0x2ddc0c;
  }
  for (let _0x13a76e of ["pose", "scene", "backdrop"]) {
    if (_0x16c48b[_0x13a76e]) {
      if (R(_0x13a76e, _0x16c48b[_0x13a76e]) === R(_0x13a76e, _0x5205ce[_0x13a76e]) || I(_0x13a76e, _0x16c48b[_0x13a76e])) {
        _0x4bb674[_0x13a76e] = _0x16c48b[_0x13a76e];
      } else {
        _0x35f688 = true;
      }
    }
  }
  p.applyLook(_0x4bb674);
  vt = _0x35f688;
  if (_0x35f688) {
    p.showHint("链接里有几样是会员专享，先换上了其余的", 4600);
  }
}
var D = null;
var lt = null;
var wt = "";
var et = null;
function cs() {
  D = e("div", {
    id: "mLayer",
    class: "m-layer",
    hidden: true
  });
  let _0x2f1f3a = e("div", {
    class: "m-scrim",
    onclick: () => A()
  });
  lt = e("section", {
    class: "m-sheet",
    role: "dialog",
    "aria-modal": "true"
  });
  D.append(_0x2f1f3a, lt);
  document.body.append(D);
  addEventListener("keydown", _0x429145 => {
    if (_0x429145.key === "Escape" && !D.hidden) {
      _0x429145.stopPropagation();
      A();
    }
  }, true);
}
function E(_0x39a5e6, _0x29307c, _0x4f58fb, {
  onClose: _0x426cac = null,
  wide: _0x130d55 = false
} = {}) {
  if (et) {
    let _0x2c1ce1 = et;
    et = null;
    _0x2c1ce1();
  }
  wt = _0x39a5e6;
  et = _0x426cac;
  lt.className = "m-sheet m-" + _0x39a5e6 + (_0x130d55 ? " m-wide" : "");
  lt.setAttribute("aria-label", _0x29307c);
  lt.replaceChildren(e("button", {
    class: "m-close",
    "aria-label": "关闭",
    html: P.close,
    onclick: () => A()
  }), ...[].concat(_0x4f58fb));
  D.hidden = false;
  document.body.classList.add("m-sheet-open");
  requestAnimationFrame(() => D.classList.add("show"));
}
function A(_0x51cedb) {
  if (!D || D.hidden || _0x51cedb && _0x51cedb !== wt) {
    return;
  }
  D.classList.remove("show");
  D.hidden = true;
  document.body.classList.remove("m-sheet-open");
  let _0x3e994 = et;
  et = null;
  wt = "";
  if (_0x3e994) {
    _0x3e994();
  }
}
var b = (_0x120097, _0x152045, _0x38093a = "m-btn") => e("button", {
  class: _0x38093a,
  type: "button",
  text: _0x120097,
  onclick: _0x152045
});
var nt = () => g() ? A() : w();
function Et(_0x4c89ce) {
  let _0x2d5256 = !!c.user;
  let _0x6f18b1 = !!_0x4c89ce.kind && !g();
  let _0x33586d = Bt - Yt();
  E("lock", "会员专享", [e("div", {
    class: "m-seal",
    html: P.lock
  }), e("h2", {
    class: "m-title",
    text: "「" + _0x4c89ce.label + "」是会员专享"
  }), e("p", {
    class: "m-lead",
    text: "会员可以用全部套装、姿势、款式和场景，每天不限时长。"
  }), e("div", {
    class: "m-actions"
  }, [b(_0x2d5256 ? "开通会员" : "登录 / 注册", () => _0x2d5256 ? w() : T("register", nt), "m-btn primary"), Ke(_0x4c89ce) ? b("试穿 " + Fe + " 秒", () => us(_0x4c89ce), "m-btn m-try") : null]), _0x6f18b1 && !Ot() ? e("p", {
    class: "m-note center",
    text: _0x33586d > 0 ? "今天还能试穿 " + _0x33586d + " 次" : "今天的 " + Bt + " 次试穿用完了"
  }) : null]);
}
var Fe = 15;
var Bt = 3;
var ze = "yusi.trials";
var N = null;
var ut = null;
var kt = {
  day: "",
  n: 0
};
var Ue = () => new Date(Date.now() + 28800000).toISOString().slice(0, 10);
function Yt() {
  let _0x537bc2 = kt;
  try {
    _0x537bc2 = JSON.parse(G.get(ze) || "null") || kt;
  } catch {}
  if (_0x537bc2.day === Ue()) {
    return _0x537bc2.n;
  } else {
    return 0;
  }
}
function ds() {
  kt = {
    day: Ue(),
    n: Yt() + 1
  };
  G.set(ze, JSON.stringify(kt));
}
var Ke = _0x38aa65 => !!_0x38aa65.kind && _0x38aa65.kind !== "peek" && !g() && !Ot() && !H && Yt() < Bt;
var je = () => {
  if (p.wardrobe) {
    p.wardrobe.sync();
  }
  if (p.scenePicker) {
    p.scenePicker.sync();
  }
};
function us(_0x13536d) {
  if (!Ke(_0x13536d)) {
    return;
  }
  A();
  let _0x3f7f0f = p.currentLook();
  let _0x7dc657 = {
    pose: _0x3f7f0f.pose,
    scene: _0x3f7f0f.scene,
    backdrop: _0x3f7f0f.backdrop,
    legs: _0x3f7f0f.legs.map(_0x24259f => ({
      ..._0x24259f
    })),
    panty: {
      ..._0x3f7f0f.panty
    }
  };
  ds();
  let {
    kind: _0x1f6646,
    what: _0x22cf5b
  } = _0x13536d;
  if (_0x1f6646 === "pose") {
    p.setPose(_0x22cf5b);
  } else if (_0x1f6646 === "preset") {
    p.wearPreset(p.PRESETS[_0x22cf5b]);
  } else if (_0x1f6646 === "scene") {
    p.setScene(_0x22cf5b);
  } else if (_0x1f6646 === "backdrop") {
    p.setBackdrop(_0x22cf5b);
  } else if (_0x1f6646 === "wear") {
    p.wear(_0x22cf5b);
  } else if (_0x1f6646 === "panty") {
    p.wearPanty(_0x22cf5b);
  } else if (_0x1f6646 === "random") {
    p.wearRandom();
  }
  je();
  N = {
    hit: _0x13536d,
    prev: _0x7dc657,
    until: performance.now() + Fe * 1000,
    timer: setInterval(qe, 250)
  };
  qe();
}
function qe() {
  if (!N) {
    return;
  }
  let _0x4ea593 = (N.until - performance.now()) / 1000;
  if (_0x4ea593 <= 0 || H || g()) {
    Ht(_0x4ea593 <= 0 && !H && !g());
    return;
  }
  ut.hidden = false;
  ut.textContent = "试穿中 " + Math.ceil(_0x4ea593) + " 秒";
}
function Ht(_0x1b6049) {
  if (!N) {
    return;
  }
  let {
    prev: _0x2da341,
    hit: _0x2f4e41
  } = N;
  clearInterval(N.timer);
  N = null;
  ut.hidden = true;
  if (!g()) {
    let _0x1c6c52 = p.currentLook();
    if (_0x1c6c52.pose !== _0x2da341.pose) {
      p.setPose(_0x2da341.pose);
    }
    if (_0x1c6c52.scene !== _0x2da341.scene) {
      p.setScene(_0x2da341.scene);
    }
    if (_0x1c6c52.backdrop !== _0x2da341.backdrop) {
      p.setBackdrop(_0x2da341.backdrop);
    }
    if (JSON.stringify(_0x1c6c52.legs) !== JSON.stringify(_0x2da341.legs) || JSON.stringify(_0x1c6c52.panty) !== JSON.stringify(_0x2da341.panty)) {
      p.wearPreset({
        legs: _0x2da341.legs,
        panty: _0x2da341.panty
      });
    }
    je();
  }
  if (_0x1b6049) {
    Et(_0x2f4e41);
  }
}
var _ = (_0x597b98, _0x10c337, _0x15dcf5 = null) => e("label", {
  class: "m-field"
}, [e("span", {
  class: "m-label",
  text: _0x597b98
}), e("span", {
  class: "m-input"
}, [_0x10c337, _0x15dcf5])]);
function It(_0x1e9b82) {
  let _0x45076d = e("input", {
    type: "password",
    autocomplete: _0x1e9b82,
    maxlength: "64",
    spellcheck: "false",
    autocapitalize: "off",
    required: true
  });
  let _0x11442c = e("button", {
    type: "button",
    class: "m-eye",
    "aria-label": "显示密码",
    "aria-pressed": "false",
    html: P.eye
  });
  _0x11442c.onclick = () => {
    let _0x28853b = _0x45076d.type === "password";
    _0x45076d.type = _0x28853b ? "text" : "password";
    _0x11442c.setAttribute("aria-pressed", String(_0x28853b));
    _0x11442c.setAttribute("aria-label", _0x28853b ? "隐藏密码" : "显示密码");
    _0x11442c.innerHTML = _0x28853b ? P.eyeOff : P.eye;
  };
  return {
    input: _0x45076d,
    eye: _0x11442c
  };
}
function T(_0x5821a4 = "register", _0xa6b6ad = nt) {
  let _0x4e210d = e("div", {
    class: "m-seg",
    role: "tablist"
  });
  let _0x3b2c98 = e("input", {
    type: "text",
    autocomplete: "username",
    maxlength: "16",
    spellcheck: "false",
    autocapitalize: "off",
    required: true,
    placeholder: "2 到 16 个字"
  });
  let _0x4314b4 = It(_0x5821a4 === "register" ? "new-password" : "current-password");
  let _0xd09e84 = e("div", {
    class: "m-status",
    "aria-live": "polite"
  });
  let _0x30bdc0 = e("div", {
    class: "m-error",
    role: "alert"
  });
  let _0x228105 = e("p", {
    class: "m-note",
    text: "暂时没有找回密码的功能，请记好密码"
  });
  let _0x2af45c = e("button", {
    class: "m-btn primary",
    type: "submit"
  });
  let _0x2e6d94 = e("form", {
    class: "m-form",
    novalidate: true
  }, [_("账号名", _0x3b2c98), _0xd09e84, _("密码", _0x4314b4.input, _0x4314b4.eye), _0x228105, _0x30bdc0, e("div", {
    class: "m-actions"
  }, [_0x2af45c])]);
  let _0x1bd195 = 0;
  let _0x1b8d81 = 0;
  let _0x4d8087 = _0x6da582 => {
    _0xd09e84.replaceChildren();
    _0xd09e84.className = "m-status";
    if (_0x6da582) {
      if (_0x6da582.free) {
        _0xd09e84.classList.add("ok");
        _0xd09e84.textContent = "这个名字可以用";
        return;
      }
      _0xd09e84.classList.add("bad");
      _0xd09e84.append(e("span", {
        text: _0x6da582.msg || "这个名字不能用"
      }));
      if (_0x6da582.suggest && _0x6da582.suggest.length) {
        _0xd09e84.append(e("span", {
          class: "m-suggest"
        }, _0x6da582.suggest.map(_0x26ec40 => e("button", {
          type: "button",
          class: "m-chip",
          text: _0x26ec40,
          onclick: () => {
            _0x3b2c98.value = _0x26ec40;
            _0x4d8087({
              free: true
            });
            _0x4314b4.input.focus();
          }
        }))));
      }
    }
  };
  _0x3b2c98.addEventListener("input", () => {
    _0x30bdc0.textContent = "";
    if (_0x5821a4 !== "register") {
      return;
    }
    clearTimeout(_0x1b8d81);
    let _0x50ff49 = _0x3b2c98.value.trim();
    let _0x4bfe02 = ++_0x1bd195;
    if ([..._0x50ff49].length < 2) {
      _0x4d8087(null);
      return;
    }
    _0x1b8d81 = setTimeout(async () => {
      let _0x59ef2b = await v("GET", "/api/name?n=" + encodeURIComponent(_0x50ff49));
      if (_0x4bfe02 === _0x1bd195 && _0x59ef2b.status === 200) {
        _0x4d8087(_0x59ef2b.data);
      }
    }, 350);
  });
  let _0x5d89b0 = _0x263794 => {
    _0x5821a4 = _0x263794;
    for (let _0x5544fb of _0x4e210d.children) {
      let _0x35cdc6 = _0x5544fb.dataset.m === _0x263794;
      _0x5544fb.classList.toggle("on", _0x35cdc6);
      _0x5544fb.setAttribute("aria-selected", String(_0x35cdc6));
    }
    _0x2af45c.textContent = _0x263794 === "register" ? "注册" : "登录";
    _0x228105.hidden = _0x263794 !== "register";
    _0xd09e84.hidden = _0x263794 !== "register";
    _0x4314b4.input.autocomplete = _0x263794 === "register" ? "new-password" : "current-password";
    _0x3b2c98.placeholder = _0x263794 === "register" ? "2 到 16 个字" : "";
    _0x4d8087(null);
    _0x30bdc0.textContent = "";
    if (_0x263794 === "register" && _0x3b2c98.value.trim()) {
      _0x3b2c98.dispatchEvent(new Event("input"));
    }
  };
  for (let [_0x49be3d, _0x41a880] of [["register", "注册"], ["login", "登录"]]) {
    _0x4e210d.append(e("button", {
      type: "button",
      role: "tab",
      "data-m": _0x49be3d,
      text: _0x41a880,
      onclick: () => _0x5d89b0(_0x49be3d)
    }));
  }
  _0x2e6d94.addEventListener("submit", async _0x2cd94c => {
    _0x2cd94c.preventDefault();
    _0x30bdc0.textContent = "";
    if ([..._0x3b2c98.value.trim()].length < 2) {
      _0x30bdc0.textContent = "请输入账号名";
      return;
    }
    if (_0x4314b4.input.value.length < 6) {
      _0x30bdc0.textContent = "密码要 6 到 64 位";
      return;
    }
    _0x2af45c.disabled = true;
    let _0x5914a0 = await v("POST", _0x5821a4 === "register" ? "/api/register" : "/api/login", {
      name: _0x3b2c98.value.trim(),
      password: _0x4314b4.input.value,
      ...(_0x5821a4 === "register" && Ae() ? {
        ref: Ae()
      } : {})
    });
    _0x2af45c.disabled = false;
    if (_0x5914a0.status === 200 && _0x5914a0.data.user) {
      c.user = _0x5914a0.data.user;
      if (_0x5821a4 === "register") {
        G.del(Wt);
      }
      document.body.classList.add("m-signed");
      _0xa6b6ad();
      v("POST", "/api/state");
      return;
    }
    if (_0x5914a0.status === 409 && _0x5914a0.data.error === "taken") {
      _0x4d8087({
        free: false,
        msg: _0x5914a0.data.msg,
        suggest: _0x5914a0.data.suggest
      });
      return;
    }
    _0x30bdc0.textContent = _0x5914a0.status === 0 ? "连不上服务器，请稍后再试" : _0x5914a0.data.msg || "没有成功，请再试一次";
  });
  E("auth", _0x5821a4 === "register" ? "注册" : "登录", [e("h2", {
    class: "m-title",
    text: "雨丝会员"
  }), _0x4e210d, _0x2e6d94]);
  _0x5d89b0(_0x5821a4);
  if (matchMedia("(pointer: fine)").matches) {
    _0x3b2c98.focus();
  }
}
var rt = null;
var J = {
  online: false,
  code: false
};
var mt = "";
var pt = false;
var Je = "2293696143";
var tt = "online";
async function Ft() {
  if (!rt) {
    await Qe();
  }
  if (pt) {
    Xt();
    return;
  }
  if (!mt) {
    $("购买页面还没接好", "卡密商店开好后，点「去购买」就会跳转到购买页面。");
    return;
  }
  let _0x32439c = window.open(mt, "_blank");
  if (!_0x32439c) {
    $("新窗口被挡住了", "请允许本站打开新窗口后再点一次。");
    return;
  }
  _0x32439c.opener = null;
}
async function Qe() {
  if (rt) {
    return rt;
  }
  let _0x54123b = await v("GET", "/api/plans");
  if (_0x54123b.status === 200 && _0x54123b.data.plans) {
    rt = _0x54123b.data.plans;
    J = _0x54123b.data.methods || {
      online: false
    };
    mt = _0x54123b.data.buyUrl || "";
    pt = !!_0x54123b.data.shop;
    Je = _0x54123b.data.qq || "2293696143";
  }
  return rt;
}
function ms() {
  if (!c.user) {
    return "登录后可以开通会员";
  }
  let _0x5b030f = c.member;
  if (_0x5b030f && _0x5b030f.lifetime) {
    return "永久会员";
  } else if (_0x5b030f && _0x5b030f.active) {
    return "会员有效期至 " + _0x5b030f.untilText;
  } else if (_0x5b030f && _0x5b030f.ever) {
    return "会员已到期";
  } else {
    return "还不是会员";
  }
}
async function w() {
  if (!c.user) {
    T("login", nt);
    return;
  }
  let _0x1192bb = await Qe();
  let _0x3c99c3 = !!c.user;
  let _0xa4158d = g();
  let _0x1cfe81 = !!c.member && !!c.member.lifetime;
  let _0x1194c1 = e("div", {
    class: "m-who"
  }, [e("div", {
    class: "m-avatar",
    "aria-hidden": "true",
    html: P.person
  }), e("div", {
    class: "m-who-text"
  }, [e("div", {
    class: "m-name"
  }, [e("span", {
    text: _0x3c99c3 ? c.user.name : "还没有登录"
  }), _0xa4158d ? e("span", {
    class: "m-badge-member",
    text: "会员"
  }) : null]), e("div", {
    class: "m-state",
    text: ms()
  })])]);
  let _0x1dbb17 = (_0x1192bb || []).map(_0x204210 => e("button", {
    type: "button",
    class: "m-plan" + (_0x204210.recommend ? " rec" : ""),
    disabled: _0x1cfe81 || undefined,
    "data-plan": _0x204210.id,
    onclick: () => _0x3c99c3 ? Be(_0x204210) : T("register", () => g() ? w() : Be(_0x204210))
  }, [e("span", {
    class: "m-plan-name"
  }, [e("b", {
    text: _0x204210.name
  }), _0x204210.recommend ? e("span", {
    class: "m-rec",
    text: "推荐"
  }) : null]), e("span", {
    class: "m-plan-span",
    text: _0x204210.span
  }), e("span", {
    class: "m-plan-price",
    text: _0x204210.price
  })]));
  let _0x31d300 = [_0x1194c1, e("h3", {
    class: "m-sub",
    text: _0x1cfe81 ? "你已经是永久会员" : _0xa4158d ? "续费会员" : "开通会员"
  }), e("p", {
    class: "m-lead left",
    text: _0x1cfe81 ? "全部套装、姿势、款式和场景，一直都能用，不用再续费。" : "全部套装、姿势、款式和场景都能用，每天不限时长。" + (_0xa4158d ? "续费从现在的到期时间往后加。" : "")
  })];
  let _0x3c63c5 = !!J.online;
  let _0x2a3002 = !!pt;
  let _0x49ae5f = !_0x3c63c5 && J.code;
  if (!_0x1cfe81 && _0x49ae5f) {
    _0x31d300.push(_0x3c99c3 ? Ut(() => W()).form : e("div", {
      class: "m-actions"
    }, [b("登录后兑换", () => T("register", () => w()), "m-btn primary")]));
    if (_0x2a3002 || mt) {
      _0x31d300.push(e("p", {
        class: "m-note center",
        text: _0x2a3002 ? "还没有兑换码？点下面选一种卡密，付款后马上给你。" : "还没有兑换码？点下面的「去购买」到卡密商店买一个。"
      }));
      _0x31d300.push(e("div", {
        class: "m-actions"
      }, [b("去购买兑换码", Ft, "m-btn quiet")]));
    }
  } else if (!_0x1cfe81) {
    let _0x34b2af = _0x3c63c5 && _0x2a3002;
    if (_0x34b2af) {
      _0x31d300.push(e("div", {
        class: "m-seg m-tabs"
      }, [e("button", {
        type: "button",
        class: tt === "online" ? "on" : "",
        text: "在线支付",
        onclick: () => {
          tt = "online";
          w();
        }
      }), e("button", {
        type: "button",
        class: tt === "shop" ? "on" : "",
        text: "卡密支付",
        onclick: () => {
          tt = "shop";
          w();
        }
      })]));
    }
    if (_0x3c63c5 && (!_0x34b2af || tt !== "shop")) {
      _0x31d300.push(_0x1192bb ? e("div", {
        class: "m-plans"
      }, _0x1dbb17) : e("p", {
        class: "m-error",
        text: "会员价格没有取到，请稍后再试"
      }));
      if (!_0x3c99c3) {
        _0x31d300.push(e("div", {
          class: "m-actions"
        }, [b("登录后开通", () => T("register", () => g() ? A() : w()), "m-btn primary")]));
      }
      if (J.code) {
        _0x31d300.push(e("p", {
          class: "m-note center",
          text: "也可以用兑换码开通：点下面的「用兑换码开通」。"
        }));
      }
    } else if (_0x2a3002 && (!_0x34b2af || tt === "shop")) {
      if (_0x3c99c3) {
        _0x31d300.push(Ut(() => W()).form);
        _0x31d300.push(e("p", {
          class: "m-note center",
          text: "还没有卡密？付款后马上出码，也可以在「我的卡密」里找回。"
        }));
        _0x31d300.push(e("div", {
          class: "m-actions"
        }, [b("购买卡密", Ft, "m-btn quiet")]));
      } else {
        _0x31d300.push(e("div", {
          class: "m-actions"
        }, [b("登录后兑换或购买", () => T("register", () => w()), "m-btn primary")]));
      }
    } else {
      _0x31d300.push(e("p", {
        class: "m-lead",
        text: "支付还没有开通，请稍后再来。"
      }));
    }
  }
  _0x31d300.push(e("nav", {
    class: "m-links"
  }, [e("button", {
    type: "button",
    text: "联系客服",
    onclick: () => vs()
  }), _0x3c99c3 ? e("button", {
    type: "button",
    text: "邀请有礼",
    onclick: () => xt()
  }) : null, _0x3c99c3 && pt ? e("button", {
    type: "button",
    text: "我的卡密",
    onclick: () => Ge()
  }) : null, !_0x1cfe81 && _0x3c63c5 && J.code ? e("button", {
    type: "button",
    text: "用兑换码开通",
    onclick: () => Tt()
  }) : null, _0x3c99c3 ? e("button", {
    type: "button",
    text: "修改密码",
    onclick: () => xs()
  }) : null, _0x3c99c3 ? e("button", {
    type: "button",
    text: "退出登录",
    onclick: async () => {
      await v("POST", "/api/logout");
      w();
    }
  }) : null]));
  E("member", "会员主页", _0x31d300);
}
async function Be(_0x174b2c) {
  if (!J.online) {
    if (J.code) {
      Tt();
    } else {
      $("支付还没有开通", "请稍后再来");
    }
    return;
  }
  let _0x5ad62c = await v("POST", "/api/order", {
    plan: _0x174b2c.id,
    provider: "online"
  });
  if (_0x5ad62c.status === 409 && _0x5ad62c.data.error === "code_only") {
    Tt();
    return;
  }
  if (_0x5ad62c.status !== 200) {
    $("没有下单成功", _0x5ad62c.status === 0 ? "连不上服务器，请稍后再试" : _0x5ad62c.data.msg || "请稍后再试");
    return;
  }
  let _0x21a63c = _0x5ad62c.data.order;
  if (_0x5ad62c.data.pay && _0x5ad62c.data.pay.kind === "redirect" && _0x5ad62c.data.pay.url) {
    fs(_0x21a63c, _0x5ad62c.data.pay.url);
    return;
  }
  $("支付还没有开通", "请稍后再来");
}
var zt = "yusi.pendingOrder";
var ps = () => {
  try {
    return sessionStorage.getItem(zt) || "";
  } catch {
    return "";
  }
};
function St(_0x1d6d15) {
  try {
    if (_0x1d6d15) {
      sessionStorage.setItem(zt, _0x1d6d15);
    } else {
      sessionStorage.removeItem(zt);
    }
  } catch {}
}
function fs(_0x2686f0, _0x285aba) {
  St(_0x2686f0.id);
  let _0x3ce274 = e("div", {
    class: "m-error",
    role: "alert"
  });
  let _0x571989 = b("我已完成支付", async () => {
    _0x571989.disabled = true;
    let _0x31d251 = await v("POST", "/api/order/status", {
      order: _0x2686f0.id
    });
    _0x571989.disabled = false;
    if (_0x31d251.status === 200 && _0x31d251.data.order && _0x31d251.data.order.status === "paid") {
      St("");
      W();
      return;
    }
    _0x3ce274.textContent = _0x31d251.status === 0 ? "连不上服务器，请稍后再试" : "还没有收到付款结果。付好了就等几秒再点一次。";
  }, "m-btn");
  E("pay", "在线支付", [e("h2", {
    class: "m-title",
    text: "在线支付"
  }), e("p", {
    class: "m-tag",
    text: "在付款页面付好后，回到这里点「我已完成支付」"
  }), e("dl", {
    class: "m-order"
  }, [e("dt", {
    text: "开通"
  }), e("dd", {
    text: _0x2686f0.name + " · " + _0x2686f0.span
  }), e("dt", {
    text: "金额"
  }), e("dd", {
    class: "m-amount",
    text: _0x2686f0.price
  }), e("dt", {
    text: "订单号"
  }), e("dd", {
    class: "m-mono",
    text: _0x2686f0.id
  })]), _0x3ce274, e("div", {
    class: "m-actions"
  }, [b("去支付 " + _0x2686f0.price, () => {
    location.href = _0x285aba;
  }, "m-btn primary"), _0x571989, b("稍后再付", () => w(), "m-btn quiet")])]);
}
async function hs() {
  let _0x37e342 = ps();
  if (!_0x37e342) {
    return;
  }
  let _0xe61a67 = await v("POST", "/api/order/status", {
    order: _0x37e342
  });
  if (_0xe61a67.status === 200 && _0xe61a67.data.order && _0xe61a67.data.order.status === "paid") {
    St("");
    W();
  } else if (_0xe61a67.status === 401 || _0xe61a67.status === 404) {
    St("");
  }
}
function Ut(_0x7d0e63) {
  let _0x267e22 = e("input", {
    type: "text",
    maxlength: "32",
    placeholder: "YUSI-XXXX-XXXX",
    autocomplete: "off",
    autocapitalize: "characters",
    spellcheck: "false"
  });
  let _0x6595f8 = e("div", {
    class: "m-error",
    role: "alert"
  });
  let _0x5101b9 = e("button", {
    class: "m-btn primary",
    type: "submit",
    text: "兑换"
  });
  let _0x464454 = e("form", {
    class: "m-form",
    novalidate: true
  }, [_("兑换码", _0x267e22), e("p", {
    class: "m-note",
    text: "不区分大小写，中间的短横线可以不写"
  }), _0x6595f8, e("div", {
    class: "m-actions"
  }, [_0x5101b9])]);
  _0x464454.addEventListener("submit", async _0x324990 => {
    _0x324990.preventDefault();
    _0x6595f8.textContent = "";
    let _0x1af2b8 = _0x267e22.value.trim();
    if (!_0x1af2b8) {
      _0x6595f8.textContent = "请输入兑换码";
      return;
    }
    _0x5101b9.disabled = true;
    let _0x15faf2 = await v("POST", "/api/redeem", {
      code: _0x1af2b8
    });
    _0x5101b9.disabled = false;
    if (_0x15faf2.status === 200 && g()) {
      (_0x7d0e63 || W)();
      return;
    }
    _0x6595f8.textContent = _0x15faf2.status === 0 ? "连不上服务器，请稍后再试" : _0x15faf2.data.msg || "兑换没有成功，请核对兑换码";
  });
  return {
    form: _0x464454,
    input: _0x267e22
  };
}
function Tt() {
  if (!c.user) {
    T("register", () => Tt());
    return;
  }
  let {
    form: _0x9ec854,
    input: _0x310848
  } = Ut(() => W());
  let _0x1a66d7 = _0x9ec854.querySelector(".m-actions");
  if (pt || mt) {
    _0x1a66d7.append(b("去购买兑换码", Ft, "m-btn quiet"));
  }
  _0x1a66d7.append(b("返回", () => w(), "m-btn quiet"));
  E("redeem", "用兑换码开通", [e("h2", {
    class: "m-title",
    text: "用兑换码开通"
  }), e("p", {
    class: "m-lead",
    text: "兑换成功后立刻生效。"
  }), _0x9ec854]);
  if (matchMedia("(pointer: fine)").matches) {
    _0x310848.focus();
  }
}
var _t = 0;
async function Xt() {
  if (!c.user) {
    T("register", () => Xt());
    return;
  }
  E("shop", "购买卡密", [e("h2", {
    class: "m-title",
    text: "购买卡密"
  }), e("p", {
    class: "m-lead",
    text: "正在取卡密列表…"
  })]);
  let _0x1f519a = await v("GET", "/api/shop");
  if (_0x1f519a.status !== 200 || !_0x1f519a.data.on) {
    $("卡密商店还没有开", "请稍后再来。");
    return;
  }
  let _0x40a0a6 = _0x1f519a.data.goods || [];
  let _0x2bef74 = _0x1f519a.data.channels || [];
  if (!_0x40a0a6.length) {
    $("暂时没有可买的卡密", "请稍后再来。");
    return;
  }
  let _0x4b1d32 = _0x40a0a6.map(_0x47ad13 => e("button", {
    type: "button",
    class: "m-plan",
    disabled: _0x47ad13.stock <= 0 || undefined,
    onclick: () => bs(_0x47ad13, _0x2bef74)
  }, [e("span", {
    class: "m-plan-name"
  }, [e("b", {
    text: _0x47ad13.name
  })]), e("span", {
    class: "m-plan-span",
    text: _0x47ad13.stock > 0 ? "有货" : "已售完"
  }), e("span", {
    class: "m-plan-price",
    text: _0x47ad13.priceText
  })]));
  E("shop", "购买卡密", [e("h2", {
    class: "m-title",
    text: "购买卡密"
  }), e("p", {
    class: "m-lead",
    text: "选一种卡密，付款后直接在这里显示兑换码。"
  }), e("div", {
    class: "m-plans"
  }, _0x4b1d32), e("nav", {
    class: "m-links"
  }, [e("button", {
    type: "button",
    text: "返回",
    onclick: () => w()
  })])]);
}
function bs(_0x4f4426, _0x330445) {
  let _0x32fa1d = _0x330445[0] ? _0x330445[0].id : 0;
  let _0x5e0180 = e("div", {
    class: "m-seg",
    role: "tablist"
  });
  for (let _0x4418ac of _0x330445) {
    let _0x2ecae2 = e("button", {
      type: "button",
      text: _0x4418ac.name,
      onclick: () => {
        _0x32fa1d = _0x4418ac.id;
        for (let _0x41038b of _0x5e0180.children) {
          _0x41038b.classList.toggle("on", _0x41038b === _0x2ecae2);
        }
      }
    });
    if (_0x4418ac.id === _0x32fa1d) {
      _0x2ecae2.classList.add("on");
    }
    _0x5e0180.append(_0x2ecae2);
  }
  let _0x59ea0b = e("input", {
    type: "email",
    maxlength: "120",
    autocomplete: "email",
    placeholder: "你的邮箱"
  });
  let _0x54a2e0 = e("div", {
    class: "m-error",
    role: "alert"
  });
  let _0x31fa17 = e("button", {
    class: "m-btn primary",
    type: "submit",
    text: "去支付 " + _0x4f4426.priceText
  });
  let _0x2fe928 = e("form", {
    class: "m-form",
    novalidate: true
  }, [_("卡密", e("input", {
    type: "text",
    value: _0x4f4426.name,
    readonly: true
  })), _("邮箱", _0x59ea0b), e("p", {
    class: "m-note",
    text: "邮箱用来取卡密和查订单，请填常用的。"
  }), _0x330445.length ? e("div", {
    class: "m-field"
  }, [e("span", {
    class: "m-label",
    text: "支付方式"
  }), _0x5e0180]) : null, _0x54a2e0, e("div", {
    class: "m-actions"
  }, [_0x31fa17, b("返回", () => Xt(), "m-btn quiet")])]);
  _0x2fe928.addEventListener("submit", async _0x498098 => {
    _0x498098.preventDefault();
    _0x54a2e0.textContent = "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(_0x59ea0b.value.trim())) {
      _0x54a2e0.textContent = "请填一个邮箱";
      return;
    }
    _0x31fa17.disabled = true;
    let _0x4d08b4 = await v("POST", "/api/shop/order", {
      goods: _0x4f4426.key,
      channel: _0x32fa1d,
      contact: _0x59ea0b.value.trim()
    });
    _0x31fa17.disabled = false;
    if (_0x4d08b4.status !== 200 || !_0x4d08b4.data.payurl) {
      _0x54a2e0.textContent = _0x4d08b4.status === 0 ? "连不上服务器，请稍后再试" : _0x4d08b4.data.msg || "没有下单成功，请稍后再试";
      return;
    }
    gs(_0x4f4426, _0x4d08b4.data.trade, _0x4d08b4.data.payurl, _0x4d08b4.data.amount || _0x4f4426.price);
  });
  E("shop", "购买卡密", [e("h2", {
    class: "m-title",
    text: "购买卡密"
  }), e("p", {
    class: "m-lead",
    text: _0x4f4426.name + " · " + _0x4f4426.priceText
  }), _0x2fe928]);
}
function gs(_0x23a440, _0x520968, _0x18e4a7, _0x730348) {
  let _0x8200b8 = "¥" + (Number.isInteger(_0x730348) ? _0x730348 : Number(_0x730348).toFixed(2));
  let _0x18322a = e("p", {
    class: "m-tag",
    text: "付好以后会自动关掉付款页，兑换码出现在这里。"
  });
  let _0x3378f9 = e("div", {
    class: "m-error",
    role: "alert"
  });
  let _0x31478b = false;
  let _0x42b15d = null;
  let _0xf8953b = () => {
    _0x31478b = true;
    clearTimeout(_t);
  };
  let _0x150187 = () => {
    try {
      if (_0x42b15d && !_0x42b15d.closed) {
        _0x42b15d.close();
      }
    } catch {}
    _0x42b15d = null;
    window.focus();
  };
  let _0x50f425 = b("我已完成支付", () => _0xdbd184(true), "m-btn");
  async function _0xdbd184(_0x16ec84) {
    if (_0x31478b) {
      return;
    }
    clearTimeout(_t);
    _0x50f425.disabled = true;
    let _0x1a669e = await v("POST", "/api/shop/status", {
      trade: _0x520968
    });
    _0x50f425.disabled = false;
    if (_0x31478b) {
      return;
    }
    let _0x3c3718 = _0x1a669e.status === 200 && _0x1a669e.data.codes || [];
    if (_0x3c3718.length) {
      _0xf8953b();
      _0x150187();
      ys(_0x23a440, _0x3c3718);
      return;
    }
    if (_0x1a669e.status === 200 && _0x1a669e.data.paid) {
      _0x18322a.textContent = "已经收到付款，兑换码马上就好…";
    } else if (_0x1a669e.status === 0) {
      _0x18322a.textContent = "连不上服务器，正在重试…";
    } else if (_0x16ec84) {
      _0x3378f9.textContent = "还没有收到付款结果。付好了就等几秒再点一次。";
    }
    _t = setTimeout(() => _0xdbd184(false), 3000);
  }
  E("shop", "付款", [e("h2", {
    class: "m-title",
    text: "付款"
  }), _0x18322a, e("dl", {
    class: "m-order"
  }, [e("dt", {
    text: "卡密"
  }), e("dd", {
    text: _0x23a440.name
  }), e("dt", {
    text: "金额"
  }), e("dd", {
    class: "m-amount",
    text: _0x8200b8
  }), e("dt", {
    text: "订单号"
  }), e("dd", {
    class: "m-mono",
    text: _0x520968
  })]), _0x3378f9, e("div", {
    class: "m-actions"
  }, [b("去支付 " + _0x8200b8, () => {
    let _0x303aff = window.open(_0x18e4a7, "_blank");
    if (_0x303aff) {
      _0x303aff.opener = null;
      _0x42b15d = _0x303aff;
    }
  }, "m-btn primary"), _0x50f425, b("稍后再说", () => {
    _0xf8953b();
    w();
  }, "m-btn quiet")])], {
    onClose: _0xf8953b
  });
  _0xdbd184(false);
}
function ys(_0xf51bf, _0x5371c0) {
  let _0x80d5cb = _0x5371c0.map(_0xcf800d => {
    let _0x47d2d4 = b("复制", async () => {
      try {
        await navigator.clipboard.writeText(_0xcf800d);
        _0x47d2d4.textContent = "已复制";
      } catch {
        _0x47d2d4.textContent = "请长按复制";
      }
    }, "m-btn quiet");
    return e("div", {
      class: "m-code"
    }, [e("code", {
      text: _0xcf800d
    }), _0x47d2d4, b("现在兑换", () => Vt(_0xcf800d), "m-btn primary")]);
  });
  E("shop", "你的兑换码", [e("div", {
    class: "m-seal ok",
    html: P.check
  }), e("h2", {
    class: "m-title",
    text: "付款成功，这是你的兑换码"
  }), e("p", {
    class: "m-lead",
    text: _0xf51bf.name + " · 点「现在兑换」直接开通，也可以先复制保存。"
  }), e("div", {
    class: "m-codes"
  }, _0x80d5cb), e("div", {
    class: "m-actions"
  }, [b("好了", () => {
    A();
    w();
  }, "m-btn quiet")])]);
}
async function Vt(_0x35b5ca) {
  if (!c.user) {
    T("register", () => Vt(_0x35b5ca));
    return;
  }
  let _0x5aabc1 = await v("POST", "/api/redeem", {
    code: _0x35b5ca
  });
  if (_0x5aabc1.status === 200 && g()) {
    W();
    return;
  }
  $("兑换没有成功", _0x5aabc1.status === 0 ? "连不上服务器，请稍后再试" : _0x5aabc1.data.msg || "请稍后再点一次「现在兑换」，或联系客服。");
}
async function Ge() {
  if (!c.user) {
    T("login", () => Ge());
    return;
  }
  let _0x53498c = await v("GET", "/api/shop/mine");
  let _0x2211ab = _0x53498c.status === 200 && Array.isArray(_0x53498c.data.list) ? _0x53498c.data.list : [];
  let _0x29b476 = _0x12694a => "¥" + (Number.isInteger(_0x12694a) ? _0x12694a : Number(_0x12694a).toFixed(2));
  let _0x188b3c = _0x2211ab.map(_0x560597 => {
    let _0x415334 = (_0x560597.codes || []).map(_0x3379ad => {
      let _0x46f1d7 = b("复制", async () => {
        try {
          await navigator.clipboard.writeText(_0x3379ad.code);
          _0x46f1d7.textContent = "已复制";
        } catch {
          _0x46f1d7.textContent = "请长按复制";
        }
      }, "m-btn quiet");
      return e("div", {
        class: "m-code"
      }, [e("code", {
        text: _0x3379ad.code
      }), _0x46f1d7, e("span", {
        class: "m-code-tag" + (_0x3379ad.used ? "" : " ok"),
        text: _0x3379ad.used ? "已使用" : "未使用"
      }), _0x3379ad.used ? null : b("兑换", () => Vt(_0x3379ad.code), "m-btn primary")]);
    });
    return e("div", {
      class: "m-shopitem"
    }, [e("div", {
      class: "m-shopitem-h"
    }, [e("b", {
      text: _0x560597.goods || "卡密"
    }), e("span", {
      text: _0x29b476(_0x560597.amount)
    })]), _0x415334.length ? e("div", {
      class: "m-codes"
    }, _0x415334) : e("p", {
      class: "m-note",
      text: "还没有取到卡密。付过款的话，过一会儿再打开这里看看。"
    })]);
  });
  E("codes", "我的卡密", [e("h2", {
    class: "m-title",
    text: "我的卡密"
  }), e("p", {
    class: "m-lead",
    text: "你买过的卡密都在这里，没兑换的可以随时兑换。"
  }), _0x188b3c.length ? e("div", {
    class: "m-shoppile"
  }, _0x188b3c) : e("p", {
    class: "m-note center",
    text: _0x53498c.status === 0 ? "连不上服务器，请稍后再试。" : "还没有买过卡密。"
  }), e("nav", {
    class: "m-links"
  }, [e("button", {
    type: "button",
    text: "返回",
    onclick: () => w()
  })])]);
}
function W() {
  let _0x233a1f = c.member || {};
  E("done", "开通成功", [e("div", {
    class: "m-seal ok",
    html: P.check
  }), e("h2", {
    class: "m-title",
    text: "开通成功"
  }), e("p", {
    class: "m-until",
    text: _0x233a1f.lifetime ? "永久会员" : "会员有效期至 " + _0x233a1f.untilText
  }), e("p", {
    class: "m-lead",
    text: _0x233a1f.lifetime ? "全部套装、姿势、款式和场景，一直都能用。" : "全部套装、姿势、款式和场景都能用了。"
  }), e("div", {
    class: "m-actions"
  }, [b("好", () => A(), "m-btn primary")])]);
}
function $(_0x501c23, _0x4e12bd) {
  E("notice", _0x501c23, [e("h2", {
    class: "m-title",
    text: _0x501c23
  }), e("p", {
    class: "m-lead",
    text: _0x4e12bd
  }), e("div", {
    class: "m-actions"
  }, [b("好", () => A(), "m-btn")])]);
}
var K = _0x3b6d15 => "¥" + (Math.max(0, Math.round(Number(_0x3b6d15) || 0)) / 100).toFixed(2);
var gt = _0x206dc3 => _0x206dc3 ? new Date(_0x206dc3).toLocaleString("zh-CN", {
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit"
}) : "";
async function xt() {
  if (!c.user) {
    T("login", () => xt());
    return;
  }
  let _0xf1a1d9 = await v("POST", "/api/dist/mine", {});
  if (_0xf1a1d9.status !== 200) {
    $("打不开邀请页", _0xf1a1d9.status === 0 ? "连不上服务器，请稍后再试" : _0xf1a1d9.data && _0xf1a1d9.data.msg || "请稍后再试");
    return;
  }
  let _0x3811fc = _0xf1a1d9.data || {};
  if (!_0x3811fc.on) {
    $("邀请活动还没有开放", "等开放了再来看看。");
    return;
  }
  let _0x4c0822 = _0x3811fc.inviteOn !== false;
  let _0x45118e = _0x3811fc.commissionOn !== false;
  let _0x282208 = _0x3811fc.settings || {};
  let _0x4522bf = _0x3811fc.points || {};
  let _0x28f808 = _0x3811fc.commission || {};
  let _0x3c8601 = e("div", {
    class: "m-error",
    role: "alert"
  });
  let _0x54bc12 = (_0x5bdcaa, _0x54d8e5) => {
    _0x3c8601.textContent = _0x5bdcaa.status === 0 ? "连不上服务器，请稍后再试" : _0x5bdcaa.data && _0x5bdcaa.data.msg || _0x54d8e5;
  };
  let _0x371040 = e("input", {
    type: "text",
    readonly: true,
    value: _0x3811fc.link || "",
    autocapitalize: "off",
    spellcheck: "false"
  });
  let _0x3a307e = e("button", {
    type: "button",
    class: "m-btn quiet",
    text: "复制链接",
    onclick: async () => {
      try {
        await navigator.clipboard.writeText(_0x3811fc.link || "");
      } catch {
        _0x371040.select();
        try {
          document.execCommand("copy");
        } catch {}
      }
      _0x3a307e.textContent = "已复制";
    }
  });
  let _0x18de70 = [];
  if (_0x4c0822) {
    _0x18de70.push(e("div", {
      class: "m-dist-stat"
    }, [e("b", {
      text: String(_0x3811fc.invited || 0)
    }), e("span", {
      text: "已邀请"
    })]));
    _0x18de70.push(e("div", {
      class: "m-dist-stat"
    }, [e("b", {
      text: String(_0x4522bf.balance || 0)
    }), e("span", {
      text: "积分"
    })]));
  }
  if (_0x45118e) {
    _0x18de70.push(e("div", {
      class: "m-dist-stat"
    }, [e("b", {
      text: K(_0x28f808.balance)
    }), e("span", {
      text: "可提佣金"
    })]));
  }
  let _0x55ee62 = _0x18de70.length ? e("div", {
    class: "m-dist-stats"
  }, _0x18de70) : null;
  let _0x3281c8 = null;
  if (_0x4c0822) {
    let _0x475576 = (_0x4522bf.balance || 0) >= _0x282208.redeemPoints && (_0x3811fc.redeemToday || 0) < _0x282208.redeemDailyMax;
    let _0x3b6392 = e("button", {
      type: "button",
      class: "m-btn primary",
      disabled: !_0x475576 || undefined,
      text: "用 " + _0x282208.redeemPoints + " 积分换 " + _0x282208.redeemMinutes + " 分钟",
      onclick: async () => {
        _0x3b6392.disabled = true;
        let _0x4ed28a = await v("POST", "/api/dist/redeem", {});
        if (_0x4ed28a.status === 200) {
          await xt();
        } else {
          _0x54bc12(_0x4ed28a, "兑换没有成功");
          _0x3b6392.disabled = false;
        }
      }
    });
    _0x3281c8 = e("section", {
      class: "m-dist-box"
    }, [e("h3", {
      class: "m-sub",
      text: "积分兑换免费时长"
    }), e("p", {
      class: "m-lead left",
      text: "现有 " + (_0x4522bf.balance || 0) + " 积分（累计 " + (_0x4522bf.earned || 0) + "，已用 " + (_0x4522bf.spent || 0) + "）。" + _0x282208.redeemPoints + " 积分换 " + _0x282208.redeemMinutes + " 分钟，只当天有效，过了半夜清零。今天已换 " + (_0x3811fc.redeemToday || 0) + "/" + _0x282208.redeemDailyMax + " 次。"
    }), e("div", {
      class: "m-actions"
    }, [_0x3b6392])]);
  }
  let _0xab4a1 = null;
  if (_0x45118e) {
    let _0x19bc0c = (_0x3811fc.pending || [])[0];
    let _0x57bf15 = e("input", {
      type: "number",
      min: (_0x282208.withdrawMin / 100).toFixed(2),
      step: "0.01",
      value: (_0x28f808.balance / 100).toFixed(2),
      inputmode: "decimal"
    });
    let _0x513de = e("input", {
      type: "text",
      maxlength: "64",
      placeholder: "支付宝账号（手机号或邮箱）",
      autocapitalize: "off",
      spellcheck: "false"
    });
    let _0x510e59 = e("input", {
      type: "text",
      maxlength: "32",
      placeholder: "支付宝实名",
      autocomplete: "off"
    });
    let _0x437a39 = e("button", {
      type: "button",
      class: "m-btn primary",
      disabled: !!_0x19bc0c || _0x28f808.balance < _0x282208.withdrawMin || undefined,
      text: _0x19bc0c ? "有一笔正在审核" : "申请提现",
      onclick: async () => {
        let _0x15716a = Math.round(Number(_0x57bf15.value) * 100);
        if (!(_0x15716a > 0)) {
          _0x3c8601.textContent = "请输入提现金额";
          return;
        }
        _0x437a39.disabled = true;
        let _0x415cfb = await v("POST", "/api/dist/withdraw", {
          fen: _0x15716a,
          alipay: _0x513de.value.trim(),
          name: _0x510e59.value.trim()
        });
        if (_0x415cfb.status === 200) {
          await xt();
        } else {
          _0x54bc12(_0x415cfb, "申请没有成功");
          _0x437a39.disabled = false;
        }
      }
    });
    _0xab4a1 = e("section", {
      class: "m-dist-box"
    }, [e("h3", {
      class: "m-sub",
      text: "佣金提现"
    }), e("p", {
      class: "m-lead left",
      text: "累计佣金 " + K(_0x28f808.total) + "，可提 " + K(_0x28f808.balance) + "。满 " + K(_0x282208.withdrawMin) + " 才能提现，提交后由人工审核，通过后线下转到你的支付宝。同一时间只能有一笔在审核。"
    }), _0x19bc0c ? e("p", {
      class: "m-note",
      text: gt(_0x19bc0c.created) + " 已申请 " + K(_0x19bc0c.fen) + "，正在审核中。"
    }) : null, _("提现金额（元）", _0x57bf15), _("支付宝账号", _0x513de), _("支付宝实名", _0x510e59), e("div", {
      class: "m-actions"
    }, [_0x437a39])]);
  }
  let _0x2e6fcd = (_0x35ced6, _0x47922a, _0x2d9e6f) => _0x47922a && _0x47922a.length ? e("section", {
    class: "m-dist-box"
  }, [e("h3", {
    class: "m-sub",
    text: _0x35ced6
  }), e("div", {
    class: "m-dist-list"
  }, _0x47922a.map(_0x2d9e6f))]) : null;
  let _0x40159f = (_0x23f285, _0x149f9c) => e("div", {
    class: "m-dist-line"
  }, [e("span", {
    text: _0x23f285
  }), e("span", {
    class: "m-tag",
    text: _0x149f9c
  })]);
  let _0x4c8458 = {
    invite: "邀请好友",
    redeem: "兑换时长"
  };
  let _0x4da5ab = {
    pending: "待审核",
    paid: "已付款",
    rejected: "已驳回"
  };
  let _0xb6aaa2 = [_0x4c0822 ? _0x2e6fcd("积分记录", _0x3811fc.ledger, _0x3c3ba8 => _0x40159f(gt(_0x3c3ba8.created) + " " + (_0x4c8458[_0x3c3ba8.kind] || _0x3c3ba8.kind), "" + (_0x3c3ba8.delta > 0 ? "+" : "") + _0x3c3ba8.delta)) : null, _0x45118e ? _0x2e6fcd("佣金记录", _0x3811fc.commissions, _0x25b4ca => _0x40159f(gt(_0x25b4ca.created) + " " + _0x25b4ca.from + " 付费", "+" + K(_0x25b4ca.fen))) : null, _0x45118e ? _0x2e6fcd("提现记录", _0x3811fc.withdrawals, _0x5d6f3d => _0x40159f(gt(_0x5d6f3d.created) + " " + K(_0x5d6f3d.fen), _0x4da5ab[_0x5d6f3d.status] || _0x5d6f3d.status)) : null].filter(Boolean);
  let _0x26fb47 = [];
  if (_0x4c0822) {
    _0x26fb47.push(e("p", {
      class: "m-lead left",
      text: "每邀请 1 位朋友注册得 " + _0x282208.invitePoints + " 积分，积分可以兑换免费时长。"
    }));
  }
  if (_0x45118e) {
    _0x26fb47.push(e("p", {
      class: "m-lead left",
      text: "朋友每次付费，你再得 " + _0x282208.commissionRate + "% 佣金，满 " + K(_0x282208.withdrawMin) + " 可以提现。"
    }));
  }
  if (_0x4c0822) {
    _0x26fb47.push(e("p", {
      class: "m-lead left",
      text: "有效邀请必须用另一台设备注册：同一台设备、同一个网络下注册的账号，以及自己邀请自己，都不算，也不会发积分。积分只给邀请人；兑换的免费时长只当天有效，第二天 0 点清零。"
    }));
  }
  E("dist", "邀请有礼", [e("h2", {
    class: "m-title",
    text: "邀请有礼"
  }), ..._0x26fb47, ...(_0x4c0822 ? [_("我的邀请链接", _0x371040, _0x3a307e)] : []), _0x55ee62, _0x3281c8, _0xab4a1, ..._0xb6aaa2, _0x3c8601, e("div", {
    class: "m-actions"
  }, [b("关闭", () => A(), "m-btn quiet")])].filter(Boolean));
}
function xs() {
  let _0x118f06 = It("current-password");
  let _0x5950ad = It("new-password");
  let _0x4b7547 = e("div", {
    class: "m-error",
    role: "alert"
  });
  let _0x191bf9 = e("button", {
    class: "m-btn primary",
    type: "submit",
    text: "保存"
  });
  let _0x1911ff = e("form", {
    class: "m-form",
    novalidate: true
  }, [_("原来的密码", _0x118f06.input, _0x118f06.eye), _("新密码", _0x5950ad.input, _0x5950ad.eye), e("p", {
    class: "m-note",
    text: "改好以后，其他设备上的登录会退出"
  }), _0x4b7547, e("div", {
    class: "m-actions"
  }, [_0x191bf9, b("返回", () => w(), "m-btn quiet")])]);
  _0x1911ff.addEventListener("submit", async _0x3c6a00 => {
    _0x3c6a00.preventDefault();
    if (_0x5950ad.input.value.length < 6) {
      _0x4b7547.textContent = "新密码要 6 到 64 位";
      return;
    }
    _0x191bf9.disabled = true;
    let _0x3ff0be = await v("POST", "/api/password", {
      old: _0x118f06.input.value,
      password: _0x5950ad.input.value
    });
    _0x191bf9.disabled = false;
    if (_0x3ff0be.status === 200) {
      $("密码改好了", "下次登录用新密码。");
    } else {
      _0x4b7547.textContent = _0x3ff0be.status === 0 ? "连不上服务器，请稍后再试" : _0x3ff0be.data.msg || "没有成功，请再试一次";
    }
  });
  E("password", "修改密码", [e("h2", {
    class: "m-title",
    text: "修改密码"
  }), _0x1911ff]);
}
function vs() {
  let _0x1ab867 = Je || "2293696143";
  let _0x512a03 = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  let _0x22bb49 = _0x512a03 ? "mqqwpa://im/chat?chat_type=wpa&uin=" + _0x1ab867 + "&version=1&src_type=web&web_src=yusi.work" : "https://wpa.qq.com/msgrd?v=3&uin=" + _0x1ab867 + "&site=qq&menu=yes";
  let _0x39fd5e = b("复制 QQ 号", async () => {
    try {
      await navigator.clipboard.writeText(_0x1ab867);
      _0x39fd5e.textContent = "已复制";
    } catch {
      _0x39fd5e.textContent = "请长按号码复制";
    }
  }, "m-btn primary");
  E("feedback", "联系客服", [e("h2", {
    class: "m-title",
    text: "联系客服"
  }), e("p", {
    class: "m-lead",
    text: "账号、支付、兑换码的问题都可以加客服 QQ 咨询。"
  }), e("div", {
    class: "m-code"
  }, [e("code", {
    text: _0x1ab867
  }), _0x39fd5e, b(_0x512a03 ? "打开手机 QQ" : "打开 QQ 对话", () => {
    let _0x31b561 = window.open(_0x22bb49, "_blank");
    if (_0x31b561) {
      _0x31b561.opener = null;
    }
  }, "m-btn quiet")]), e("p", {
    class: "m-note",
    text: "如果 QQ 提示「无法发起临时会话」，先复制号码，在 QQ 里加好友后再发消息。"
  }), e("div", {
    class: "m-actions"
  }, [b("返回", () => w(), "m-btn quiet")])]);
}
var ws = {
  received: "已收到",
  planned: "计划中",
  done: "已实现"
};
var z = "hot";
function Ct(_0x59e58f = z) {
  z = _0x59e58f;
  let _0x7a433b = e("div", {
    class: "m-seg m-tabs3",
    role: "tablist"
  });
  let _0x28e986 = e("div", {
    class: "m-wishes",
    "aria-live": "polite"
  });
  let _0x2a7d9c = e("button", {
    type: "button",
    class: "m-btn quiet m-more",
    text: "加载更多",
    hidden: true
  });
  let _0x459050 = e("p", {
    class: "m-flash",
    "aria-live": "polite"
  });
  let _0x390363 = 0;
  let _0x4c2aa0 = _0x2a7245 => {
    _0x459050.textContent = _0x2a7245;
    _0x459050.classList.add("on");
    clearTimeout(_0x390363);
    _0x390363 = setTimeout(() => _0x459050.classList.remove("on"), 3200);
  };
  let _0x51915b = 0;
  let _0x4b18c6 = false;
  let _0x56c611 = _0x3b54d7 => {
    let _0x2f24fa = new Date(_0x3b54d7 + 28800000);
    return _0x2f24fa.getUTCMonth() + 1 + "月" + _0x2f24fa.getUTCDate() + "日";
  };
  let _0x132bca = _0x376293 => {
    let _0x4213ec = e("button", {
      type: "button",
      class: "m-vote" + (_0x376293.voted ? " on" : ""),
      "aria-pressed": String(!!_0x376293.voted),
      "aria-label": "点赞，现在 " + _0x376293.votes + " 个",
      disabled: _0x376293.pending || undefined
    }, [e("span", {
      class: "m-vote-icon",
      html: P.thumb
    }), e("span", {
      class: "m-vote-n",
      text: String(_0x376293.votes)
    })]);
    _0x4213ec.onclick = async () => {
      if (!c.user) {
        T("login", () => Ct(z));
        return;
      }
      _0x4213ec.disabled = true;
      let _0x4a9e98 = await v("POST", "/api/wishes/" + _0x376293.id + "/vote");
      _0x4213ec.disabled = false;
      if (_0x4a9e98.status === 200) {
        _0x376293.voted = _0x4a9e98.data.voted;
        _0x376293.votes = _0x4a9e98.data.votes;
        _0x4213ec.classList.toggle("on", _0x376293.voted);
        _0x4213ec.setAttribute("aria-pressed", String(_0x376293.voted));
        _0x4213ec.querySelector(".m-vote-n").textContent = String(_0x376293.votes);
        _0x4213ec.setAttribute("aria-label", "点赞，现在 " + _0x376293.votes + " 个");
      } else {
        _0x4c2aa0(_0x4a9e98.status === 0 ? "连不上服务器，请稍后再试" : _0x4a9e98.data.msg || "没有成功，请再试一次");
      }
    };
    return _0x4213ec;
  };
  let _0x305fac = _0x314827 => e("article", {
    class: "m-wish" + (_0x314827.mine ? " mine" : "")
  }, [e("p", {
    class: "m-wish-text",
    text: _0x314827.text
  }), e("div", {
    class: "m-wish-meta"
  }, [e("span", {
    class: "m-wish-who",
    text: _0x314827.author + " · " + _0x56c611(_0x314827.created)
  }), _0x314827.pending ? e("span", {
    class: "m-state-tag wait",
    text: "审核中"
  }) : _0x314827.status ? e("span", {
    class: "m-state-tag " + _0x314827.status,
    text: ws[_0x314827.status]
  }) : null, _0x132bca(_0x314827)]), _0x314827.reply ? e("p", {
    class: "m-reply"
  }, [e("b", {
    text: "官方回复"
  }), e("span", {
    text: _0x314827.reply
  })]) : null]);
  async function _0x434908(_0x42fc0f) {
    if (_0x4b18c6) {
      return;
    }
    _0x4b18c6 = true;
    if (_0x42fc0f) {
      _0x51915b = 0;
      _0x28e986.replaceChildren(e("p", {
        class: "m-empty",
        text: "正在加载…"
      }));
    }
    let _0x5c3a41 = await v("GET", "/api/wishes?tab=" + z + "&offset=" + _0x51915b);
    _0x4b18c6 = false;
    if (_0x42fc0f) {
      _0x28e986.replaceChildren();
    }
    if (_0x5c3a41.status !== 200) {
      _0x28e986.append(e("p", {
        class: "m-empty",
        text: _0x5c3a41.status === 0 ? "连不上服务器，请稍后再试" : "许愿池暂时打不开，请稍后再试"
      }));
      _0x2a7d9c.hidden = true;
      return;
    }
    let _0x29fe79 = _0x5c3a41.data.items || [];
    _0x51915b += _0x29fe79.length;
    for (let _0x30e3a2 of _0x29fe79) {
      _0x28e986.append(_0x305fac(_0x30e3a2));
    }
    if (!_0x28e986.children.length) {
      _0x28e986.append(e("p", {
        class: "m-empty",
        text: z === "mine" ? c.user ? "你还没有许过愿" : "登录后能看到自己许的愿" : "还没有人许愿，来当第一个"
      }));
    }
    _0x2a7d9c.hidden = !_0x5c3a41.data.more;
    if (c.user) {
      _0x2ccb94(_0x5c3a41.data.left);
    }
  }
  _0x2a7d9c.onclick = () => _0x434908(false);
  for (let [_0x3927c3, _0x557f81] of [["hot", "最热"], ["new", "最新"], ["mine", "我的"]]) {
    _0x7a433b.append(e("button", {
      type: "button",
      role: "tab",
      "data-t": _0x3927c3,
      text: _0x557f81,
      class: _0x3927c3 === z ? "on" : "",
      "aria-selected": String(_0x3927c3 === z),
      onclick: () => {
        z = _0x3927c3;
        for (let _0x20bd60 of _0x7a433b.children) {
          _0x20bd60.classList.toggle("on", _0x20bd60.dataset.t === _0x3927c3);
          _0x20bd60.setAttribute("aria-selected", String(_0x20bd60.dataset.t === _0x3927c3));
        }
        _0x434908(true);
      }
    }));
  }
  let _0x2303b1;
  let _0x2ccb94 = () => {};
  if (c.user) {
    let _0x111cf8 = e("textarea", {
      class: "m-text",
      rows: "3",
      maxlength: "200",
      placeholder: "比如：想要一个坐着的姿势",
      "aria-label": "写下你的愿望"
    });
    let _0x5c6780 = e("span", {
      class: "m-count",
      text: "0/200"
    });
    let _0x128953 = e("span", {
      class: "m-left"
    });
    let _0x29c075 = e("div", {
      class: "m-error",
      role: "alert"
    });
    let _0x324ca4 = e("button", {
      type: "submit",
      class: "m-btn primary small",
      text: "许愿"
    });
    _0x2ccb94 = _0x442ba5 => {
      _0x128953.textContent = _0x442ba5 > 0 ? "今天还能许 " + _0x442ba5 + " 个" : "今天的 3 个愿望许完了";
      _0x324ca4.disabled = !(_0x442ba5 > 0);
    };
    _0x111cf8.addEventListener("input", () => {
      _0x5c6780.textContent = [..._0x111cf8.value].length + "/200";
      _0x29c075.textContent = "";
    });
    _0x2303b1 = e("form", {
      class: "m-compose",
      novalidate: true
    }, [_0x111cf8, e("div", {
      class: "m-compose-row"
    }, [_0x128953, _0x5c6780, _0x324ca4]), _0x29c075]);
    _0x2303b1.addEventListener("submit", async _0x367dd0 => {
      _0x367dd0.preventDefault();
      let _0xe863f1 = _0x111cf8.value.trim();
      if ([..._0xe863f1].length < 2) {
        _0x29c075.textContent = "多写几个字吧";
        return;
      }
      _0x324ca4.disabled = true;
      let _0x3cef4e = await v("POST", "/api/wishes", {
        text: _0xe863f1
      });
      _0x324ca4.disabled = false;
      if (_0x3cef4e.status !== 200) {
        _0x29c075.textContent = _0x3cef4e.status === 0 ? "连不上服务器，请稍后再试" : _0x3cef4e.data.msg || "没有成功，请再试一次";
        if (_0x3cef4e.data.error === "daily") {
          _0x2ccb94(0);
        }
        return;
      }
      _0x111cf8.value = "";
      _0x5c6780.textContent = "0/200";
      _0x2ccb94(_0x3cef4e.data.left);
      _0x4c2aa0(_0x3cef4e.data.item.pending ? "收到了，看过以后会放进许愿池" : "许好了，大家点赞多的会优先做");
      let _0x50e8ea = _0x3cef4e.data.item.pending ? "mine" : "new";
      _0x7a433b.querySelector("[data-t=" + _0x50e8ea + "]").click();
    });
  } else {
    _0x2303b1 = e("div", {
      class: "m-compose signed-out"
    }, [e("span", {
      text: "登录后可以许愿和点赞"
    }), b("登录 / 注册", () => T("register", () => Ct(z)), "m-btn primary small")]);
  }
  E("wishes", "许愿池", [e("h2", {
    class: "m-title",
    text: "许愿池"
  }), e("p", {
    class: "m-lead",
    text: "想要什么款式、姿势或玩法，写在这里。点赞多的优先做。"
  }), _0x2303b1, _0x459050, _0x7a433b, _0x28e986, _0x2a7d9c], {
    wide: true
  });
  _0x434908(true);
}
var ks = 15000;
var Ss = 120000;
var Ts = 60000;
var Lt = 5000;
var Cs = 60;
var Es = 120000;
var We = performance.now();
var st = 0;
var Kt = 0;
var Y = false;
var it = null;
var jt = 0;
var Jt = performance.now();
var Zt = () => document.visibilityState === "visible";
var Ye = () => {
  We = performance.now();
};
var Ot = () => !g() && !!c.free && !!c.free.blocked;
var H = false;
function Ls() {
  Kt = 0;
  if (Y) {
    Y = false;
    ee();
  }
}
function at({
  keepalive: _0x2711c1 = false
} = {}) {
  if (it && !_0x2711c1) {
    return it;
  }
  let _0x132ccd = st;
  let _0x2dc0ca = v("POST", "/api/beat", {
    vis: g() ? 0 : Math.round(_0x132ccd * 10) / 10
  }, {
    keepalive: _0x2711c1,
    timeout: 10000
  }).then(_0x39df5a => {
    if (_0x39df5a.status === 200) {
      st = Math.max(0, st - _0x132ccd);
    }
    if (!_0x2711c1) {
      it = null;
      te(_0x39df5a.status === 200 ? 0 : Lt);
    }
    return _0x39df5a;
  });
  if (!_0x2711c1) {
    it = _0x2dc0ca;
  }
  return _0x2dc0ca;
}
function te(_0x4af66f = 0) {
  clearTimeout(jt);
  if (Zt()) {
    if (!_0x4af66f) {
      if (g()) {
        _0x4af66f = Ss;
      } else if (Ot()) {
        _0x4af66f = Math.max(1000, Math.min(Ts, Os() + 1500));
      } else {
        _0x4af66f = Y ? Lt : ks;
      }
    }
    jt = setTimeout(() => at(), _0x4af66f);
  }
}
var Os = () => c.resetAt ? c.resetAt - c.now - (performance.now() - c.at) : Infinity;
function He() {
  if (c.free) {
    return Math.max(0, c.free.left - st);
  } else {
    return 0;
  }
}
function Ms() {
  let _0xa6997 = performance.now();
  let _0x3be21e = Math.min(1.5, (_0xa6997 - Jt) / 1000);
  Jt = _0xa6997;
  if (Zt()) {
    if (!H && !g() && D.hidden && _0xa6997 - We < Es) {
      st += _0x3be21e;
    }
    Kt += _0x3be21e;
    if (!g() && !Y && Kt >= Cs) {
      Y = true;
      ee();
      te(Lt);
    }
    if (c.free && !c.free.blocked && !g() && He() <= 0 && !it) {
      at();
    }
    Xe();
  }
}
function Ps() {
  Jt = performance.now();
  if (Zt()) {
    Ye();
    at();
  } else {
    clearTimeout(jt);
    if (!g() && st > 0.5) {
      at({
        keepalive: true
      });
    }
  }
}
var j = null;
var Rs = _0x16fa57 => {
  _0x16fa57 = Math.ceil(_0x16fa57);
  return String(Math.floor(_0x16fa57 / 60)).padStart(2, "0") + ":" + String(_0x16fa57 % 60).padStart(2, "0");
};
function Xe() {
  if (!j) {
    return;
  }
  let _0x249cd4 = c.known && !g() && !!c.free;
  j.hidden = !_0x249cd4;
  if (!_0x249cd4) {
    return;
  }
  let _0x549cf3 = He();
  j.textContent = "今日体验 " + Rs(_0x549cf3);
  j.classList.toggle("warm", _0x549cf3 <= 60);
  j.setAttribute("aria-label", "今天还能体验 " + Math.floor(_0x549cf3 / 60) + " 分 " + Math.ceil(_0x549cf3 % 60) + " 秒");
}
var Q = null;
var Qt = "";
var $s = _0x40cc1b => _0x40cc1b >= 60 ? Math.round(_0x40cc1b / 60) + " 分钟" : Math.round(_0x40cc1b) + " 秒";
function As(_0x2ee15d) {
  if (_0x2ee15d === Qt) {
    return;
  }
  Qt = _0x2ee15d;
  if (!_0x2ee15d) {
    Q.hidden = true;
    Q.replaceChildren();
    return;
  }
  let _0x187c10;
  if (_0x2ee15d === "timeup") {
    let _0x3e1fbd = !!c.user;
    _0x187c10 = e("section", {
      class: "m-card",
      role: "alertdialog",
      "aria-label": "今天的体验时间用完了"
    }, [e("div", {
      class: "m-seal soft",
      html: P.clock
    }), e("h2", {
      class: "m-title",
      text: "今天的 " + $s(c.free ? c.free.limit : 300) + "体验用完了"
    }), e("p", {
      class: "m-lead",
      text: "明天 0 点恢复。开通会员后不限时长，全部款式都能用。"
    }), e("div", {
      class: "m-actions"
    }, [b(_0x3e1fbd ? "开通会员" : "登录 / 注册", () => _0x3e1fbd ? w() : T("register", nt), "m-btn primary"), _0x3e1fbd ? b("去许愿池看看", () => Ct(), "m-btn") : null])]);
  } else {
    _0x187c10 = e("section", {
      class: "m-card m-lost",
      role: "alert"
    }, [e("span", {
      class: "m-spin",
      "aria-hidden": "true"
    }), e("p", {
      class: "m-title",
      text: "连不上服务器，正在重试…"
    })]);
  }
  Q.replaceChildren(_0x187c10);
  Q.hidden = false;
}
function ee() {
  let _0x52a1be = Ot();
  let _0x3c1f29 = !g() && Y;
  if (Q) {
    As(_0x52a1be ? "timeup" : _0x3c1f29 ? "lost" : "");
  }
  let _0x46c3d2 = _0x52a1be || _0x3c1f29;
  if (_0x46c3d2 !== H) {
    H = _0x46c3d2;
    document.body.classList.toggle("m-paused", _0x46c3d2);
    if (p) {
      p.pause(_0x46c3d2);
    }
  }
  Xe();
  if (ct) {
    ct.hidden = !c.user;
  }
  if (dt) {
    dt.hidden = !c.user;
  }
  te(Y ? Lt : 0);
}
var ct = null;
async function Gt() {
  if (!c.user) {
    T("login", () => Gt());
    return;
  }
  let _0xfb693 = await v("GET", "/api/telegram");
  if (_0xfb693.status === 401) {
    T("login", () => Gt());
    return;
  }
  if (_0xfb693.status !== 200) {
    $("打不开群二维码", _0xfb693.status === 0 ? "连不上服务器，请稍后再试" : _0xfb693.data && _0xfb693.data.msg || "请稍后再试");
    return;
  }
  let _0x1792bb = _0xfb693.data || {};
  if (!_0x1792bb.on) {
    $("群还没有开放", "等开放了再来看看。");
    return;
  }
  let _0x4e0b5a = _0x1792bb.title || "Telegram 5 群";
  let _0xbb66d8 = e("input", {
    type: "text",
    readonly: true,
    value: _0x1792bb.link || "",
    autocapitalize: "off",
    spellcheck: "false"
  });
  let _0x5f415c = e("button", {
    type: "button",
    class: "m-btn quiet",
    text: "复制链接",
    onclick: async () => {
      try {
        await navigator.clipboard.writeText(_0x1792bb.link || "");
      } catch {
        _0xbb66d8.select();
        try {
          document.execCommand("copy");
        } catch {}
      }
      _0x5f415c.textContent = "已复制";
    }
  });
  let _0x70354e = _0x1792bb.image ? e("img", {
    class: "m-tg-img",
    src: _0x1792bb.image,
    alt: _0x4e0b5a + " 二维码",
    loading: "lazy"
  }) : e("p", {
    class: "m-lead left",
    text: "后台还没有上传二维码。"
  });
  E("telegram", _0x4e0b5a, [e("h2", {
    class: "m-title",
    text: _0x4e0b5a
  }), e("p", {
    class: "m-lead left",
    text: "用 Telegram 扫码进群；也可以在 Telegram 里打开下面的链接。"
  }), _0x1792bb.image ? e("div", {
    class: "m-tg-code"
  }, [_0x70354e]) : _0x70354e, ...(_0x1792bb.link ? [_("群链接", _0xbb66d8, _0x5f415c)] : []), e("div", {
    class: "m-actions"
  }, [b("关闭", () => A(), "m-btn quiet")])].filter(Boolean));
}
var Ie = null;
var dt = null;
function Ds() {
  j = e("button", {
    id: "mTime",
    class: "m-time",
    type: "button",
    hidden: true,
    onclick: () => c.user ? w() : T("login", nt)
  });
  ct = e("button", {
    id: "tgBtn",
    class: "round",
    "aria-label": "Telegram 群",
    hidden: true,
    html: P.telegram,
    onclick: () => Gt()
  });
  dt = e("button", {
    id: "wishBtn",
    class: "round",
    "aria-label": "许愿池",
    hidden: true,
    html: P.wish,
    onclick: () => Ct()
  });
  Ie = e("div", {
    class: "m-bar",
    id: "mBar"
  }, [j, ct, dt, e("button", {
    id: "memberBtn",
    class: "round",
    "aria-label": "会员",
    html: P.person + "<span class=\"m-dot\" aria-hidden=\"true\"></span>",
    onclick: () => c.user ? w() : T("login", nt)
  })]);
  Q = e("div", {
    class: "m-veil",
    hidden: true
  });
  ut = e("div", {
    id: "mTrial",
    class: "m-trial",
    role: "status",
    hidden: true
  });
  document.body.append(Q, Ie, ut);
  ct.hidden = !c.user;
  dt.hidden = !c.user;
}
function Ns() {
  let _0x3d0a86 = window.visualViewport;
  if (!_0x3d0a86) {
    return;
  }
  let _0x29429d = () => document.documentElement.style.setProperty("--m-kb", Math.max(0, innerHeight - _0x3d0a86.height - _0x3d0a86.offsetTop) + "px");
  _0x3d0a86.addEventListener("resize", _0x29429d);
  _0x3d0a86.addEventListener("scroll", _0x29429d);
}
function _s() {
  if (!yt("link[data-member]")) {
    document.head.append(e("link", {
      rel: "stylesheet",
      href: new URL("./member.css", import.meta.url).href,
      "data-member": ""
    }));
  }
}
function Qs(_0x58d86e) {
  p = _0x58d86e;
  _s();
  document.body.classList.add("m-live");
  cs();
  Ds();
  ss();
  Ns();
  document.addEventListener("visibilitychange", Ps);
  ["pointerdown", "pointermove", "keydown", "wheel", "touchstart"].forEach(_0x5ace0a => addEventListener(_0x5ace0a, Ye, {
    passive: true,
    capture: true
  }));
  setInterval(Ms, 1000);
  at();
  hs();
  return {
    allow: as,
    linked: ls,
    state: c,
    refresh: () => v("POST", "/api/state"),
    openLock: Et,
    openAuth: T,
    openMemberPage: w,
    closeSheet: A,
    beat: at,
    get sheet() {
      if (D.hidden) {
        return "";
      } else {
        return wt;
      }
    },
    get veil() {
      return Qt;
    },
    get paused() {
      return H;
    },
    get trial() {
      if (N) {
        return {
          label: N.hit.label,
          left: Math.max(0, (N.until - performance.now()) / 1000)
        };
      } else {
        return null;
      }
    }
  };
}
export { Qs as install };