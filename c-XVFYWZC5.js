var G = (_0xeb2c11, _0xb7d37c) => _0xeb2c11 + (_0xb7d37c - _0xeb2c11) * 1;
var y = G(0.09, 0.079);
var pt = 0.89;
var pe = {
  from: 0.875,
  onset: 0.05,
  marks: [[1.13, 1.075], [1.45, 1.285]].map(([_0xa87f32, _0x505560]) => [_0xa87f32 * pt, _0x505560 * pt])
};
var We = (_0x2078c2, _0x368710, _0x10905b) => {
  let _0x546497 = (_0x2078c2 - _0x368710) / _0x10905b;
  if (_0x546497 <= 0) {
    return 0;
  } else if (_0x546497 >= 1) {
    return _0x10905b / 2 + (_0x2078c2 - _0x368710 - _0x10905b);
  } else {
    return _0x10905b * _0x546497 * _0x546497 * _0x546497 * (1 - _0x546497 / 2);
  }
};
var [xt, at] = (() => {
  let [[_0x581f73, _0x67a10], [_0x525fe1, _0x560c2c]] = pe.marks;
  let _0x1e1556 = (_0x581f73 - _0x67a10) / We(_0x581f73, pe.from, pe.onset);
  return [_0x1e1556, (We(_0x525fe1, pe.from, pe.onset) - (_0x525fe1 - _0x560c2c) / _0x1e1556) * 2];
})();
var yt = pe.marks[1][0] - at;
var Z = (_0x344c4b, _0xe22871 = 1) => _0x344c4b - _0xe22871 * xt * (We(_0x344c4b, pe.from, pe.onset) - We(_0x344c4b, yt, at));
var nt = _0x56e22 => (Z(_0x56e22 + 0.0001) - Z(_0x56e22 - 0.0001)) / 0.0002;
var Oe = _0x44ff40 => _0x44ff40.toFixed(5);
var kt = "\nfloat layoutRamp(float s, float s0, float r){ float t = (s - s0) / r; return t <= 0.0 ? 0.0 : t >= 1.0 ? r * 0.5 + (s - s0 - r) : r * t * t * t * (1.0 - 0.5 * t); }\nfloat bodyH(float y){ return y - " + Oe(xt * 1) + " * (layoutRamp(y, " + Oe(pe.from) + ", " + Oe(pe.onset) + ") - layoutRamp(y, " + Oe(yt) + ", " + Oe(at) + ")); }\n";
var R = [-0.004, Z(0.985), 0.012];
var ut = y + R[0];
var b0 = [0.772, 0.786];
var m0 = [Z(1.295) + 0.03, Z(1.372) - 0.015];
var bt = [G(0.3244, 0.3894), G(0.0119, 0.0143)];
var g0 = (_0x271ed0, _0x276e08, _0x24bb8c) => _0x276e08 - bt[0] * (_0x271ed0 - 0.066) + bt[1] * (_0x24bb8c - 0.04);
var K = {
  from: Z(1.07),
  to: Z(1.3),
  pivot: [0, Z(1.07), G(-0.03, -0.015)],
  back: {
    roll: 0.8,
    yaw: 0.5,
    pitch: 0.7
  }
};
var re = [K.pivot[0] - y, K.pivot[1], K.pivot[2]];
var ue = [0.5, 0.95];
var be = [0.1, 0.5];
var F = {
  near: [0.0025, 0.006],
  y: [0.855, 0.865, 0.895, 0.905],
  mirror: [0.015, 0.04]
};
var N = {
  near: [0.005, 0.01],
  y: [0.877, 0.881, 0.893, 0.9],
  share: [0.3, 0.5]
};
var Ee = {
  y: [Math.min(F.y[0], N.y[0]), Math.max(F.y[3], N.y[3])],
  x: Math.max(F.near[1], N.near[1])
};
var we = (_0xd81eb1, _0x28f8ec, _0x2d4512) => {
  let _0x543eb1 = Math.min(1, Math.max(0, (_0x2d4512 - _0xd81eb1) / (_0x28f8ec - _0xd81eb1)));
  return _0x543eb1 * _0x543eb1 * (3 - _0x543eb1 * 2);
};
var ye = {
  onset: 0.005,
  far: 0.13,
  low: 0.28,
  midY: [0.87, 0.89],
  onsetMid: 0,
  settle: 0.1
};
function mt(_0x516f92, _0x1cedd7, _0x4a12cb, _0x2bcc21, _0x876fbc) {
  let _0x5b7439 = Infinity;
  for (let _0x3e27f5 = 0; _0x3e27f5 < 4; _0x3e27f5++) {
    let _0x1b91ef = _0x516f92[_0x3e27f5 * 3];
    let _0x48ee16 = _0x516f92[_0x3e27f5 * 3 + 1];
    let _0x449b7b = _0x516f92[_0x3e27f5 * 3 + 2];
    let _0x4b2fbc = _0x516f92[_0x3e27f5 * 3 + 3] - _0x1b91ef;
    let _0x1b594a = _0x516f92[_0x3e27f5 * 3 + 4] - _0x48ee16;
    let _0x28556 = _0x516f92[_0x3e27f5 * 3 + 5] - _0x449b7b;
    let _0x183c8f = Math.min(1, Math.max(0, ((_0x1cedd7 - _0x1b91ef) * _0x4b2fbc + (_0x4a12cb - _0x48ee16) * _0x1b594a + (_0x2bcc21 - _0x449b7b) * _0x28556) / Math.max(_0x4b2fbc * _0x4b2fbc + _0x1b594a * _0x1b594a + _0x28556 * _0x28556, 1e-12)));
    let _0x51c21e = _0x1b91ef + _0x4b2fbc * _0x183c8f;
    let _0x2fa7f8 = _0x48ee16 + _0x1b594a * _0x183c8f;
    let _0x84d446 = _0x449b7b + _0x28556 * _0x183c8f;
    let _0x20865d = (_0x1cedd7 - _0x51c21e) ** 2 + (_0x4a12cb - _0x2fa7f8) ** 2 + (_0x2bcc21 - _0x84d446) ** 2;
    if (_0x20865d < _0x5b7439) {
      _0x5b7439 = _0x20865d;
      _0x876fbc[0] = _0x51c21e;
      _0x876fbc[1] = _0x2fa7f8;
      _0x876fbc[2] = _0x84d446;
    }
  }
  return _0x876fbc;
}
var Te = [0, 0, 0];
var Se = [0, 0, 0];
var Ne = [0, 0, 0];
var $e = [0, 0, 0];
function gt(_0x1133cc, _0x29b33f, _0x4dc4e5, _0x2f2e2c, _0x89da8, _0x3d3c7a = 0, _0x207cc1 = 1) {
  let _0x42292a = _0x1133cc.on * _0x2f2e2c;
  if (!(_0x42292a > 0)) {
    return;
  }
  let _0x2b778a = ye;
  let _0x375644 = 0;
  let _0x57f7ef = 0;
  let _0x2514ee = 0;
  if (_0x3d3c7a > 0) {
    let _0x689f95 = _0x2b778a.midY[1] - _0x2b778a.midY[0];
    let _0x494705 = Math.min(1, Math.max(0, (_0x29b33f[1] - _0x2b778a.midY[0]) / _0x689f95));
    _0x375644 = _0x3d3c7a * _0x494705 * _0x494705 * (3 - _0x494705 * 2);
    _0x57f7ef = _0x3d3c7a * 6 * _0x494705 * (1 - _0x494705) / _0x689f95;
    _0x2514ee = _0x29b33f[0] + y;
  }
  let _0x568a94 = _0x2514ee;
  let _0x20ce86 = 1;
  let _0x42b8cb = 0;
  let _0x168af9 = 0;
  let _0x50be2b = 1;
  let _0x5e3faa = 0;
  let _0x9634f8 = 0;
  let _0x21403c = 0;
  let _0x553f43 = 0;
  let _0x5a4636 = 0;
  if (_0x375644 < 1) {
    mt(_0x1133cc.o, _0x29b33f[0], _0x29b33f[1], _0x29b33f[2], Te);
    let _0x27fa3a = _0x29b33f[0] - Te[0];
    let _0x3242a9 = _0x29b33f[1] - Te[1];
    let _0x2463c8 = _0x29b33f[2] - Te[2];
    let _0x1a8ba6 = Math.hypot(_0x27fa3a, _0x3242a9, _0x2463c8);
    if (_0x375644 <= 0 && _0x1a8ba6 > _0x2b778a.far) {
      return;
    }
    mt(_0x1133cc.s, _0x29b33f[0], _0x29b33f[1], _0x29b33f[2], Se);
    let _0x31952a = _0x29b33f[0] - Se[0];
    let _0x2b9520 = _0x29b33f[1] - Se[1];
    let _0x174a07 = _0x29b33f[2] - Se[2];
    let _0x4bed4b = Math.hypot(_0x31952a, _0x2b9520, _0x174a07);
    let _0x483ef4 = (_0x1a8ba6 - _0x4bed4b) * 0.5;
    let _0x31c81d = Te[0] - Se[0];
    let _0x40fd2b = Te[1] - Se[1] + 1e-9;
    let _0x5a19b2 = Te[2] - Se[2];
    let _0x18e919 = Math.hypot(_0x31c81d, _0x40fd2b, _0x5a19b2);
    _0x31c81d /= _0x18e919;
    _0x40fd2b /= _0x18e919;
    _0x5a19b2 /= _0x18e919;
    let _0x2b8426 = 1 / Math.max(_0x1a8ba6, 1e-9);
    let _0x4293ae = 1 / Math.max(_0x4bed4b, 1e-9);
    let _0x1c5520 = (_0x27fa3a * _0x2b8426 - _0x31952a * _0x4293ae) * 0.5;
    let _0x5a289f = (_0x3242a9 * _0x2b8426 - _0x2b9520 * _0x4293ae) * 0.5;
    let _0x3c4823 = (_0x2463c8 * _0x2b8426 - _0x174a07 * _0x4293ae) * 0.5;
    _0x568a94 = _0x483ef4 + (_0x2514ee - _0x483ef4) * _0x375644;
    _0x20ce86 = (1 + _0x31c81d) * _0x375644 - _0x31c81d;
    _0x42b8cb = _0x40fd2b * _0x375644 - _0x40fd2b;
    _0x168af9 = _0x5a19b2 * _0x375644 - _0x5a19b2;
    _0x21403c = 1 + _0x31c81d;
    _0x553f43 = _0x40fd2b;
    _0x5a4636 = _0x5a19b2;
    _0x50be2b = _0x1c5520 + (1 - _0x1c5520) * _0x375644;
    _0x5e3faa = _0x5a289f - _0x5a289f * _0x375644 + _0x57f7ef * (_0x2514ee - _0x483ef4);
    _0x9634f8 = _0x3c4823 - _0x3c4823 * _0x375644;
  }
  let _0x4e8824 = _0x2b778a.onset * 0.5 * _0x207cc1;
  let _0x56306b = (_0x2b778a.onsetMid - _0x2b778a.onset * 0.5) * _0x207cc1;
  let _0x260078 = Math.max(_0x4e8824 + _0x56306b * _0x375644, 0.000001);
  if (_0x568a94 >= _0x260078) {
    return;
  }
  let _0x28ed86 = Math.exp(_0x568a94 / _0x260078 - 1);
  let _0x5ddf4d = _0x260078 * _0x28ed86;
  let _0x2910a3 = _0x20ce86 * _0x20ce86 + _0x42b8cb * _0x42b8cb + _0x168af9 * _0x168af9;
  let _0x18f0c0 = Math.max(_0x2910a3, 0.25);
  let _0x524192 = _0x42292a * (_0x5ddf4d - _0x568a94);
  let _0x19cc9d = _0x20ce86 / _0x18f0c0;
  let _0x1187d2 = _0x42b8cb / _0x18f0c0;
  let _0x55f6ff = _0x168af9 / _0x18f0c0;
  if (_0x4dc4e5) {
    let _0x25853a = _0x2910a3 > 0.25 ? (_0x20ce86 * _0x21403c + _0x42b8cb * _0x553f43 + _0x168af9 * _0x5a4636) * 2 : 0;
    let _0x33b1c5 = (_0x21403c - _0x19cc9d * _0x25853a) / _0x18f0c0;
    let _0x4a0b8e = (_0x553f43 - _0x1187d2 * _0x25853a) / _0x18f0c0;
    let _0x69a0e8 = (_0x5a4636 - _0x55f6ff * _0x25853a) / _0x18f0c0;
    let _0x547917 = _0x42292a * (_0x28ed86 - 1);
    let _0xd00451 = _0x42292a * _0x28ed86 * (1 - _0x568a94 / _0x260078) * _0x56306b * _0x57f7ef;
    for (let _0x29e2dc = 0; _0x29e2dc < 3; _0x29e2dc++) {
      let _0x3ff370 = _0x4dc4e5[3 + _0x29e2dc];
      Ne[_0x29e2dc] = _0x547917 * (_0x50be2b * _0x4dc4e5[_0x29e2dc] + _0x5e3faa * _0x3ff370 + _0x9634f8 * _0x4dc4e5[6 + _0x29e2dc]) + _0xd00451 * _0x3ff370 + (_0x89da8 ? (_0x5ddf4d - _0x568a94) * _0x1133cc.on * _0x89da8[_0x29e2dc] : 0);
      $e[_0x29e2dc] = _0x524192 * _0x57f7ef * _0x3ff370;
    }
    for (let _0x41369b = 0; _0x41369b < 3; _0x41369b++) {
      _0x4dc4e5[_0x41369b] += _0x19cc9d * Ne[_0x41369b] + _0x33b1c5 * $e[_0x41369b];
      _0x4dc4e5[3 + _0x41369b] += _0x1187d2 * Ne[_0x41369b] + _0x4a0b8e * $e[_0x41369b];
      _0x4dc4e5[6 + _0x41369b] += _0x55f6ff * Ne[_0x41369b] + _0x69a0e8 * $e[_0x41369b];
    }
  }
  _0x29b33f[0] += _0x19cc9d * _0x524192;
  _0x29b33f[1] += _0x1187d2 * _0x524192;
  _0x29b33f[2] += _0x55f6ff * _0x524192;
}
var x = _0x12aede => _0x12aede.toFixed(5);
var vt = _0x24aebd => "vec3(" + _0x24aebd.map(x).join(", ") + ")";
var v0 = "\nuniform mat4 uPelvisM;\nuniform float uSide;                   // +1 the body's left half, -1 its mirror image\nattribute float hipW;\nattribute vec3 hipG;\n// a turn by angle a about the unit axis k\nmat3 hipRot(vec3 k, float a){\n  float c = cos(a), s = sin(a), t = 1.0 - c;\n  return mat3(t * k.x * k.x + c, t * k.x * k.y + s * k.z, t * k.x * k.z - s * k.y,\n              t * k.x * k.y - s * k.z, t * k.y * k.y + c, t * k.y * k.z + s * k.x,\n              t * k.x * k.z + s * k.y, t * k.y * k.z - s * k.x, t * k.z * k.z + c);\n}\n// rest-pose point -> world. J = d(world) / d(rest).\nvec3 hipSkin(vec3 p, out mat3 J){\n  mat3 A = mat3(uPelvisM);\n  // (each part is skipped where it does nothing, so the many points of the body that belong to\n  // the pelvis alone, or lie below the waist, cost no more than a plain placement)\n  // the waist: above the pelvis a point turns back about the spine by its share of the waist's bend\n  vec3 q = p;\n  J = mat3(1.0);\n  vec3 wv = vec3(uPelvisM[0][3], uPelvisM[1][3], uPelvisM[2][3]);\n  float wa = length(wv);\n  if (p.y > " + x(K.from) + " && wa > 1e-7) {\n    vec3 WP = " + vt(re) + ";\n    float wt = clamp((p.y - " + x(K.from) + ") / " + x(K.to - K.from) + ", 0.0, 1.0);\n    float ws = wt * wt * (3.0 - 2.0 * wt), wd = 6.0 * wt * (1.0 - wt) / " + x(K.to - K.from) + ";\n    mat3 R = hipRot(wv / wa, ws * wa);\n    q = WP + R * (p - WP);\n    J = R + outerProduct(cross(wv, q - WP), vec3(0.0, wd, 0.0));\n  }\n  vec3 s = q;\n  if (hipW > 0.0 || dot(hipG, hipG) > 0.0) {\n    // the thigh's share: the turn from the pelvis to the thigh (about the hip joint), and where the\n    // thigh's joint sits off the pelvis' own (nowhere, once the leg hangs from the pelvis)\n    mat3 At = transpose(A), T = At * mat3(modelMatrix);\n    vec3 v = vec3(T[1][2] - T[2][1], T[2][0] - T[0][2], T[0][1] - T[1][0]);\n    float sv = length(v), ang = atan(sv, T[0][0] + T[1][1] + T[2][2] - 1.0);\n    vec3 k = sv > 1e-7 ? v / sv : vec3(1.0, 0.0, 0.0), S = " + vt(R) + ";\n    vec3 d = T * S + At * (modelMatrix[3].xyz - uPelvisM[3].xyz) - S;\n    mat3 H = hipRot(k, hipW * ang);\n    vec3 r = H * (q - S), gq = vec3(J[0][0], J[1][0], J[2][0]);\n    s = S + r + hipW * d;\n    J = H * J + outerProduct(ang * cross(k, r) + d, hipG);\n    // the crotch's skin does not cross the midline (see CROTCH): the thigh's share of the motion\n    // toward it is held back (the waist's bend above moves the midline itself, both halves alike)\n    // (a point on the midline, or a hair past it at rest, does not come any closer at all)\n    float x0 = q.x + " + x(y) + ", dx = s.x - q.x;\n    if (dx < 0.0) {\n      float on = step(1e-6, x0), u = dx / max(x0, 1e-6), th = on > 0.0 ? tanh(u) : -1.0, sc = (1.0 - th * th) * on;\n      x0 = max(x0, 0.0);\n      float ct = clamp((hipW - " + x(ue[0]) + ") / " + x(ue[1] - ue[0]) + ", 0.0, 1.0), ch = 1.0 - ct * ct * (3.0 - 2.0 * ct), cd = -6.0 * ct * (1.0 - ct) / " + x(ue[1] - ue[0]) + ";\n      // ... and all of it at the crotch's own height, where the halves meet on the middle plane (CONTACT.midY)\n      float ty, tm = rigStep(" + x(ye.midY[0]) + ", " + x(ye.midY[1]) + ", s.y, ty), c = 1.0 - (1.0 - ch) * (1.0 - tm);\n      vec3 gx = vec3(J[0][0], J[1][0], J[2][0]) - gq;       // (how dx changes; gq: how q.x does)\n      vec3 cg = (1.0 - tm) * cd * hipG + (1.0 - ch) * ty * vec3(J[0][1], J[1][1], J[2][1]);     // (how c does)\n      vec3 g = gq + c * (sc * gx + (th - u * sc) * on * gq) + (1.0 - c) * gx + (x0 * th - dx) * cg;\n      s.x = q.x + c * x0 * th + (1.0 - c) * dx;\n      J[0][0] = g.x; J[1][0] = g.y; J[2][0] = g.z;\n    }\n    // pressed against the other thigh (PRESSED): the thigh's skin, by its share; then settled (CONTACT.settle)\n    float cu = clamp((hipW - " + x(be[0]) + ") / " + x(be[1] - be[0]) + ", 0.0, 1.0);\n    float cw = cu * cu * (3.0 - 2.0 * cu);\n    vec3 cg = 6.0 * cu * (1.0 - cu) / " + x(be[1] - be[0]) + " * hipG;\n    rigContact(s, J, cw, cg, 1.0, 1.0);\n    rigContact(s, J, cw, cg, 1.0, " + x(ye.settle) + ");\n  }\n  // right under the crotch the two halves close onto the middle plane (ZIP, TIP: the skin, not its normal)\n  float zd = s.x + " + x(y) + ", za = abs(zd);\n  if (uCtOn > 0.0 && za < " + x(Ee.x) + " && s.y > " + x(Ee.y[0]) + " && s.y < " + x(Ee.y[1]) + ") {\n    float mg = 1.0 - smoothstep(" + x(F.mirror[0]) + ", " + x(F.mirror[1]) + ", length(uCtO[1] - vec3(" + x(y * -2) + " - uCtS[1].x, uCtS[1].yz)));\n    float cz = mg * smoothstep(" + x(F.y[0]) + ", " + x(F.y[1]) + ", s.y) * (1.0 - smoothstep(" + x(F.y[2]) + ", " + x(F.y[3]) + ", s.y)) * (1.0 - smoothstep(" + x(F.near[0]) + ", " + x(F.near[1]) + ", za));\n    float ct = (1.0 - mg) * (1.0 - smoothstep(" + x(N.share[0]) + ", " + x(N.share[1]) + ", hipW)) * smoothstep(" + x(N.y[0]) + ", " + x(N.y[1]) + ", s.y) * (1.0 - smoothstep(" + x(N.y[2]) + ", " + x(N.y[3]) + ", s.y)) * (1.0 - smoothstep(" + x(N.near[0]) + ", " + x(N.near[1]) + ", za));\n    float c = uCtOn * max(cz, ct);\n    if (c > 0.0) s.x = zd * (1.0 - c) - " + x(y) + ";\n  }\n  J = A * J;\n  return (uPelvisM * vec4(s, 1.0)).xyz;\n}\n// (the cofactor matrix carries the mirror's sign: uSide puts the normal back outside)\nvec3 hipNormal(mat3 J, vec3 n){ return normalize(mat3(cross(J[1], J[2]), cross(J[2], J[0]), cross(J[0], J[1])) * n) * uSide; }\n";
var Xe = _0x2d0df9 => {
  let _0x1aa3c6 = Math.cos(_0x2d0df9);
  let _0x1e9b6d = Math.sin(_0x2d0df9);
  return [_0x1aa3c6, 0, _0x1e9b6d, 0, 1, 0, -_0x1e9b6d, 0, _0x1aa3c6];
};
var Qe = _0x4531fc => {
  let _0x54999d = Math.cos(_0x4531fc);
  let _0x3a650e = Math.sin(_0x4531fc);
  return [_0x54999d, -_0x3a650e, 0, _0x3a650e, _0x54999d, 0, 0, 0, 1];
};
var et = _0x438f76 => {
  let _0x3f3e77 = Math.cos(_0x438f76);
  let _0x1c47d4 = Math.sin(_0x438f76);
  return [1, 0, 0, 0, _0x3f3e77, -_0x1c47d4, 0, _0x1c47d4, _0x3f3e77];
};
var tt = Math.PI / 180;
function ze(_0x5a50b6, _0x1a3a41) {
  let _0x3ef4ea = new Array(9);
  for (let _0x4135af = 0; _0x4135af < 3; _0x4135af++) {
    for (let _0x9ba41e = 0; _0x9ba41e < 3; _0x9ba41e++) {
      _0x3ef4ea[_0x4135af * 3 + _0x9ba41e] = _0x5a50b6[_0x4135af * 3] * _0x1a3a41[_0x9ba41e] + _0x5a50b6[_0x4135af * 3 + 1] * _0x1a3a41[3 + _0x9ba41e] + _0x5a50b6[_0x4135af * 3 + 2] * _0x1a3a41[6 + _0x9ba41e];
    }
  }
  return _0x3ef4ea;
}
var ot = (_0x2859ad, _0x270ab3, _0x1cc837, _0x340983, _0x4b35d8) => {
  _0x4b35d8[0] = _0x2859ad[0] * _0x270ab3 + _0x2859ad[4] * _0x1cc837 + _0x2859ad[8] * _0x340983 + _0x2859ad[12];
  _0x4b35d8[1] = _0x2859ad[1] * _0x270ab3 + _0x2859ad[5] * _0x1cc837 + _0x2859ad[9] * _0x340983 + _0x2859ad[13];
  _0x4b35d8[2] = _0x2859ad[2] * _0x270ab3 + _0x2859ad[6] * _0x1cc837 + _0x2859ad[10] * _0x340983 + _0x2859ad[14];
  return _0x4b35d8;
};
function w0(_0x11328a, _0x5b53f7 = 0, _0x2cde1b = null, _0x522e86 = null) {
  let _0x197335 = _0x2cde1b || {
    pelvis: new Float64Array(16),
    half: [new Float64Array(16), new Float64Array(16)],
    joints: [[0, 0, 0], [0, 0, 0]],
    yaw: 0,
    roll: 0,
    rot: null,
    waist: [0, 0, 0]
  };
  let _0x4d4345 = ot(_0x11328a[0], R[0], R[1], R[2], _0x197335.joints[0]);
  let _0x17526c = ot(_0x11328a[1], R[0], R[1], R[2], _0x197335.joints[1]);
  let _0x11a0ce = (_0x4d4345[0] + _0x17526c[0]) / 2;
  let _0x38e129 = (_0x4d4345[1] + _0x17526c[1]) / 2;
  let _0x119c13 = (_0x4d4345[2] + _0x17526c[2]) / 2;
  let _0x53715e = _0x4d4345[0] - _0x17526c[0];
  let _0x22f6e1 = _0x4d4345[1] - _0x17526c[1];
  let _0x5a5c0f = _0x4d4345[2] - _0x17526c[2];
  let _0x10f19a = Math.asin(Math.max(-0.5, Math.min(0.5, _0x22f6e1 / (ut * 2))));
  let _0x328c16 = Math.atan2(-_0x5a5c0f, _0x53715e);
  let _0x826263 = ze(ze(Xe(_0x328c16), Qe(_0x10f19a)), et(_0x5b53f7));
  _0x197335.yaw = _0x328c16;
  _0x197335.roll = _0x10f19a;
  _0x197335.rot = _0x826263;
  let _0x5cde52 = _0x197335.pelvis;
  let _0x75d5bf = [0, R[1], R[2]];
  for (let _0xf2785 = 0; _0xf2785 < 3; _0xf2785++) {
    _0x5cde52[_0xf2785 * 4] = _0x826263[_0xf2785];
    _0x5cde52[_0xf2785 * 4 + 1] = _0x826263[3 + _0xf2785];
    _0x5cde52[_0xf2785 * 4 + 2] = _0x826263[6 + _0xf2785];
    _0x5cde52[_0xf2785 * 4 + 3] = 0;
  }
  _0x5cde52[12] = _0x11a0ce - (_0x826263[0] * _0x75d5bf[0] + _0x826263[1] * _0x75d5bf[1] + _0x826263[2] * _0x75d5bf[2]);
  _0x5cde52[13] = _0x38e129 - (_0x826263[3] * _0x75d5bf[0] + _0x826263[4] * _0x75d5bf[1] + _0x826263[5] * _0x75d5bf[2]);
  _0x5cde52[14] = _0x119c13 - (_0x826263[6] * _0x75d5bf[0] + _0x826263[7] * _0x75d5bf[1] + _0x826263[8] * _0x75d5bf[2]);
  _0x5cde52[15] = 1;
  let _0x387939 = K.back;
  let _0x37ceb4 = _0x522e86 || {};
  let _0x485716 = ze(ze(ze(et(-_0x387939.pitch * _0x5b53f7), Qe(-_0x387939.roll * _0x10f19a)), Xe(-_0x387939.yaw * _0x328c16)), ze(ze(Xe((_0x37ceb4.yaw || 0) * tt), Qe((_0x37ceb4.roll || 0) * tt)), et((_0x37ceb4.pitch || 0) * tt)));
  Tt(_0x485716, _0x197335.waist);
  for (let _0x17cf8e = 0; _0x17cf8e < 2; _0x17cf8e++) {
    let _0x192c3c = _0x17cf8e === 0 ? 1 : -1;
    let _0x574017 = _0x197335.half[_0x17cf8e];
    for (let _0xa67140 = 0; _0xa67140 < 16; _0xa67140++) {
      _0x574017[_0xa67140] = _0x5cde52[_0xa67140];
    }
    _0x574017[0] *= _0x192c3c;
    _0x574017[1] *= _0x192c3c;
    _0x574017[2] *= _0x192c3c;
    _0x574017[12] += y * _0x574017[0];
    _0x574017[13] += y * _0x574017[1];
    _0x574017[14] += y * _0x574017[2];
    _0x574017[3] = _0x197335.waist[0];
    _0x574017[7] = _0x192c3c * _0x197335.waist[1];
    _0x574017[11] = _0x192c3c * _0x197335.waist[2];
    ot(_0x5cde52, _0x192c3c * ut, R[1], R[2], _0x197335.joints[_0x17cf8e]);
  }
  return _0x197335;
}
function Tt(_0x17db10, _0x1cc684) {
  let _0x4e2ae0 = _0x17db10[7] - _0x17db10[5];
  let _0x2a5c26 = _0x17db10[2] - _0x17db10[6];
  let _0x24a888 = _0x17db10[3] - _0x17db10[1];
  let _0x250789 = Math.hypot(_0x4e2ae0, _0x2a5c26, _0x24a888);
  let _0x3bf45d = Math.atan2(_0x250789, _0x17db10[0] + _0x17db10[4] + _0x17db10[8] - 1);
  let _0x2888b8 = _0x250789 > 1e-12 ? _0x3bf45d / _0x250789 : 0.5;
  _0x1cc684[0] = _0x4e2ae0 * _0x2888b8;
  _0x1cc684[1] = _0x2a5c26 * _0x2888b8;
  _0x1cc684[2] = _0x24a888 * _0x2888b8;
  return _0x1cc684;
}
function x0(_0x53f404, _0x47004f) {
  let _0x1a9a8a = _0x53f404[0] * R[0] + _0x53f404[4] * R[1] + _0x53f404[8] * R[2] + _0x53f404[12];
  let _0x5b705f = _0x53f404[1] * R[0] + _0x53f404[5] * R[1] + _0x53f404[9] * R[2] + _0x53f404[13];
  let _0x46f405 = _0x53f404[2] * R[0] + _0x53f404[6] * R[1] + _0x53f404[10] * R[2] + _0x53f404[14];
  _0x53f404[12] += _0x47004f[0] - _0x1a9a8a;
  _0x53f404[13] += _0x47004f[1] - _0x5b705f;
  _0x53f404[14] += _0x47004f[2] - _0x46f405;
  return _0x53f404;
}
function Xt(_0x482aed, _0x41c61c, _0x89692b = {
  A: new Float64Array(12),
  k: [0, 0, 0],
  ang: 0,
  d: [0, 0, 0],
  w: [0, 0, 0],
  wa: 0
}) {
  let _0x3ad788 = _0x89692b.A;
  let _0x34755b = _0x482aed;
  let _0x7e649f = _0x41c61c;
  _0x3ad788[0] = _0x7e649f[0];
  _0x3ad788[1] = _0x7e649f[4];
  _0x3ad788[2] = _0x7e649f[8];
  _0x3ad788[3] = _0x7e649f[1];
  _0x3ad788[4] = _0x7e649f[5];
  _0x3ad788[5] = _0x7e649f[9];
  _0x3ad788[6] = _0x7e649f[2];
  _0x3ad788[7] = _0x7e649f[6];
  _0x3ad788[8] = _0x7e649f[10];
  _0x3ad788[9] = _0x7e649f[12];
  _0x3ad788[10] = _0x7e649f[13];
  _0x3ad788[11] = _0x7e649f[14];
  let _0x37b45f = new Array(9);
  for (let _0x25867f = 0; _0x25867f < 3; _0x25867f++) {
    for (let _0xbc4f5b = 0; _0xbc4f5b < 3; _0xbc4f5b++) {
      _0x37b45f[_0x25867f * 3 + _0xbc4f5b] = _0x3ad788[_0x25867f] * _0x34755b[_0xbc4f5b * 4] + _0x3ad788[3 + _0x25867f] * _0x34755b[_0xbc4f5b * 4 + 1] + _0x3ad788[6 + _0x25867f] * _0x34755b[_0xbc4f5b * 4 + 2];
    }
  }
  Tt(_0x37b45f, _0x89692b.k);
  _0x89692b.ang = Math.hypot(_0x89692b.k[0], _0x89692b.k[1], _0x89692b.k[2]);
  if (_0x89692b.ang > 1e-12) {
    _0x89692b.k[0] /= _0x89692b.ang;
    _0x89692b.k[1] /= _0x89692b.ang;
    _0x89692b.k[2] /= _0x89692b.ang;
  } else {
    _0x89692b.k[0] = 1;
    _0x89692b.k[1] = _0x89692b.k[2] = 0;
  }
  let _0x1e833a = R;
  let _0x1ca954 = _0x34755b[12] - _0x3ad788[9];
  let _0x431f17 = _0x34755b[13] - _0x3ad788[10];
  let _0x518140 = _0x34755b[14] - _0x3ad788[11];
  for (let _0x37ed9e = 0; _0x37ed9e < 3; _0x37ed9e++) {
    _0x89692b.d[_0x37ed9e] = _0x37b45f[_0x37ed9e * 3] * _0x1e833a[0] + _0x37b45f[_0x37ed9e * 3 + 1] * _0x1e833a[1] + _0x37b45f[_0x37ed9e * 3 + 2] * _0x1e833a[2] + _0x3ad788[_0x37ed9e] * _0x1ca954 + _0x3ad788[3 + _0x37ed9e] * _0x431f17 + _0x3ad788[6 + _0x37ed9e] * _0x518140 - _0x1e833a[_0x37ed9e];
  }
  _0x89692b.w[0] = _0x7e649f[3];
  _0x89692b.w[1] = _0x7e649f[7];
  _0x89692b.w[2] = _0x7e649f[11];
  _0x89692b.wa = Math.hypot(_0x89692b.w[0], _0x89692b.w[1], _0x89692b.w[2]);
  return _0x89692b;
}
function wt(_0x4ee21c, _0x48f384, _0x5b346c, _0x2fc36a, _0x2b254b) {
  let _0x17dc54 = Math.cos(_0x2fc36a);
  let _0x104990 = Math.sin(_0x2fc36a);
  let _0x3ceb13 = 1 - _0x17dc54;
  _0x2b254b[0] = _0x3ceb13 * _0x4ee21c * _0x4ee21c + _0x17dc54;
  _0x2b254b[1] = _0x3ceb13 * _0x4ee21c * _0x48f384 - _0x104990 * _0x5b346c;
  _0x2b254b[2] = _0x3ceb13 * _0x4ee21c * _0x5b346c + _0x104990 * _0x48f384;
  _0x2b254b[3] = _0x3ceb13 * _0x4ee21c * _0x48f384 + _0x104990 * _0x5b346c;
  _0x2b254b[4] = _0x3ceb13 * _0x48f384 * _0x48f384 + _0x17dc54;
  _0x2b254b[5] = _0x3ceb13 * _0x48f384 * _0x5b346c - _0x104990 * _0x4ee21c;
  _0x2b254b[6] = _0x3ceb13 * _0x4ee21c * _0x5b346c - _0x104990 * _0x48f384;
  _0x2b254b[7] = _0x3ceb13 * _0x48f384 * _0x5b346c + _0x104990 * _0x4ee21c;
  _0x2b254b[8] = _0x3ceb13 * _0x5b346c * _0x5b346c + _0x17dc54;
  return _0x2b254b;
}
var V = new Float64Array(9);
var ne = new Float64Array(9);
var xe = new Float64Array(9);
var j = new Float64Array(9);
var O = [0, 0, 0];
var De = [0, 0, 0];
function Qt(_0x2ff2b6, _0x40488d, _0x5b24f2, _0x46a3f3, _0x355e07, _0x42b7b6, _0x9a901c, _0x14cc68 = null, _0x14e185 = null) {
  let _0x12d6d9 = Math.min(1, Math.max(0, (_0x5b24f2 - K.from) / (K.to - K.from)));
  let _0x1e004a = _0x12d6d9 * _0x12d6d9 * (3 - _0x12d6d9 * 2);
  let _0xc7c965 = _0x12d6d9 * 6 * (1 - _0x12d6d9) / (K.to - K.from);
  let _0x3ac177 = _0x2ff2b6.wa;
  if (_0x3ac177 > 1e-7) {
    wt(_0x2ff2b6.w[0] / _0x3ac177, _0x2ff2b6.w[1] / _0x3ac177, _0x2ff2b6.w[2] / _0x3ac177, _0x1e004a * _0x3ac177, V);
  } else {
    V.fill(0);
    V[0] = V[4] = V[8] = 1;
  }
  let _0x3620b6 = _0x40488d - re[0];
  let _0x369124 = _0x5b24f2 - re[1];
  let _0x10f04d = _0x46a3f3 - re[2];
  let _0x392d50 = re[0] + V[0] * _0x3620b6 + V[1] * _0x369124 + V[2] * _0x10f04d;
  let _0x54ed15 = re[1] + V[3] * _0x3620b6 + V[4] * _0x369124 + V[5] * _0x10f04d;
  let _0x5e3c00 = re[2] + V[6] * _0x3620b6 + V[7] * _0x369124 + V[8] * _0x10f04d;
  let _0x1d2211 = R;
  let _0x46f5d8 = _0x2ff2b6.k;
  wt(_0x46f5d8[0], _0x46f5d8[1], _0x46f5d8[2], _0x355e07 * _0x2ff2b6.ang, ne);
  let _0x293ca5 = _0x392d50 - _0x1d2211[0];
  let _0x17cf24 = _0x54ed15 - _0x1d2211[1];
  let _0x25def2 = _0x5e3c00 - _0x1d2211[2];
  let _0x2d2b59 = ne[0] * _0x293ca5 + ne[1] * _0x17cf24 + ne[2] * _0x25def2;
  let _0xacb34a = ne[3] * _0x293ca5 + ne[4] * _0x17cf24 + ne[5] * _0x25def2;
  let _0x111765 = ne[6] * _0x293ca5 + ne[7] * _0x17cf24 + ne[8] * _0x25def2;
  O[0] = _0x1d2211[0] + _0x2d2b59 + _0x355e07 * _0x2ff2b6.d[0];
  O[1] = _0x1d2211[1] + _0xacb34a + _0x355e07 * _0x2ff2b6.d[1];
  O[2] = _0x1d2211[2] + _0x111765 + _0x355e07 * _0x2ff2b6.d[2];
  let _0xffb9b0 = _0x392d50 + y;
  let _0x296de8 = null;
  let _0x112778 = O[0] - _0x392d50;
  if (_0x112778 < 0) {
    let _0x25475b = _0xffb9b0 >= 0.000001 ? 1 : 0;
    let _0x4271f2 = _0x112778 / Math.max(_0xffb9b0, 0.000001);
    let _0x3eb7cb = _0x25475b ? Math.tanh(_0x4271f2) : -1;
    let _0x455bc2 = Math.min(1, Math.max(0, (_0x355e07 - ue[0]) / (ue[1] - ue[0])));
    let _0xa2ef66 = 1 - _0x455bc2 * _0x455bc2 * (3 - _0x455bc2 * 2);
    let _0xe696dd = ye.midY[1] - ye.midY[0];
    let _0x3100be = Math.min(1, Math.max(0, (O[1] - ye.midY[0]) / _0xe696dd));
    let _0x4aa6c1 = _0x3100be * _0x3100be * (3 - _0x3100be * 2);
    let _0xb7ba33 = 1 - (1 - _0xa2ef66) * (1 - _0x4aa6c1);
    _0xffb9b0 = Math.max(_0xffb9b0, 0);
    _0x296de8 = {
      u: _0x4271f2,
      th: _0x3eb7cb,
      sc: (1 - _0x3eb7cb * _0x3eb7cb) * _0x25475b,
      on: _0x25475b,
      c: _0xb7ba33,
      ch: _0xa2ef66,
      tm: _0x4aa6c1,
      ty: _0x3100be * 6 * (1 - _0x3100be) / _0xe696dd,
      cd: _0x455bc2 * -6 * (1 - _0x455bc2) / (ue[1] - ue[0]),
      dx: _0x112778,
      x0: _0xffb9b0
    };
    O[0] = _0x392d50 + _0xb7ba33 * _0xffb9b0 * _0x3eb7cb + (1 - _0xb7ba33) * _0x112778;
  }
  let _0x5407dd = _0x2ff2b6.A;
  if (_0x14e185) {
    let _0x49376f = _0x2ff2b6.w[1] * (_0x5e3c00 - re[2]) - _0x2ff2b6.w[2] * (_0x54ed15 - re[1]);
    let _0x5b44a6 = _0x2ff2b6.w[2] * (_0x392d50 - re[0]) - _0x2ff2b6.w[0] * (_0x5e3c00 - re[2]);
    let _0x4ec4b9 = _0x2ff2b6.w[0] * (_0x54ed15 - re[1]) - _0x2ff2b6.w[1] * (_0x392d50 - re[0]);
    for (let _0x1d3a2e = 0; _0x1d3a2e < 9; _0x1d3a2e++) {
      xe[_0x1d3a2e] = V[_0x1d3a2e];
    }
    xe[1] += _0x49376f * _0xc7c965;
    xe[4] += _0x5b44a6 * _0xc7c965;
    xe[7] += _0x4ec4b9 * _0xc7c965;
    for (let _0x5d70cc = 0; _0x5d70cc < 3; _0x5d70cc++) {
      for (let _0x49b7c8 = 0; _0x49b7c8 < 3; _0x49b7c8++) {
        j[_0x5d70cc * 3 + _0x49b7c8] = ne[_0x5d70cc * 3] * xe[_0x49b7c8] + ne[_0x5d70cc * 3 + 1] * xe[3 + _0x49b7c8] + ne[_0x5d70cc * 3 + 2] * xe[6 + _0x49b7c8];
      }
    }
    if (_0x42b7b6) {
      let _0x4519f5 = _0x2ff2b6.ang * (_0x46f5d8[1] * _0x111765 - _0x46f5d8[2] * _0xacb34a) + _0x2ff2b6.d[0];
      let _0x22be48 = _0x2ff2b6.ang * (_0x46f5d8[2] * _0x2d2b59 - _0x46f5d8[0] * _0x111765) + _0x2ff2b6.d[1];
      let _0x169208 = _0x2ff2b6.ang * (_0x46f5d8[0] * _0xacb34a - _0x46f5d8[1] * _0x2d2b59) + _0x2ff2b6.d[2];
      j[0] += _0x4519f5 * _0x42b7b6[0];
      j[1] += _0x4519f5 * _0x42b7b6[1];
      j[2] += _0x4519f5 * _0x42b7b6[2];
      j[3] += _0x22be48 * _0x42b7b6[0];
      j[4] += _0x22be48 * _0x42b7b6[1];
      j[5] += _0x22be48 * _0x42b7b6[2];
      j[6] += _0x169208 * _0x42b7b6[0];
      j[7] += _0x169208 * _0x42b7b6[1];
      j[8] += _0x169208 * _0x42b7b6[2];
    }
    if (_0x296de8) {
      let {
        u: _0x2d50f5,
        th: _0x2c935d,
        sc: _0x23bbd3,
        on: _0x171f87,
        c: _0x36a58f,
        ch: _0x4b916d,
        tm: _0x480f80,
        ty: _0x421901,
        cd: _0x5c8ed3,
        dx: _0x8692f8,
        x0: _0x31b813
      } = _0x296de8;
      let _0x39e4ff = _0x31b813 * _0x2c935d - _0x8692f8;
      for (let _0x5ab820 = 0; _0x5ab820 < 3; _0x5ab820++) {
        let _0x4e1fda = xe[_0x5ab820];
        let _0x2ba238 = j[_0x5ab820] - _0x4e1fda;
        j[_0x5ab820] = _0x4e1fda + _0x36a58f * (_0x23bbd3 * _0x2ba238 + (_0x2c935d - _0x2d50f5 * _0x23bbd3) * _0x171f87 * _0x4e1fda) + (1 - _0x36a58f) * _0x2ba238 + _0x39e4ff * ((_0x42b7b6 ? (1 - _0x480f80) * _0x5c8ed3 * _0x42b7b6[_0x5ab820] : 0) + (1 - _0x4b916d) * _0x421901 * j[3 + _0x5ab820]);
      }
    }
  }
  if (_0x2ff2b6.ct) {
    let _0x14c52b = Math.min(1, Math.max(0, (_0x355e07 - be[0]) / (be[1] - be[0])));
    let _0x309a5d = _0x14c52b * 6 * (1 - _0x14c52b) / (be[1] - be[0]);
    if (_0x42b7b6) {
      De[0] = _0x309a5d * _0x42b7b6[0];
      De[1] = _0x309a5d * _0x42b7b6[1];
      De[2] = _0x309a5d * _0x42b7b6[2];
    }
    gt(_0x2ff2b6.ct, O, _0x14e185 ? j : null, _0x14c52b * _0x14c52b * (3 - _0x14c52b * 2), _0x42b7b6 ? De : null, 1);
    gt(_0x2ff2b6.ct, O, _0x14e185 ? j : null, _0x14c52b * _0x14c52b * (3 - _0x14c52b * 2), _0x42b7b6 ? De : null, 1, ye.settle);
  }
  let _0x3c50d3 = O[0] + y;
  let _0xd8b19 = Math.abs(_0x3c50d3);
  if (_0x2ff2b6.ct && _0x2ff2b6.ct.on > 0 && _0xd8b19 < Ee.x && O[1] > Ee.y[0] && O[1] < Ee.y[1]) {
    let _0x4dbd76 = _0x2ff2b6.ct.s;
    let _0x3195e3 = _0x2ff2b6.ct.o;
    let _0x2bedd9 = O[1];
    let _0x46206b = 1 - we(F.mirror[0], F.mirror[1], Math.hypot(_0x3195e3[3] - (y * -2 - _0x4dbd76[3]), _0x3195e3[4] - _0x4dbd76[4], _0x3195e3[5] - _0x4dbd76[5]));
    let _0x100144 = _0x46206b * we(F.y[0], F.y[1], _0x2bedd9) * (1 - we(F.y[2], F.y[3], _0x2bedd9)) * (1 - we(F.near[0], F.near[1], _0xd8b19));
    let _0x1ab76f = (1 - _0x46206b) * (1 - we(N.share[0], N.share[1], _0x355e07)) * we(N.y[0], N.y[1], _0x2bedd9) * (1 - we(N.y[2], N.y[3], _0x2bedd9)) * (1 - we(N.near[0], N.near[1], _0xd8b19));
    let _0x2f54be = _0x2ff2b6.ct.on * Math.max(_0x100144, _0x1ab76f);
    if (_0x2f54be > 0) {
      O[0] = _0x3c50d3 * (1 - _0x2f54be) - y;
    }
  }
  _0x9a901c[0] = _0x5407dd[0] * O[0] + _0x5407dd[1] * O[1] + _0x5407dd[2] * O[2] + _0x5407dd[9];
  _0x9a901c[1] = _0x5407dd[3] * O[0] + _0x5407dd[4] * O[1] + _0x5407dd[5] * O[2] + _0x5407dd[10];
  _0x9a901c[2] = _0x5407dd[6] * O[0] + _0x5407dd[7] * O[1] + _0x5407dd[8] * O[2] + _0x5407dd[11];
  if (!_0x14e185) {
    return _0x9a901c;
  }
  let _0x30c86f = j;
  let _0x1b8e0c = _0x14cc68[0];
  let _0x2be675 = _0x14cc68[1];
  let _0x23018b = _0x14cc68[2];
  let _0x32a2a8 = (_0x30c86f[4] * _0x30c86f[8] - _0x30c86f[5] * _0x30c86f[7]) * _0x1b8e0c - (_0x30c86f[3] * _0x30c86f[8] - _0x30c86f[5] * _0x30c86f[6]) * _0x2be675 + (_0x30c86f[3] * _0x30c86f[7] - _0x30c86f[4] * _0x30c86f[6]) * _0x23018b;
  let _0x47823f = -(_0x30c86f[1] * _0x30c86f[8] - _0x30c86f[2] * _0x30c86f[7]) * _0x1b8e0c + (_0x30c86f[0] * _0x30c86f[8] - _0x30c86f[2] * _0x30c86f[6]) * _0x2be675 - (_0x30c86f[0] * _0x30c86f[7] - _0x30c86f[1] * _0x30c86f[6]) * _0x23018b;
  let _0x4af4ae = (_0x30c86f[1] * _0x30c86f[5] - _0x30c86f[2] * _0x30c86f[4]) * _0x1b8e0c - (_0x30c86f[0] * _0x30c86f[5] - _0x30c86f[2] * _0x30c86f[3]) * _0x2be675 + (_0x30c86f[0] * _0x30c86f[4] - _0x30c86f[1] * _0x30c86f[3]) * _0x23018b;
  let _0x37dbf4 = _0x5407dd[0] * _0x32a2a8 + _0x5407dd[1] * _0x47823f + _0x5407dd[2] * _0x4af4ae;
  let _0x18d7b2 = _0x5407dd[3] * _0x32a2a8 + _0x5407dd[4] * _0x47823f + _0x5407dd[5] * _0x4af4ae;
  let _0x955697 = _0x5407dd[6] * _0x32a2a8 + _0x5407dd[7] * _0x47823f + _0x5407dd[8] * _0x4af4ae;
  let _0x2ef030 = Math.hypot(_0x37dbf4, _0x18d7b2, _0x955697) || 1;
  _0x14e185[0] = _0x37dbf4 / _0x2ef030;
  _0x14e185[1] = _0x18d7b2 / _0x2ef030;
  _0x14e185[2] = _0x955697 / _0x2ef030;
  return _0x9a901c;
}
var e0 = {
  A: new Float64Array(12),
  k: [0, 0, 0],
  ang: 0,
  d: [0, 0, 0],
  w: [0, 0, 0],
  wa: 0,
  ct: null
};
var Ie = [0, 0, 0];
var Ge = [0, 0, 0];
var He = [0, 0, 0];
var _e = [0, 0, 0];
function y0(_0x5db718, _0xf8ee1a, _0x4d09e8, _0x181e1c, _0x4d2b49, _0xa58e95, _0x3bd518, _0xbb9e7e, _0x2d490e = 0, _0x4fc4b0 = null, _0x2182e8 = null) {
  let _0x6ed114 = Xt(_0x181e1c, _0x4d2b49, e0);
  let _0x46a5b6 = _0x5db718.length / 3;
  _0x6ed114.ct = _0x2182e8;
  for (let _0x5753c8 = 0; _0x5753c8 < _0x46a5b6; _0x5753c8++) {
    let _0x933e18 = _0x5753c8 * 3;
    let _0x34416b = (_0x2d490e + _0x5753c8) * 3;
    let _0x531513 = null;
    if (_0x4fc4b0) {
      _e[0] = _0x4fc4b0[_0x933e18];
      _e[1] = _0x4fc4b0[_0x933e18 + 1];
      _e[2] = _0x4fc4b0[_0x933e18 + 2];
      _0x531513 = _e;
    }
    if (_0xbb9e7e) {
      Ge[0] = _0xf8ee1a[_0x933e18];
      Ge[1] = _0xf8ee1a[_0x933e18 + 1];
      Ge[2] = _0xf8ee1a[_0x933e18 + 2];
    }
    Qt(_0x6ed114, _0x5db718[_0x933e18], _0x5db718[_0x933e18 + 1], _0x5db718[_0x933e18 + 2], _0x4d09e8[_0x5753c8], _0x531513, Ie, Ge, _0xbb9e7e ? He : null);
    _0x3bd518[_0x34416b] = Ie[0];
    _0x3bd518[_0x34416b + 1] = Ie[1];
    _0x3bd518[_0x34416b + 2] = Ie[2];
    if (_0xbb9e7e) {
      _0xbb9e7e[_0x34416b] = He[0];
      _0xbb9e7e[_0x34416b + 1] = He[1];
      _0xbb9e7e[_0x34416b + 2] = He[2];
    }
  }
}
var je = {
  ankle: {
    label: "短袜",
    cuffY: 0.132,
    band: 0.022
  },
  crew: {
    label: "中筒袜",
    cuffY: 0.285,
    band: 0.034
  },
  knee: {
    label: "及膝袜",
    cuffY: 0.425,
    band: 0.04
  },
  jk: {
    label: "JK 小腿袜",
    cuffY: 0.46,
    band: 0.042
  },
  over: {
    label: "过膝袜",
    cuffY: 0.545,
    band: 0.05
  },
  thigh: {
    label: "大腿袜",
    cuffY: 0.7,
    band: 0.05
  },
  tights: {
    label: "连裤袜",
    cuffY: 0.7,
    band: 0.05,
    tights: true
  }
};
var zt = ["ankle", "crew", "knee", "jk", "over", "thigh", "tights"];
var Ye = {
  plain: {
    label: "纯色宽边",
    id: 0
  },
  lace: {
    label: "蕾丝花边",
    id: 1
  },
  scallop: {
    label: "扇贝缎边",
    id: 4,
    band: 0.8,
    lift: 0.02
  },
  stripes: {
    label: "双条纹",
    id: 2
  },
  jkstripe: {
    label: "JK 双白杠",
    id: 2,
    band: 0.8
  },
  rib: {
    label: "罗纹口",
    id: 3
  },
  bow: {
    label: "蝴蝶结",
    id: 0,
    bow: true
  }
};
var Pt = ["lace", "plain", "scallop", "stripes", "jkstripe", "rib", "bow"];
var Me = {
  sheer: {
    label: "薄丝",
    hint: "遇水变透",
    gloss: 1,
    sheen: 1,
    sheenPow: 2,
    wetClear: 0.66,
    wetDark: 0.45,
    shine: 0,
    pearl: 0,
    knit: 0.55,
    knitScale: 1,
    rib: 0,
    minDenier: 0,
    print: 0,
    water: {
      soak: 1,
      wick: 1,
      take: 1,
      bead: 1,
      slip: 1
    }
  },
  matte: {
    label: "哑光丝",
    hint: "柔雾质感",
    gloss: 0.25,
    sheen: 0.8,
    sheenPow: 2,
    wetClear: 0.66,
    wetDark: 0.45,
    shine: 0,
    pearl: 0,
    knit: 0.55,
    knitScale: 1,
    rib: 0,
    minDenier: 0,
    print: 0,
    water: {
      soak: 1,
      wick: 1,
      take: 1,
      bead: 1,
      slip: 1
    }
  },
  gloss: {
    label: "油亮",
    hint: "水珠更圆更滑",
    gloss: 2.2,
    sheen: 1.5,
    sheenPow: 2.4,
    wetClear: 0.6,
    wetDark: 0.38,
    shine: 0.2,
    pearl: 0,
    knit: 0.35,
    knitScale: 1,
    rib: 0,
    minDenier: 0,
    print: 0,
    water: {
      soak: 0.6,
      wick: 0.8,
      take: 0.8,
      bead: 1.5,
      slip: 1.35,
      shed: 0.06
    }
  },
  pearl: {
    label: "珠光",
    hint: "沾水更闪",
    gloss: 1.4,
    sheen: 1.3,
    sheenPow: 2,
    wetClear: 0.62,
    wetDark: 0.4,
    shine: 0.06,
    pearl: 1,
    knit: 0.45,
    knitScale: 1,
    rib: 0,
    minDenier: 0,
    print: 0,
    water: {
      soak: 0.9,
      wick: 1,
      take: 1,
      bead: 1.1,
      slip: 1
    }
  },
  velvet: {
    label: "天鹅绒",
    hint: "遇水变深",
    gloss: 0.1,
    sheen: 2.3,
    sheenPow: 1.3,
    wetClear: 0.1,
    wetDark: 0.6,
    shine: 0,
    pearl: 0,
    knit: 0.18,
    knitScale: 1,
    rib: 0,
    minDenier: 230,
    print: 1,
    water: {
      soak: 1.7,
      wick: 1.5,
      take: 1.2,
      bead: 0.55,
      slip: 0.8
    }
  },
  cotton: {
    label: "棉袜",
    hint: "吸水很快",
    gloss: 0,
    sheen: 0.5,
    sheenPow: 2,
    wetClear: 0.2,
    wetDark: 0.5,
    shine: 0,
    pearl: 0,
    knit: 1,
    knitScale: 0.42,
    rib: 1,
    minDenier: 330,
    print: 1,
    water: {
      soak: 3.2,
      wick: 2.6,
      take: 1.5,
      bead: 0.16,
      slip: 0.6
    }
  },
  latex: {
    label: "漆皮",
    hint: "完全不吸水",
    gloss: 0.7,
    sheen: 0.5,
    sheenPow: 3,
    wetClear: 0,
    wetDark: 0,
    shine: 1,
    pearl: 0,
    knit: 0,
    knitScale: 1,
    rib: 0,
    minDenier: 900,
    print: 1,
    water: {
      soak: 0,
      wick: 0,
      take: 0,
      bead: 2.6,
      slip: 2.2,
      shed: 0.55
    }
  }
};
var Lt = ["sheer", "matte", "gloss", "pearl", "velvet", "cotton", "latex"];
var Et = [15, 40, 70, 120];
var Je = {
  none: {
    label: "素面",
    id: 0
  },
  dots: {
    label: "波点",
    id: 1
  },
  argyle: {
    label: "菱格",
    id: 2
  },
  net: {
    label: "网袜",
    id: 3
  },
  hoops: {
    label: "横条纹",
    id: 4
  },
  pins: {
    label: "竖条纹",
    id: 5
  },
  seam: {
    label: "后中缝",
    id: 6
  },
  hearts: {
    label: "爱心",
    id: 7
  },
  stars: {
    label: "星星",
    id: 8
  },
  lace: {
    label: "全蕾丝",
    id: 9
  },
  fade: {
    label: "渐变",
    id: 10
  },
  paws: {
    label: "猫爪",
    id: 11
  }
};
var Ct = ["none", "dots", "argyle", "net", "hoops", "pins", "seam", "hearts", "stars", "paws", "lace", "fade"];
var Ve = {
  none: {
    label: "无",
    id: 0
  },
  hearts: {
    label: "爱心",
    id: 1
  },
  stars: {
    label: "星星",
    id: 2
  },
  paws: {
    label: "猫爪",
    id: 3
  },
  words: {
    label: "泰丝",
    id: 4
  }
};
var At = ["none", "hearts", "stars", "paws", "words"];
var Pe = {
  ink: {
    label: "墨黑",
    dye: "#141318",
    shade: [0.62, 0.6, 0.72],
    through: 0.1,
    sheen: "#b8b2cf",
    sheenAmt: 0.26,
    outline: "#141218",
    stripe: 1
  },
  smoke: {
    label: "烟灰",
    dye: "#6c7381",
    shade: [0.6, 0.65, 0.78],
    through: 0.14,
    sheen: "#e9eff9",
    sheenAmt: 0.36,
    outline: "#353a44",
    stripe: 0.9
  },
  ivory: {
    label: "雪白",
    dye: "#f4f1f3",
    shade: [0.84, 0.8, 0.92],
    through: 0,
    sheen: "#ffffff",
    sheenAmt: 0.22,
    outline: "#9b90a3",
    stripe: 0.4
  },
  nude: {
    label: "肤色",
    dye: "#dba585",
    shade: [0.82, 0.62, 0.5],
    through: 0.42,
    sheen: "#fff3e9",
    sheenAmt: 0.34,
    outline: "#8a5a44",
    stripe: 0.8
  },
  coffee: {
    label: "咖啡",
    dye: "#5a3a2c",
    shade: [0.7, 0.58, 0.56],
    through: 0.3,
    sheen: "#e8cdbb",
    sheenAmt: 0.3,
    outline: "#2e1c15",
    stripe: 0.95
  },
  wine: {
    label: "酒红",
    dye: "#6e1b2e",
    shade: [0.66, 0.52, 0.66],
    through: 0.26,
    sheen: "#f0b9c4",
    sheenAmt: 0.3,
    outline: "#360c16",
    stripe: 0.95
  },
  sakura: {
    label: "樱粉",
    dye: "#f3b3c6",
    shade: [0.86, 0.7, 0.8],
    through: 0.3,
    sheen: "#fff0f4",
    sheenAmt: 0.3,
    outline: "#a8627a",
    stripe: 0.6
  },
  taro: {
    label: "香芋紫",
    dye: "#b49ad6",
    shade: [0.76, 0.7, 0.9],
    through: 0.24,
    sheen: "#f3ecff",
    sheenAmt: 0.32,
    outline: "#62508a",
    stripe: 0.7
  },
  mist: {
    label: "雾蓝",
    dye: "#8fb4de",
    shade: [0.7, 0.76, 0.92],
    through: 0.2,
    sheen: "#eef6ff",
    sheenAmt: 0.32,
    outline: "#44628c",
    stripe: 0.7
  },
  bluewhite: {
    label: "蓝白",
    dye: "#5f93d4",
    shade: [0.68, 0.76, 0.94],
    through: 0.18,
    sheen: "#eaf4ff",
    sheenAmt: 0.32,
    outline: "#20456e",
    stripe: 0.75
  },
  navy: {
    label: "藏青",
    dye: "#1f2a4d",
    shade: [0.6, 0.62, 0.8],
    through: 0.14,
    sheen: "#b9c4ea",
    sheenAmt: 0.28,
    outline: "#10162b",
    stripe: 1
  },
  forest: {
    label: "墨绿",
    dye: "#254a3c",
    shade: [0.6, 0.7, 0.7],
    through: 0.18,
    sheen: "#c2e3d4",
    sheenAmt: 0.28,
    outline: "#11261e",
    stripe: 0.95
  },
  cherry: {
    label: "正红",
    dye: "#c22a3a",
    shade: [0.72, 0.52, 0.6],
    through: 0.3,
    sheen: "#ffd0d4",
    sheenAmt: 0.3,
    outline: "#5e0f18",
    stripe: 0.85
  }
};
var Rt = ["ink", "smoke", "ivory", "nude", "coffee", "wine", "cherry", "sakura", "taro", "mist", "bluewhite", "navy", "forest"];
var lt = _0x348029 => {
  let _0x2912b5 = parseInt(_0x348029.slice(1), 16);
  return [(_0x2912b5 >> 16) / 255, (_0x2912b5 >> 8 & 255) / 255, (_0x2912b5 & 255) / 255];
};
var St = _0x33b8b7 => "#" + _0x33b8b7.map(_0x1eca03 => Math.round(Math.min(1, Math.max(0, _0x1eca03)) * 255).toString(16).padStart(2, "0")).join("");
var Ue = (_0x218054, _0x1d49bb, _0x5c2f1b) => _0x218054.map((_0x2055d2, _0x3a6bc1) => _0x2055d2 + (_0x1d49bb[_0x3a6bc1] - _0x2055d2) * _0x5c2f1b);
function t0(_0x5e519b) {
  let _0x1efd3d = lt(_0x5e519b);
  let _0x35ce43 = Math.max(..._0x1efd3d);
  let _0x2d0806 = Math.min(..._0x1efd3d);
  let _0x349fdf = _0x1efd3d[0] * 0.2126 + _0x1efd3d[1] * 0.7152 + _0x1efd3d[2] * 0.0722;
  let _0x564eb6 = _0x35ce43 > 0.001 ? (_0x35ce43 - _0x2d0806) / _0x35ce43 : 0;
  let _0xbff101 = _0x1efd3d.map(_0x3f6e48 => _0x35ce43 > 0.001 ? _0x3f6e48 / _0x35ce43 : 1);
  let _0x4370f7 = Ue(Ue([0.62, 0.6, 0.72], [0.84, 0.8, 0.92], _0x349fdf), _0xbff101.map(_0x4b1e85 => 0.5 + _0x4b1e85 * 0.38), _0x564eb6 * 0.55);
  return {
    dye: _0x5e519b,
    shade: _0x4370f7,
    through: 0.08 + _0x564eb6 * 0.34 * (1 - _0x349fdf * 0.45),
    sheen: St(Ue(_0x1efd3d, [1, 1, 1], 0.78)),
    sheenAmt: 0.24 + (1 - Math.abs(_0x349fdf * 2 - 1)) * 0.1,
    outline: St(Ue(_0x1efd3d.map(_0x98777f => _0x98777f * 0.45), [0.08, 0.07, 0.09], _0x349fdf < 0.15 ? 0.6 : 0)),
    stripe: 1 - _0x349fdf * 0.6
  };
}
var rt = _0x5c7e4c => Pe[_0x5c7e4c] || t0(_0x5c7e4c);
function o0(_0x30cf4b) {
  let _0x6a3eda = lt(rt(_0x30cf4b).dye);
  if (_0x6a3eda[0] * 0.2126 + _0x6a3eda[1] * 0.7152 + _0x6a3eda[2] * 0.0722 > 0.72) {
    return "#f29bb4";
  } else {
    return "#f6f3f4";
  }
}
var a0 = {
  length: "thigh",
  cuff: "lace",
  garter: false,
  material: "sheer",
  denier: 40,
  pattern: "none",
  color: "ink",
  secret: "none",
  wetColor: null
};
var n0 = _0x3d6beb => ({
  ...a0,
  ..._0x3d6beb,
  cuffAt: Number.isFinite(_0x3d6beb?.cuffAt) ? _0x3d6beb.cuffAt : null
});
var Bt = {
  classic: "经典",
  sweet: "清甜",
  bold: "大胆",
  water: "玩水"
};
var it = [{
  name: "夜色",
  style: "classic",
  pose: "lean",
  both: {
    length: "thigh",
    cuff: "scallop",
    garter: true,
    material: "sheer",
    denier: 40,
    color: "ink"
  },
  panty: {
    cut: "french",
    fabric: "satin",
    color: "ink",
    bow: false,
    belt: "satin"
  }
}, {
  name: "裸感",
  style: "classic",
  pose: "step",
  both: {
    length: "tights",
    material: "gloss",
    denier: 15,
    color: "nude"
  },
  panty: {
    cut: "bikini",
    fabric: "satin",
    color: "#ecd3c0",
    trimWaist: "clean",
    trimLeg: "clean",
    bow: false
  }
}, {
  name: "绯红",
  style: "classic",
  pose: "kneein",
  both: {
    length: "thigh",
    cuff: "lace",
    garter: true,
    material: "sheer",
    denier: 15,
    pattern: "seam",
    color: "wine"
  },
  panty: {
    cut: "highcut",
    fabric: "lace",
    color: "wine"
  }
}, {
  name: "初雪",
  style: "classic",
  pose: "tiptoe",
  both: {
    length: "thigh",
    cuff: "lace",
    material: "sheer",
    denier: 15,
    color: "ivory"
  },
  panty: {
    cut: "bikini",
    fabric: "satin",
    color: "ivory",
    trimWaist: "lace",
    trimLeg: "lace",
    bow: true
  }
}, {
  name: "烟灰",
  style: "classic",
  pose: "crossed",
  both: {
    length: "tights",
    material: "matte",
    denier: 40,
    color: "smoke"
  },
  panty: {
    cut: "highwaist",
    fabric: "satin",
    color: "smoke",
    bow: false
  }
}, {
  name: "奶白",
  style: "sweet",
  pose: "together",
  both: {
    length: "over",
    cuff: "plain",
    material: "velvet",
    denier: 70,
    color: "ivory"
  },
  panty: {
    cut: "brief",
    fabric: "cotton",
    color: "ivory",
    bow: true
  }
}, {
  name: "蓝白",
  style: "sweet",
  pose: "pigeon",
  both: {
    length: "over",
    cuff: "plain",
    material: "cotton",
    pattern: "hoops",
    color: "mist"
  },
  panty: {
    cut: "brief",
    fabric: "cotton",
    color: "mist",
    print: "stripes"
  }
}, {
  name: "樱色",
  style: "sweet",
  pose: "kneein",
  both: {
    length: "thigh",
    cuff: "bow",
    material: "sheer",
    denier: 15,
    color: "sakura"
  },
  panty: {
    cut: "frill",
    fabric: "cotton",
    color: "sakura"
  }
}, {
  name: "学院",
  style: "sweet",
  pose: "step",
  both: {
    length: "knee",
    cuff: "stripes",
    material: "cotton",
    color: "navy"
  },
  panty: {
    cut: "boyshort",
    fabric: "rib",
    color: "ivory"
  }
}, {
  name: "渔网",
  style: "bold",
  pose: "crossed",
  both: {
    length: "thigh",
    cuff: "lace",
    garter: true,
    material: "sheer",
    denier: 40,
    pattern: "net",
    color: "ink"
  },
  panty: {
    cut: "tie",
    fabric: "satin",
    color: "ink"
  }
}, {
  name: "漆皮",
  style: "bold",
  pose: "step",
  both: {
    length: "thigh",
    cuff: "plain",
    material: "latex",
    color: "ink"
  },
  panty: {
    cut: "highcut",
    fabric: "latex",
    color: "ink"
  }
}, {
  name: "红与黑",
  style: "bold",
  pose: "arch",
  both: {
    length: "thigh",
    cuff: "plain",
    garter: true,
    material: "sheer",
    denier: 15,
    pattern: "seam",
    color: "ink"
  },
  panty: {
    cut: "highwaist",
    fabric: "satin",
    color: "cherry"
  }
}, {
  name: "湿透白丝",
  style: "water",
  pose: "arch",
  both: {
    length: "tights",
    material: "sheer",
    denier: 15,
    color: "ivory"
  },
  panty: {
    cut: "brief",
    fabric: "cotton",
    color: "ivory"
  }
}, {
  name: "遇水显形",
  style: "water",
  pose: "together",
  both: {
    length: "thigh",
    cuff: "plain",
    material: "velvet",
    denier: 70,
    color: "ivory",
    secret: "hearts"
  },
  panty: {
    cut: "brief",
    fabric: "cotton",
    color: "ivory"
  }
}, {
  name: "遇水变色",
  style: "water",
  pose: "tiptoe",
  both: {
    length: "over",
    cuff: "rib",
    material: "cotton",
    color: "ivory",
    wetColor: "sakura"
  },
  panty: {
    cut: "boyshort",
    fabric: "rib",
    color: "ivory"
  }
}, {
  name: "JK 蓝白",
  style: "sweet",
  pose: "pigeon",
  both: {
    length: "jk",
    cuff: "jkstripe",
    material: "cotton",
    denier: 60,
    pattern: "none",
    color: "navy"
  },
  panty: {
    cut: "boyshort",
    fabric: "cotton",
    color: "bluewhite",
    print: "stripes",
    trimWaist: "elastic",
    trimLeg: "elastic",
    bow: false
  }
}, {
  name: "黑丝通勤",
  style: "classic",
  pose: "step",
  both: {
    length: "knee",
    cuff: "plain",
    material: "matte",
    denier: 40,
    color: "ink"
  },
  panty: {
    cut: "brief",
    fabric: "cotton",
    color: "ivory"
  }
}, {
  name: "雾蓝日常",
  style: "classic",
  pose: "together",
  both: {
    length: "crew",
    cuff: "rib",
    material: "cotton",
    denier: 70,
    color: "mist"
  },
  panty: {
    cut: "boyshort",
    fabric: "rib",
    color: "bluewhite",
    print: "stripes"
  }
}, {
  name: "酒红晚宴",
  style: "classic",
  pose: "lean",
  both: {
    length: "thigh",
    cuff: "lace",
    material: "gloss",
    denier: 15,
    color: "wine"
  },
  panty: {
    cut: "french",
    fabric: "satin",
    color: "wine",
    trimWaist: "lace",
    trimLeg: "lace"
  }
}, {
  name: "奶油白",
  style: "sweet",
  pose: "tiptoe",
  both: {
    length: "knee",
    cuff: "scallop",
    material: "pearl",
    denier: 40,
    color: "ivory"
  },
  panty: {
    cut: "bikini",
    fabric: "cotton",
    color: "ivory",
    print: "dots",
    bow: true
  }
}, {
  name: "薄荷糖",
  style: "sweet",
  pose: "pigeon",
  both: {
    length: "crew",
    cuff: "stripes",
    material: "matte",
    denier: 40,
    color: "mist"
  },
  panty: {
    cut: "brief",
    fabric: "cotton",
    color: "mist",
    print: "hearts",
    bow: "small"
  }
}, {
  name: "草莓牛奶",
  style: "sweet",
  pose: "kneein",
  both: {
    length: "ankle",
    cuff: "bow",
    material: "cotton",
    denier: 70,
    color: "sakura"
  },
  panty: {
    cut: "frill",
    fabric: "satin",
    color: "sakura",
    trimWaist: "frill",
    trimLeg: "frill"
  }
}, {
  name: "深海网纹",
  style: "bold",
  pose: "crossed",
  both: {
    length: "thigh",
    cuff: "plain",
    material: "sheer",
    denier: 15,
    pattern: "net",
    color: "navy"
  },
  panty: {
    cut: "highcut",
    fabric: "lace",
    color: "ink",
    print: "none"
  }
}, {
  name: "亮漆红唇",
  style: "bold",
  pose: "arch",
  both: {
    length: "over",
    cuff: "plain",
    material: "latex",
    color: "cherry"
  },
  panty: {
    cut: "highcut",
    fabric: "latex",
    color: "cherry"
  }
}, {
  name: "珠光黑",
  style: "bold",
  pose: "wide",
  both: {
    length: "tights",
    material: "pearl",
    denier: 15,
    pattern: "dots",
    color: "ink"
  },
  panty: {
    cut: "cheeky",
    fabric: "satin",
    color: "ink",
    print: "stars"
  }
}, {
  name: "雨夜白丝",
  style: "water",
  pose: "vstep",
  both: {
    length: "knee",
    material: "sheer",
    denier: 15,
    color: "ivory"
  },
  panty: {
    cut: "brief",
    fabric: "cotton",
    color: "ivory"
  }
}, {
  name: "显形猫爪",
  style: "water",
  pose: "side",
  both: {
    length: "thigh",
    material: "velvet",
    denier: 70,
    color: "ivory",
    secret: "paws"
  },
  panty: {
    cut: "boyshort",
    fabric: "cotton",
    color: "ivory",
    print: "paws"
  }
}, {
  name: "樱色湿身",
  style: "water",
  pose: "heelup",
  both: {
    length: "over",
    cuff: "rib",
    material: "cotton",
    denier: 70,
    color: "ivory",
    wetColor: "sakura"
  },
  panty: {
    cut: "bikini",
    fabric: "swim",
    color: "sakura"
  }
}];
var T0 = it[0];
var r0 = [{
  leg: "ink",
  panty: ["ink", "ink", "wine"]
}, {
  leg: "ivory",
  panty: ["ivory", "ivory", "sakura"]
}, {
  leg: "nude",
  panty: ["ivory", "#ecd3c0", "ink"]
}, {
  leg: "wine",
  panty: ["wine", "ink"]
}, {
  leg: "smoke",
  panty: ["smoke", "ivory", "ink"]
}, {
  leg: "coffee",
  panty: ["ink", "ivory"]
}, {
  leg: "sakura",
  panty: ["sakura", "ivory"]
}, {
  leg: "navy",
  panty: ["ivory", "navy"]
}];
function S0(_0x3330b9 = Math.random) {
  let _0x1af977 = _0x3c829d => _0x3c829d[Math.floor(_0x3330b9() * _0x3c829d.length)];
  let _0xd6cef3 = _0x1af977(["lace", "lace", "satin", "satin", "cotton"]);
  if (_0xd6cef3 === "cotton") {
    let _0x64e6d1 = _0x1af977(["ivory", "ivory", "smoke", "navy", "ink", "sakura", "mist"]);
    let _0x3c523e = _0x64e6d1 === "ink" || _0x64e6d1 === "navy";
    let _0x2b80fc = _0x1af977(["cotton", "cotton", "rib"]);
    return {
      both: {
        length: _0x1af977(["knee", "over", "over", "crew"]),
        cuff: _0x1af977(["plain", "rib", "stripes"]),
        material: _0x1af977(["cotton", "cotton", "velvet"]),
        denier: 70,
        color: _0x64e6d1
      },
      panty: {
        cut: _0x1af977(_0x2b80fc === "rib" ? ["boyshort", "brief"] : ["brief", "brief", "boyshort", "bikini"]),
        fabric: _0x2b80fc,
        color: _0x1af977(_0x3c523e ? ["ivory", "smoke"] : [_0x64e6d1, "ivory"])
      }
    };
  }
  let _0x1380ab = _0x1af977(r0);
  let _0x528082 = _0x3330b9() < (_0xd6cef3 === "lace" ? 0.5 : 0.25);
  let _0x4b2f51 = _0x528082 ? "thigh" : _0x1af977(["thigh", "thigh", "tights", "over"]);
  return {
    both: {
      length: _0x4b2f51,
      garter: _0x528082,
      cuff: _0x4b2f51 === "tights" ? "plain" : _0x1af977(_0xd6cef3 === "lace" ? ["lace", "lace", "plain"] : ["plain", "lace", "bow"]),
      material: _0x1af977(["sheer", "sheer", "sheer", "matte", "gloss", "pearl"]),
      denier: _0x1af977([15, 15, 40, 40, 70]),
      pattern: _0x528082 && _0x3330b9() < 0.3 ? "seam" : _0x3330b9() < 0.12 ? _0x1af977(["net", "pins", "dots", "fade"]) : "none",
      color: _0x1380ab.leg
    },
    panty: {
      cut: _0x1af977(_0xd6cef3 === "lace" ? ["cheeky", "highcut", "bikini", "highwaist"] : ["bikini", "highcut", "tie", "highwaist", "brief"]),
      fabric: _0xd6cef3,
      color: _0x1af977(_0x1380ab.panty)
    }
  };
}
function z0(_0x5f5ce3) {
  let _0x3892d4 = n0(_0x5f5ce3);
  let _0x545640 = je[_0x3892d4.length] || je.thigh;
  let _0x113e25 = Ye[_0x3892d4.cuff] || Ye.plain;
  let _0xbac667 = Me[_0x3892d4.material] || Me.sheer;
  let _0x3f23d8 = Je[_0x3892d4.pattern] || Je.none;
  let _0x4ddd9b = rt(_0x3892d4.color);
  let _0x2aff70 = !!_0x545640.tights;
  let _0x40eab7 = _0x545640.cuffY + (_0x3892d4.length === "thigh" && _0x113e25.lift || 0);
  let _0x3bf68a = !_0x2aff70 && _0x3892d4.cuffAt !== null ? Math.max(0.11, Math.min(_0x40eab7 + 0.05, _0x3892d4.cuffAt)) : _0x40eab7;
  let _0x356f01 = Ve[_0x3892d4.secret] || Ve.none;
  let _0x231c48 = lt(_0x4ddd9b.dye).reduce((_0xfb1dff, _0x5379ae, _0x4ee76a) => _0xfb1dff + _0x5379ae * [0.2126, 0.7152, 0.0722][_0x4ee76a], 0);
  return {
    spec: _0x3892d4,
    dye: _0x4ddd9b.dye,
    dye2: o0(_0x3892d4.color),
    sheen: _0x4ddd9b.sheen,
    shade: _0x4ddd9b.shade,
    through: _0x4ddd9b.through,
    sheenAmt: _0x4ddd9b.sheenAmt * _0xbac667.sheen,
    stripe: _0x4ddd9b.stripe,
    outline: _0x4ddd9b.outline,
    denier: Math.max(_0x3892d4.denier, _0xbac667.minDenier),
    pattern: _0x3f23d8.id,
    gloss: _0xbac667.gloss,
    natural: _0x40eab7,
    cuffY: _0x3bf68a,
    slack: Math.max(0, _0x40eab7 - _0x3bf68a),
    hasCuff: _0x2aff70 ? 0 : 1,
    cuff: _0x113e25.id,
    band: _0x545640.band * (_0x113e25.band || 1),
    bow: !!_0x113e25.bow && !_0x2aff70,
    garter: _0x3892d4.garter && _0x3892d4.length === "thigh" && _0x3892d4.cuffAt === null ? 1 : 0,
    mat: [_0xbac667.wetClear, _0xbac667.wetDark, _0xbac667.shine, _0xbac667.pearl],
    mat2: [_0xbac667.knit, _0xbac667.rib, _0xbac667.sheenPow, _0xbac667.knitScale],
    print: _0xbac667.print,
    secret: _0x356f01.id,
    secretColor: _0x231c48 > 0.55 ? "#e8456e" : "#ffd7e2",
    wetDye: _0x3892d4.wetColor ? rt(_0x3892d4.wetColor).dye : null,
    tights: _0x2aff70,
    skinVisible: !_0x2aff70,
    fade0: _0x2aff70 ? 0.7 : 0.79,
    fade1: _0x2aff70 ? 0.812 : 0.868,
    water: _0xbac667.water
  };
}
var L = _0x14b3e6 => _0x14b3e6.toFixed(4);
var l0 = 0.2 / (Z(1.1) - Z(0.9));
var Fe = {
  brief: {
    label: "三角",
    top: [1.076, 0.1, 0.006, 0],
    legF: [0.885, 0.105, 1],
    legB: [0.888, 0.1, 2.2],
    trim: ["elastic", "elastic"],
    bow: true
  },
  bikini: {
    label: "低腰",
    top: [1.022, 0.06, 0.012, 0],
    legF: [0.885, 0.118, 0.9],
    legB: [0.888, 0.112, 1.7],
    trim: ["piping", "piping"]
  },
  highcut: {
    label: "高叉",
    top: [1.098, 0.05, 0.02, 0],
    legF: [0.885, 0.185, 0.85],
    legB: [0.888, 0.18, 1.5],
    trim: ["clean", "clean"]
  },
  boyshort: {
    label: "平角",
    top: [1.046, 0.08, 0, 0],
    legF: [0.86, -0.003, 1],
    legB: [0.864, 0, 1],
    trim: ["rib", "elastic"]
  },
  highwaist: {
    label: "高腰",
    top: [1.2102, 0.02, 0, 0],
    legF: [0.885, 0.125, 1],
    legB: [0.888, 0.105, 2.2],
    trim: ["elastic", "lace"]
  },
  tie: {
    label: "系带",
    top: [1.02, 0.05, 0.016, 0],
    legF: [0.885, 0.176, 0.9],
    legB: [0.888, 0.168, 1.6],
    string: G(0.118, 0.105),
    trim: ["piping", "piping"],
    sideBows: true
  },
  cheeky: {
    label: "半包",
    top: [1.036, 0.07, 0.008, 0],
    legF: [0.885, 0.112, 0.95],
    legB: [0.888, 0.128, 1.45],
    trim: ["lace", "lace"],
    bow: true
  },
  french: {
    label: "法式",
    top: [1.1235, 0.06, 0.026, 0],
    legF: [0.885, 0.4, 1.2, 0.018],
    legB: [0.888, 0.21, 2.2, 0.018],
    trim: ["scallop", "scallop"]
  },
  frill: {
    label: "花边",
    top: [1.066, 0.09, 0.004, 0],
    legF: [0.885, 0.108, 1],
    legB: [0.888, 0.1, 2],
    trim: ["picot", "frill"],
    bow: true
  }
};
var Dt = ["brief", "bikini", "highcut", "boyshort", "highwaist", "tie", "cheeky", "french", "frill"];
var le = {
  clean: {
    label: "无痕",
    id: 0,
    width: 0.004
  },
  elastic: {
    label: "松紧",
    id: 1,
    width: 0.0075
  },
  picot: {
    label: "小花边",
    id: 2,
    width: 0.007
  },
  lace: {
    label: "蕾丝",
    id: 3,
    width: 0.018
  },
  rib: {
    label: "罗纹",
    id: 4,
    width: 0.024
  },
  frill: {
    label: "荷叶",
    id: 5,
    width: 0.015
  },
  piping: {
    label: "撞色",
    id: 6,
    width: 0.0055
  },
  scallop: {
    label: "扇贝边",
    id: 7,
    width: 0.003
  }
};
var qe = {
  period: 0.0055,
  depth: 0.0015,
  stitch: 0.0011
};
var E0 = "\nconst float STITCH_TONE = 0.11;\nvec2 scallopAt(float s, float d, float px){\n  float near = 1.0 - smoothstep(0.18, 0.40, px / " + L(qe.period) + ");\n  float arch = abs(sin(3.14159265 * s / " + L(qe.period) + "));\n  float cut = " + L(qe.depth) + " * mix(0.363, 1.0 - arch, near);\n  float row = 1.0 - aastep(0.00018, abs(d - " + L(qe.depth + qe.stitch) + "));\n  return vec2(aastep(cut, d), row * mix(0.55, step(0.45, fract(s / 0.0018)), near));\n}\n";
var se = {
  cotton: {
    label: "棉",
    hint: "吸水最快，湿处明显变深",
    id: 0,
    gloss: 0,
    sheen: 0.1,
    wetDark: 0.2,
    wetClear: 0.16,
    wetShine: 0.14,
    tide: 0.15,
    edge: [0.03, 0.3],
    water: {
      soak: 3.4,
      wick: 2.8,
      take: 1.6,
      bead: 0.12,
      slip: 0.5,
      dry: 0.55
    }
  },
  rib: {
    label: "罗纹棉",
    hint: "厚一些，水顺着罗纹往下渗",
    id: 1,
    gloss: 0,
    sheen: 0.08,
    wetDark: 0.24,
    wetClear: 0.06,
    wetShine: 0.12,
    tide: 0.18,
    edge: [0.03, 0.27],
    water: {
      soak: 2.6,
      wick: 2.2,
      take: 1.4,
      bead: 0.2,
      slip: 0.5,
      dry: 0.5
    }
  },
  satin: {
    label: "缎面",
    hint: "水珠先挂住再慢慢洇开，湿了更亮",
    id: 2,
    gloss: 0.1,
    sheen: 0.3,
    wetDark: 0.34,
    wetClear: 0.05,
    wetShine: 0.6,
    tide: 0.1,
    edge: [0.04, 0.26],
    water: {
      soak: 0.5,
      wick: 0.7,
      take: 0.6,
      bead: 1.6,
      slip: 1.5,
      shed: 0.03,
      dry: 1.2
    }
  },
  lace: {
    label: "蕾丝",
    hint: "网眼不存水，花纹处颜色变深",
    id: 3,
    gloss: 0.04,
    sheen: 0.16,
    wetDark: 0.24,
    wetClear: 0.1,
    wetShine: 0.45,
    tide: 0.35,
    edge: [0.05, 0.2],
    water: {
      soak: 1.3,
      wick: 0.9,
      take: 0.9,
      bead: 0.7,
      slip: 0.9,
      shed: 0.04,
      dry: 1.6
    }
  },
  swim: {
    label: "泳衣料",
    hint: "水成片挂在表面，干得快",
    id: 4,
    gloss: 0.1,
    sheen: 0.22,
    wetDark: 0.18,
    wetClear: 0,
    wetShine: 0.85,
    tide: 0.3,
    edge: [0.07, 0.17],
    water: {
      soak: 0.35,
      wick: 0.5,
      take: 0.5,
      bead: 1.2,
      slip: 1.3,
      shed: 0.12,
      dry: 2.2
    }
  },
  latex: {
    label: "漆皮",
    hint: "完全不吸水，水珠直接滚落",
    id: 5,
    gloss: 1,
    sheen: 0.2,
    wetDark: 0,
    wetClear: 0,
    wetShine: 1,
    tide: 0,
    edge: [0.07, 0.15],
    water: {
      soak: 0,
      wick: 0,
      take: 0,
      bead: 2.6,
      slip: 2.2,
      shed: 0.55,
      dry: 3
    }
  }
};
var Mt = ["cotton", "rib", "satin", "lace", "swim", "latex"];
var Ke = {
  none: {
    label: "素色",
    id: 0
  },
  stripes: {
    label: "条纹",
    id: 1
  },
  dots: {
    label: "波点",
    id: 2
  },
  hearts: {
    label: "爱心",
    id: 3
  },
  stars: {
    label: "星星",
    id: 4
  },
  paws: {
    label: "猫爪",
    id: 5
  }
};
var qt = ["none", "stripes", "dots", "hearts", "stars", "paws"];
var C0 = {
  soak: 0,
  wick: 0,
  take: 0.15,
  bead: 1.25,
  slip: 1.2,
  shed: 0.1,
  dry: 2.5
};
var Ot = (_0x293f5e, _0x478828) => ({
  y: Z(_0x293f5e),
  dip: _0x478828 * nt(_0x293f5e)
});
var ge = {
  lace: {
    label: "蕾丝",
    id: 0,
    ...Ot(1.1142, 0.012),
    half: 0.019,
    vee: 0,
    tabs: [[G(0.088, 0.08), 1], [G(0.082, 0.074), -1]],
    tabLen: 0.03,
    tabHalf: 0.011,
    strap: {
      width: 0.0112,
      clasp: 0,
      slider: 1,
      grip: 0.013,
      alone: 0.0072
    }
  },
  satin: {
    label: "缎面",
    id: 1,
    ...Ot(1.2768, 0.017),
    half: 0.01,
    vee: 0.07,
    tabs: [[0.06, 1, G(0.12, 0.107)], [0.054, -1, G(0.102, 0.091)]],
    tabLen: 0,
    tabHalf: 0,
    strap: {
      width: 0.007,
      clasp: 1,
      slider: 0,
      grip: 0.017,
      outer: true,
      alone: 0.0035
    }
  }
};
var Ft = ["lace", "satin"];
var Ce = 0.009;
var Nt = G(0.0025, 0.00196);
function A0(_0x40662a, _0x24bc2a, _0x2997c6) {
  let _0x6174d9 = Math.min(1, Math.max(0, (_0x2997c6 - 0.03 + 0.03) / 0.08));
  let _0x461d6d = _0x6174d9 * _0x6174d9 * (3 - _0x6174d9 * 2);
  let _0x25c768 = _0x40662a.vee > 0 ? Math.max(1 - (Math.hypot(_0x24bc2a, Ce) - Ce) / (_0x40662a.vee - Ce), 0) : Math.exp(-(_0x24bc2a * _0x24bc2a) / Nt);
  return _0x40662a.y - _0x25c768 * _0x461d6d * _0x40662a.dip;
}
var R0 = {
  top: Z(1.2082),
  band: 0.024,
  brief: 0.792,
  seam: 0.0009
};
var B0 = kt + "\nuniform vec4 uPCut;        // waistline: height at the side, rise toward the back, dip at the centre front, at the centre back\nuniform vec4 uPLegF, uPLegB;   // leg line in front / behind: base, rise, bend, side (0: none); heights as laid out before\nuniform vec4 uPSide;       // string sides: from this distance off the midline (0 = none), half width of the string, -, -\nuniform vec4 uGBelt;       // garter belt: worn (0 / 1), height at the side, half width, dip at the centre front\nuniform vec4 uGBelt2;      // garter belt: which (BELTS: 0 lace, 1 satin), half width of its V (0: a rounded dip), satin sheen, -\nuniform vec4 uTights;      // tights: worn (0 / 1), top of the waistband, its width, -\nconst float GUSSET = " + L(G(0.022, 0.0193)) + ";\nvec3 bodyPoint(vec3 rest){ return vec3(rest.x + " + L(y) + ", rest.y, rest.z); }\n// the height of the waistline here\nfloat pantyWaist(vec3 b){\n  float front = smoothstep(-0.03, 0.05, b.z - 0.03), centre = exp(-(b.x * b.x) / " + L(G(0.0036, 0.0029)) + ");\n  return uPCut.x + uPCut.y * (0.03 - b.z) - centre * mix(uPCut.w, uPCut.z, front);\n}\n// metres below the waistline (roughly: exact where the skin stands upright)\nfloat pantyTop(vec3 b){ return pantyWaist(b) - b.y; }\n// metres above the leg line\nfloat pantyLeg(vec3 b){\n  // (Front or back line by depth. Beside the crotch the skin between the front panel and the seat\n  // is the inner thigh, facing the other leg: there the back line, which runs low along the fold\n  // under the seat, would lay the back panel over it as a flap hanging between the legs, seen from\n  // the front and from below. So low down the back line keeps to the seat itself, further back,\n  // and the inner thigh takes the front line, which climbs away from the gusset at once.)\n  float low = 1.0 - smoothstep(0.915, 0.955, b.y), split = mix(0.03, -0.028, low), soft = mix(0.03, 0.012, low);\n  vec4 L = mix(uPLegB, uPLegF, smoothstep(-soft, soft, b.z - split));\n  float s = clamp((b.x - GUSSET) / (" + L(G(0.17, 0.148)) + " - GUSSET), 0.0, 1.4);\n  float line = bodyH(L.x + L.y * pow(s, L.z));\n  // (A cut may hold its leg line a set height under the waistline, L.w: the line climbs toward the\n  // hip bone and then runs on round the side at that height, so the side is a narrow band of even\n  // height. The climb turns into the band in a soft curve.)\n  if (L.w > 0.0) {\n    float c = pantyWaist(b) - L.w, k = max(0.02 - abs(line - c), 0.0) / 0.02;\n    line = min(line, c) - k * k * 0.005;\n  }\n  // (the gusset wraps the body's underside, which lies at 0.89, and stops there: the strips of\n  // inner thigh below it, which lie against each other when the legs are together, stay bare, or\n  // the cloth would show as flaps on the thighs once the legs part)\n  line = max(line, 0.876 - 5.0 * max(b.x - GUSSET, 0.0));\n  return b.y - line;\n}\n// the cloth of the panties: > 0 inside (metres from the nearest edge, roughly)\nfloat pantyField(vec3 b){\n  float fT = pantyTop(b), panel = min(fT, pantyLeg(b));\n  if (uPSide.x > 0.0) {\n    // side strings: a narrow band just under the waistline, from where the panels end\n    float str = uPSide.y - abs(fT - uPSide.y);\n    panel = max(panel, min(str, (b.x - uPSide.x) * 0.6));\n  }\n  return panel;\n}\n// the garter belt's band (without its tabs): the height of its middle line here, and the band itself (> 0 inside)\n// (it drops toward the centre front in a rounded dip, or in a V with straight sides and a softened point)\nfloat beltMiddle(vec3 b){\n  float dip = uGBelt2.y > 0.0 ? max(1.0 - (length(vec2(b.x, " + L(Ce) + ")) - " + L(Ce) + ") / (uGBelt2.y - " + L(Ce) + "), 0.0) : exp(-(b.x * b.x) / " + L(Nt) + ");\n  return uGBelt.y - dip * smoothstep(-0.03, 0.05, b.z - 0.03) * uGBelt.w;\n}\nfloat beltField(vec3 b){ return uGBelt.z - abs(b.y - beltMiddle(b)); }\n";
var O0 = "\nuniform vec3 uPDye, uPDye2, uPShade, uPSheen;      // panties: colour, second colour, shadow tint, glow at grazing angles\nuniform vec4 uPFab;        // fabric: kind, dry gloss, sheen, print kind\nuniform vec4 uPWet;        // wet: darkening, see-through (unlined), shine, tide line\nuniform vec2 uPEdge;       // wet: where a patch starts to show and where it is fully there (of the wet map's value)\nuniform vec4 uPTrim;       // edges: waist kind, waist width, leg kind, leg width\nvarying vec2 vCloth;       // metres round the body from the centre front, and up\nvec3 gN, gV, gFill, gFold; float gNdL, gNdV, gSun, gWet, gWetRaw, gFilm;\n\n// Distance along the skin (at rest, metres) to the zero line of a field, from how fast the field\n// and the surface change from pixel to pixel: correct on any slope, at any zoom.\nfloat edgeDist(float fv){\n  vec3 Px = dFdx(vRest), Py = dFdy(vRest);\n  float fx = dFdx(fv), fy = dFdy(fv), a = dot(Px, Px), b = dot(Px, Py), c = dot(Py, Py);\n  float g2 = (fx * fx * c - 2.0 * fx * fy * b + fy * fy * a) / max(a * c - b * b, 1e-24);\n  return fv / sqrt(max(g2, 1e-6));\n}\nfloat hexNet(vec2 m, float cell){ vec2 q = vec2(m.x * 0.866 + m.y * 0.5, m.y) / cell; return abs(fract(q.x) - 0.5) + abs(fract(q.y) - 0.5); }\n// lace all over: flowers on an open net. Returns how much of what lies under it the lace hides.\nfloat laceCover(vec2 m){\n  vec2 g = m / 0.019; g.x += 0.5 * floor(g.y);\n  vec2 c = (fract(g) - 0.5) * 0.019;\n  float r = length(c), a = atan(c.y, c.x);\n  float petal = 0.0056 * (0.62 + 0.38 * abs(cos(2.5 * a)));\n  float flower = 1.0 - aastep(petal, r), heart = 1.0 - aastep(0.0013, r), ring = flower * aastep(petal - 0.0008, r);\n  float net = 0.20 + 0.30 * aastep(0.62, hexNet(m, 0.0017));\n  float d = max(net, flower * 0.86);\n  d = mix(d, 0.3, heart * 0.9);\n  return max(d, ring);\n}\n// a print in the second colour: 0..1\nfloat printAt(vec2 m, float y, float kind){\n  if (kind < 0.5) return 0.0;\n  if (kind < 1.5) return 1.0 - aastep(0.25, abs(fract(y / 0.021) - 0.5));          // stripes, level round the body\n  if (kind < 2.5) { vec2 q = m / 0.0125; q.x += 0.5 * floor(q.y); return 1.0 - aastep(0.0023, length(fract(q) - 0.5) * 0.0125); }\n  return motifMask(m, kind < 3.5 ? 0.0 : kind < 4.5 ? 1.0 : 2.0, 0.027, 0.60);\n}\n// One edge of a garment. d: metres inside the edge (negative outside); s: metres along it;\n// own: 1 on the cloth's side of the plain edge. Returns: x = cloth on this edge's side (with the\n// scallops carved into it, or the loops and frills that reach beyond it), y = how much of what is\n// under it shows through (lace), z = light and dark of its relief, w = second colour (0..1).\nvec4 trimAt(float kind, float width, float d, float s, float own){\n  float t = clamp(d / width, 0.0, 1.0), band = aastep(0.0, d) * (1.0 - aastep(width, d));\n  float tube = 0.86 + 0.26 * sin(3.1416 * t);                    // a rounded band catching the light along its middle\n  float seam = (1.0 - aastep(0.0004, abs(d - width))) * own;      // the line where the edge is sewn on\n  vec4 o = vec4(own, 0.0, 1.0, 0.0);\n  if (kind < 0.5) {                                   // cut clean: only a faint turned line\n    o.z = 1.0 - 0.10 * (1.0 - aastep(0.0006, abs(d - 0.0030))) * own;\n  } else if (kind < 1.5) {                            // elastic: a rounded band, a row of stitches along its inner side\n    o.z = mix(1.0, tube, band) * (1.0 - 0.22 * seam * step(0.5, fract(s / 0.0022)));\n  } else if (kind < 2.5) {                            // elastic with a row of small loops along the edge\n    vec2 c = vec2((fract(s / 0.0036) - 0.5) * 0.0036, d + 0.0002);\n    float loop = (1.0 - aastep(0.0015, length(c))) * aastep(0.0006, length(c));\n    o.x = max(own, loop);\n    o.z = mix(1.0, tube, band) * (1.0 - 0.16 * seam);\n  } else if (kind < 3.5) {                            // lace: the stockings' own lace band, to scale\n    float k = 0.0605 / width, above;\n    float den = laceBand(s * k, d * k, above);\n    float inLace = (1.0 - above) * (1.0 - aastep(width, d));\n    o.x = max(own * aastep(width, d), inLace);\n    o.y = inLace * exp(-den / 46.0);\n  } else if (kind < 4.5) {                            // a wide ribbed band, two stripes in the second colour\n    o.z = mix(1.0, 0.82 + 0.30 * (0.5 + 0.5 * sin(s * 6.2832 / 0.0030)), band) * (1.0 - 0.18 * seam);\n    o.w = band * (aastep(0.30, t) - aastep(0.44, t) + aastep(0.58, t) - aastep(0.72, t));\n  } else if (kind < 5.5) {                            // a gathered frill standing off the edge\n    // each flounce a round lobe; between two lobes the cloth is gathered into a fold that runs back to the seam\n    float lobe = abs(sin(s * 3.1416 / 0.0125)), reach = width * (0.55 + 0.45 * sqrt(lobe));\n    float frill = aastep(-reach, d) * (1.0 - aastep(0.0015, d));\n    o.x = max(own, frill);\n    float out01 = clamp(-d / width, 0.0, 1.0);\n    float fold = (1.0 - lobe) * (1.0 - lobe);                       // 1 in the gather, 0 on the crest of a lobe\n    o.z = mix(1.0, (0.74 + 0.34 * lobe) * (1.0 - 0.10 * out01) + 0.10 * fold * out01, frill);\n    o.z *= 1.0 - 0.22 * (1.0 - aastep(0.0007, abs(d - 0.0012))) * own;      // the seam it is gathered into\n    o.y = frill * 0.12 * out01;\n  } else if (kind < 6.5) {                            // bound in the second colour\n    o.w = band;\n    o.z = mix(1.0, 0.90 + 0.20 * sin(3.1416 * t), band);\n  } else {                                            // the set's fine scallop, a row of stitches just inside it\n    vec2 sc = scallopAt(s, d, fwidth(s));\n    o.x = sc.x;\n    o.w = STITCH_TONE * sc.y;\n  }\n  return o;\n}\n// does this kind of edge end in a plain cut (which gets a drawn line)?\nfloat plainEdge(float kind){ return kind < 1.5 || (kind > 3.5 && kind < 4.5) || (kind > 5.5 && kind < 6.5) ? 1.0 : 0.0; }\n\n// skin: bare skin, lit · under: the same, in the softer light it has under a sheer fabric.\n// On return both hold what is under the hosiery (skin, or cloth over skin). bare: how much of it\n// is still bare skin. top: the outermost cloth here: x = how much, y = dry shine, z = wet shine,\n// w = tide line strength.\nvoid bodyLayers(inout vec3 skin, inout vec3 under, out float bare, out vec4 top){\n  vec3 b = bodyPoint(vRest);\n  float litF = smoothstep(-0.28, 0.34, gNdL) * gSun, edge = 1.0 - gNdV;\n  vec3 H = normalize(uKeyDir + gV);\n  float NdH = max(dot(gN, H), 0.0);\n  vec3 Tt = normalize(vTangent - gN * dot(gN, vTangent));\n  float TdH = dot(Tt, H), satin = pow(sqrt(max(0.0, 1.0 - TdH * TdH)), 18.0) * smoothstep(-0.1, 0.4, gNdL) * pow(NdH, 3.0);\n  const vec3 PRESS = vec3(0.90, 0.80, 0.80);\n\n  // ---- panties\n  float fT = pantyTop(b), fL = pantyLeg(b);\n  float dT = edgeDist(fT), dL = edgeDist(fL);\n  // along the waistline: round the body; along a leg line: round the thigh\n  float sL = atan(b.z - 0.02, b.x - " + L(G(0.086, 0.075)) + ") * " + L(G(0.095, 0.079)) + ";\n  vec4 tw = trimAt(uPTrim.x, uPTrim.y, dT, vCloth.x, aastep(0.0, fT));\n  vec4 tl = trimAt(uPTrim.z, uPTrim.w, dL, sL, aastep(0.0, fL));\n  // (between the legs the cloth is a narrow strip seen edge-on: there the edge is left plain, and\n  // so it is all round the crotch, where the leg lines come down to the gusset: no frill or\n  // scallop shows under it from the front or from below)\n  float crotch = (1.0 - smoothstep(0.905, 0.930, b.y)) * (1.0 - smoothstep(0.045, 0.065, b.x));\n  tl = mix(vec4(aastep(0.0, fL), 0.0, 1.0, 0.0), tl, smoothstep(0.004, 0.016, b.x) * (1.0 - crotch));\n  float cover = tw.x * tl.x, through = max(tw.y, tl.y), relief = tw.z * tl.z, accent = max(tw.w, tl.w);\n  float line = plainEdge(uPTrim.x) * (1.0 - aastep(0.00055, abs(dT))) * tl.x + plainEdge(uPTrim.z) * (1.0 - aastep(0.00055, abs(dL))) * tw.x;\n  float dE = min(dT, dL);                             // metres inside the nearest edge (negative outside)\n  if (uPSide.x > 0.0) {                               // string sides: a narrow tie in the second colour\n    float fS = min(uPSide.y - abs(fT - uPSide.y), (b.x - uPSide.x) * 0.6), str = aastep(0.0, fS) * (1.0 - cover);\n    relief = mix(relief, 0.88 + 0.24 * sin(3.1416 * clamp(fT / (2.0 * uPSide.y), 0.0, 1.0)), str);\n    accent = max(accent, str);\n    cover = max(cover, str);\n    dE = max(dE, fS);\n  }\n  float kind = uPFab.x;\n  // lined in the middle (the front panel, the strip between the legs and up the back): never sheer\n  // (a panel that starts between the legs and widens toward the waist, in front and behind)\n  float halfPanel = " + L(G(0.024, 0.0211)) + " + " + L(G(0.5, 0.445) * l0) + " * max(b.y - " + L(Z(0.9)) + ", 0.0);\n  float lined = 1.0 - smoothstep(halfPanel, halfPanel + 0.012, b.x);\n  accent = max(accent, printAt(vCloth, b.y, uPFab.w) * (kind > 2.5 && kind < 3.5 || kind > 4.5 ? 0.0 : 1.0));\n  vec3 dye = mix(uPDye, uPDye2, accent);\n  float tex = 1.0, spec = 0.0;\n  if (kind < 0.5) {                                   // cotton jersey: fine loops, matt\n    tex = 0.94 + 0.12 * texture2D(uKnit, vCloth * vec2(700.0, 930.0)).r;\n  } else if (kind < 1.5) {                            // ribbed cotton: ribs running up\n    float fine = 1.0 - smoothstep(0.25, 0.6, fwidth(vCloth.x) / 0.0034);        // (ribs finer than the pixels fade out: no moire from afar)\n    tex = (1.0 + fine * (0.26 * (0.5 + 0.5 * sin(vCloth.x * 6.2832 / 0.0034)) - 0.16)) * (0.96 + 0.08 * texture2D(uKnit, vCloth * vec2(900.0, 1200.0)).r);\n  } else if (kind < 2.5) {                            // satin: a broad soft highlight and a narrower bright one\n    // (not on the strip between the legs: seen through the gap under the crotch from the front\n    // quarter, the highlight lit that narrow strip into a flat grey flap below the black briefs)\n    spec = (0.11 * pow(NdH, 9.0) + 0.24 * satin) * gSun * (1.0 - crotch);\n    tex = 1.0 + 0.10 * edge;\n  } else if (kind < 3.5) {                            // lace: flowers on net, over a lining in the middle, over skin at the sides\n    float lc = laceCover(vCloth);\n    through = max(through, (1.0 - lc) * (1.0 - lined));\n    tex = mix(0.80, 1.06, lc);\n  } else if (kind < 4.5) {                            // swimsuit fabric: smooth, a faint even sheen\n    spec = 0.10 * pow(NdH, 14.0) * gSun;\n  }\n  // water in the cloth: darker and fuller in colour; a single layer of soaked cloth lets a little skin through.\n  // (each fabric has its own edge: thirsty cotton wicks the water outward into a soft border)\n  float wetC = smoothstep(uPEdge.x, uPEdge.y, gWetRaw) * clamp(0.5 + gWetRaw * 0.7, 0.0, 1.0);\n  float wetK = wetC * mix(1.0, 0.45, through);\n  dye *= 1.0 - uPWet.x * wetK;\n  dye = max(mix(vec3(dot(dye, vec3(0.3, 0.6, 0.1))), dye, 1.0 + 0.22 * wetK), 0.0);\n  through = max(through, uPWet.y * wetC * (1.0 - lined));\n  // (soaked cloth lies against the skin: even where it is lined, a breath of the skin's warmth comes through)\n  dye = mix(dye, dye * vec3(0.98, 0.84, 0.80), 0.75 * wetC * step(uPFab.x, 1.5));\n  vec3 cloth = dye * mix(uPShade, vec3(1.0), litF) * gFill * tex * relief * mix(vec3(1.0), gFold, 0.8);\n  // (the glow at grazing angles stays off the strip between the legs: seen edge-on from the front or\n  // from below it turned the gusset a paler grey than the rest of the briefs)\n  cloth += uPSheen * pow(edge, 2.2) * uPFab.z * (1.0 - 0.7 * wetC) * mix(0.45, 1.0, litF) * (1.0 - crotch);\n  // (a highlight on cloth takes some of the cloth's colour: white light on dark satin would look like plastic)\n  cloth += uKeyCol * mix(dye * 2.2 + 0.25, vec3(1.0), 0.45) * spec * (1.0 + 0.5 * wetC * uPWet.z);\n  cloth *= 1.0 - 0.30 * line;\n  vec3 tint = mix(vec3(1.0), dye / max(max(dye.r, dye.g), max(dye.b, 0.04)), 0.25);\n  vec3 seen = mix(cloth, under * tint, through);\n  // a soft shade on the skin where an edge presses into it\n  float press = exp(-max(-dE, 0.0) / 0.0040) * 0.5 * (1.0 - cover) * step(-0.02, dE);\n  skin *= mix(vec3(1.0), PRESS, press);\n  under *= mix(vec3(1.0), PRESS, press);\n  skin = mix(skin, seen, cover);\n  under = mix(under, seen, cover);\n  bare = 1.0 - cover * (1.0 - through);\n  top = vec4(cover * (1.0 - through), uPFab.y, uPWet.z, uPWet.w);\n\n  // ---- garter belt (BELTS)\n  if (uGBelt.x > 0.5 && uGBelt2.x > 0.5) {\n    // satin: a narrow band of the panties' colour, the set's scallop along its lower edge, a turned\n    // hem along the plain upper one. (Satin whatever the panties are made of: its own wet look.)\n    float mid = beltMiddle(b);\n    float dLo = edgeDist(b.y - mid + uGBelt.z), dUp = edgeDist(mid + uGBelt.z - b.y);\n    vec2 sc = scallopAt(vCloth.x, dLo, fwidth(vCloth.x));\n    float cv = sc.x * aastep(0.0, dUp);\n    float wetB = smoothstep(" + L(se.satin.edge[0]) + ", " + L(se.satin.edge[1]) + ", gWetRaw) * clamp(0.5 + gWetRaw * 0.7, 0.0, 1.0);\n    vec3 bd = mix(uPDye, uPDye2, STITCH_TONE * sc.y) * (1.0 - " + L(se.satin.wetDark) + " * wetB);\n    float hem = 1.0 - aastep(0.00022, abs(dUp - 0.0016));\n    vec3 bc = bd * mix(uPShade, vec3(1.0), litF) * gFill * mix(vec3(1.0), gFold, 0.8) * (1.0 - 0.10 * hem);\n    bc += uPSheen * pow(edge, 2.2) * uGBelt2.z * (1.0 - 0.7 * wetB) * mix(0.45, 1.0, litF);\n    bc += uKeyCol * mix(bd * 2.2 + 0.25, vec3(1.0), 0.45) * (0.11 * pow(NdH, 9.0) + 0.24 * satin) * gSun * (1.0 + 0.5 * wetB);\n    float dB = min(dLo, dUp), pressB = exp(-max(-dB, 0.0) / 0.0040) * 0.40 * (1.0 - cv) * step(-0.02, dB);\n    skin *= mix(vec3(1.0), PRESS, pressB);\n    under *= mix(vec3(1.0), PRESS, pressB);\n    skin = mix(skin, bc, cv);\n    under = mix(under, bc, cv);\n    bare = min(bare, 1.0 - cv);\n    top = mix(top, vec4(1.0, " + L(se.satin.gloss) + ", " + L(se.satin.wetShine) + ", " + L(se.satin.tide) + "), cv);\n  } else if (uGBelt.x > 0.5) {\n    // lace: the stockings' own lace as a band round the hips (scalloped along its lower edge, a\n    // satin ribbon along the top), with a satin tab hanging over each strap\n    float fB = beltField(b), tab = -1.0;\n    float down = (uGBelt.y - uGBelt.z) - b.y;                            // metres below the band's lower edge\n    for (int k = 0; k < 2; k++) {                                        // (a tab in front, a tab behind)\n      vec2 at = k == 0 ? vec2(" + L(ge.lace.tabs[0][0]) + ", 1.0) : vec2(" + L(ge.lace.tabs[1][0]) + ", -1.0);\n      float sideOk = step(0.0, (b.z - 0.03) * at.y);\n      float tw2 = " + L(ge.lace.tabHalf) + " * (1.0 - clamp(down / " + L(ge.lace.tabLen) + ", 0.0, 1.0) * 0.55) - abs(b.x - at.x);\n      tab = max(tab, min(min(tw2, down + 0.004), " + L(ge.lace.tabLen) + " - down) * sideOk - (1.0 - sideOk));\n    }\n    float fG = max(fB, tab), inTab = aastep(0.0, tab);\n    // the band: the lace of a stocking's welt, to the band's own width; hb runs from its lower edge up\n    float kB = 0.0605 / (2.0 * uGBelt.z), hb = (b.y - beltMiddle(b) + uGBelt.z) * kB, above;\n    float den = laceBand(vCloth.x * kB, hb, above);\n    float ribbon = aastep(0.0535, hb) * (1.0 - aastep(0.0605, hb));      // the satin ribbon the lace hangs from\n    float lace = (1.0 - above) * (1.0 - aastep(0.0605, hb)) * (1.0 - inTab);\n    float cv = max(max(lace, ribbon), inTab), solid = max(ribbon, inTab);\n    float thru = lace * exp(-den / 46.0) * (1.0 - solid);\n    float rel = mix(1.0, 0.86 + 0.26 * sin(3.1416 * clamp((hb - 0.0535) / 0.0070, 0.0, 1.0)), ribbon * (1.0 - inTab));\n    vec3 bd = (uDye * 0.94 + 0.02) * (1.0 - 0.25 * gWet);\n    vec3 bc = bd * mix(uShadeTint, vec3(1.0), litF) * gFill * rel * mix(vec3(1.0), gFold, 0.8);\n    bc += uSheen * 0.20 * pow(edge, 2.2) * mix(0.45, 1.0, litF) + uKeyCol * mix(bd * 2.2 + 0.25, vec3(1.0), 0.45) * (0.10 * pow(NdH, 10.0) + 0.22 * satin) * gSun * solid;\n    bc *= 1.0 - 0.28 * (1.0 - aastep(0.0006, abs(tab))) * step(-0.004, tab);\n    vec3 seenB = mix(bc, under, thru);\n    float pressB = exp(-max(-fG, 0.0) / 0.0040) * 0.45 * (1.0 - cv) * step(-0.02, fG);\n    skin *= mix(vec3(1.0), PRESS, pressB);\n    under *= mix(vec3(1.0), PRESS, pressB);\n    skin = mix(skin, seenB, cv);\n    under = mix(under, seenB, cv);\n    bare = min(bare, 1.0 - cv * (1.0 - thru));\n    top = mix(top, vec4(1.0, 0.3, 1.0, 0.45), cv * (1.0 - thru));\n  }\n}\n";
var i0 = {
  cut: "brief",
  fabric: "cotton",
  color: "ivory",
  print: "none",
  trimWaist: null,
  trimLeg: null,
  bow: null,
  belt: "lace"
};
var s0 = _0x1d0bbf => ({
  ...i0,
  ..._0x1d0bbf
});
var c0 = _0x1a474 => {
  let _0x45a9bd = nt(_0x1a474[0]);
  return [Z(_0x1a474[0]), _0x1a474[1] * _0x45a9bd, _0x1a474[2] * _0x45a9bd, _0x1a474[3] * _0x45a9bd];
};
function D0(_0x341581, _0x1b660c) {
  let _0x3943b0 = s0(_0x341581);
  let _0x51dba6 = Fe[_0x3943b0.cut] || Fe.brief;
  let _0x51f93a = se[_0x3943b0.fabric] || se.cotton;
  let _0x41792c = Ke[_0x3943b0.print] || Ke.none;
  let _0x570f42 = le[_0x3943b0.trimWaist || _0x51dba6.trim[0]] || le.elastic;
  let _0x41c566 = le[_0x3943b0.trimLeg || _0x51dba6.trim[1]] || le.elastic;
  let _0x5b7e6e = _0x3943b0.bow === null ? !!_0x51dba6.bow : _0x3943b0.bow;
  return {
    spec: _0x3943b0,
    ..._0x1b660c,
    cut: c0(_0x51dba6.top),
    legF: [_0x51dba6.legF[0], _0x51dba6.legF[1], _0x51dba6.legF[2], _0x51dba6.legF[3] || 0],
    legB: [_0x51dba6.legB[0], _0x51dba6.legB[1], _0x51dba6.legB[2], _0x51dba6.legB[3] || 0],
    side: [_0x51dba6.string || 0, 0.0032, 0, 0],
    trim: [_0x570f42.id, _0x570f42.width, _0x41c566.id, _0x41c566.width],
    fab: [_0x51f93a.id, _0x51f93a.gloss, _0x51f93a.sheen, _0x41792c.id],
    wet: [_0x51f93a.wetDark, _0x51f93a.wetClear, _0x51f93a.wetShine, _0x51f93a.tide],
    edge: _0x51f93a.edge,
    bow: !!_0x5b7e6e,
    smallBow: _0x5b7e6e === "small",
    sideBows: !!_0x51dba6.sideBows,
    belt: ge[_0x3943b0.belt] || ge.lace,
    beltSheen: se.satin.sheen * (_0x1b660c.sheenAmt || 0.3) / 0.3,
    water: _0x51f93a.water
  };
}
var h0 = [-1.45, 0, -1.3];
var d0 = [0.62, 0.56, -0.56];
var st = ["studio", "bath", "street", "pool", "bedroom", "classroom", "outdoor"];
var ct = {
  studio: {
    label: "影棚",
    id: 0,
    rainLabel: "细雨",
    light: {
      key: "#fffaf4",
      rim: "#d8e4ff",
      fillTop: [1, 0.99, 1],
      fillBottom: [0.8, 0.76, 0.86],
      rim2: "#000000",
      rim2Dir: [0, 0, 1],
      envLo: [0.55, 0.53, 0.62],
      envHi: [1.5, 1.48, 1.55],
      envA: [0, 0, 0],
      envADir: [0, 1, 0],
      envB: [0, 0, 0],
      envBDir: [0, 1, 0],
      caustic: 0
    },
    floor: {
      shadow: "#b7a6c4",
      mark: "#b7a6c4",
      markAmt: 0.5,
      mirror: 0
    },
    water: {
      envLo: [0.2, 0.19, 0.25],
      envHi: [1.45, 1.43, 1.5],
      rain: [0.42, 0.5, 0.66, 0.42]
    },
    fade: "#efe9f1"
  },
  bath: {
    label: "浴室",
    id: 1,
    rainLabel: "花洒",
    light: {
      key: "#fff3e2",
      rim: "#e6f2ff",
      fillTop: [1, 0.985, 0.96],
      fillBottom: [0.84, 0.82, 0.86],
      rim2: "#000000",
      rim2Dir: [0, 0, 1],
      envLo: [0.62, 0.66, 0.7],
      envHi: [1.45, 1.42, 1.36],
      envA: [0, 0, 0],
      envADir: [0, 1, 0],
      envB: [0, 0, 0],
      envBDir: [0, 1, 0],
      caustic: 0
    },
    floor: {
      shadow: "#8f97a8",
      mark: "#9aa3b2",
      markAmt: 0.42,
      mirror: 0.62,
      mirrorFall: 1,
      puddleLight: 0.6
    },
    water: {
      envLo: [0.3, 0.32, 0.36],
      envHi: [1.45, 1.42, 1.36],
      rain: [0.52, 0.6, 0.7, 0.36]
    },
    fade: "#eef1f2"
  },
  street: {
    label: "夜雨街头",
    id: 2,
    rainLabel: "夜雨",
    rainOn: true,
    dark: true,
    light: {
      key: "#f1f0ff",
      rim: "#ff5aa8",
      fillTop: [0.94, 0.92, 1],
      fillBottom: [0.8, 0.74, 0.93],
      rim2: "#3fd6ff",
      rim2Dir: [0.72, 0.18, -0.67],
      envLo: [0.16, 0.14, 0.26],
      envHi: [0.62, 0.6, 0.86],
      envA: [2.6, 0.55, 1.35],
      envADir: [-0.8, 0.22, -0.55],
      envB: [0.35, 1.9, 2.5],
      envBDir: [0.78, 0.2, -0.59],
      caustic: 0
    },
    floor: {
      shadow: "#04040a",
      mark: "#8c8fa6",
      markAmt: 0.3,
      mirror: 0.85,
      mirrorFall: 1.3,
      puddleLight: 0.22
    },
    water: {
      envLo: [0.1, 0.09, 0.18],
      envHi: [0.85, 0.8, 1.15],
      rain: [0.78, 0.84, 1, 0.55]
    },
    fade: "#141224"
  },
  pool: {
    label: "泳池边",
    id: 3,
    rainLabel: "太阳雨",
    light: {
      key: "#fffdf6",
      rim: "#dff6ff",
      fillTop: [1, 1, 1],
      fillBottom: [0.8, 0.9, 0.93],
      rim2: "#000000",
      rim2Dir: [0, 0, 1],
      envLo: [0.5, 0.7, 0.78],
      envHi: [1.35, 1.55, 1.75],
      envA: [0, 0, 0],
      envADir: [0, 1, 0],
      envB: [0, 0, 0],
      envBDir: [0, 1, 0],
      caustic: 0.16
    },
    floor: {
      shadow: "#8f8a86",
      mark: "#a59c8e",
      markAmt: 0.45,
      mirror: 0.26,
      mirrorFall: 2.6,
      puddleLight: 0.8
    },
    water: {
      envLo: [0.22, 0.36, 0.42],
      envHi: [1.35, 1.55, 1.75],
      rain: [0.4, 0.56, 0.7, 0.4]
    },
    fade: "#e6f3f6"
  },
  bedroom: {
    label: "卧室",
    id: 4,
    rainLabel: "窗外雨",
    light: {
      key: "#fff1dc",
      rim: "#ffe3c4",
      fillTop: [1, 0.96, 0.9],
      fillBottom: [0.78, 0.72, 0.68],
      rim2: "#000000",
      rim2Dir: [0, 0, 1],
      envLo: [0.52, 0.46, 0.42],
      envHi: [1.35, 1.24, 1.12],
      envA: [0, 0, 0],
      envADir: [0, 1, 0],
      envB: [0, 0, 0],
      envBDir: [0, 1, 0],
      caustic: 0
    },
    floor: {
      shadow: "#6e5c55",
      mark: "#8b7569",
      markAmt: 0.4,
      mirror: 0.12,
      mirrorFall: 2,
      puddleLight: 0.35
    },
    water: {
      envLo: [0.3, 0.28, 0.26],
      envHi: [1.35, 1.25, 1.15],
      rain: [0.6, 0.55, 0.5, 0.4]
    },
    fade: "#e8ddd3"
  },
  classroom: {
    label: "教室",
    id: 5,
    rainLabel: "窗边雨",
    light: {
      key: "#f3f7e8",
      rim: "#dbe8ff",
      fillTop: [0.96, 0.99, 0.95],
      fillBottom: [0.74, 0.78, 0.74],
      rim2: "#000000",
      rim2Dir: [0, 0, 1],
      envLo: [0.5, 0.55, 0.52],
      envHi: [1.3, 1.35, 1.28],
      envA: [0, 0, 0],
      envADir: [0, 1, 0],
      envB: [0, 0, 0],
      envBDir: [0, 1, 0],
      caustic: 0
    },
    floor: {
      shadow: "#637068",
      mark: "#8d9a90",
      markAmt: 0.38,
      mirror: 0.08,
      mirrorFall: 2.2,
      puddleLight: 0.3
    },
    water: {
      envLo: [0.28, 0.33, 0.3],
      envHi: [1.3, 1.35, 1.28],
      rain: [0.55, 0.62, 0.58, 0.38]
    },
    fade: "#e2e9df"
  },
  outdoor: {
    label: "户外",
    id: 6,
    rainLabel: "阵雨",
    light: {
      key: "#fff6e6",
      rim: "#d9f2ff",
      fillTop: [1, 1, 0.98],
      fillBottom: [0.78, 0.86, 0.86],
      rim2: "#000000",
      rim2Dir: [0, 0, 1],
      envLo: [0.55, 0.66, 0.7],
      envHi: [1.45, 1.55, 1.6],
      envA: [0, 0, 0],
      envADir: [0, 1, 0],
      envB: [0, 0, 0],
      envBDir: [0, 1, 0],
      caustic: 0
    },
    floor: {
      shadow: "#5f7358",
      mark: "#8f9f86",
      markAmt: 0.32,
      mirror: 0.05,
      mirrorFall: 2.4,
      puddleLight: 0.5
    },
    water: {
      envLo: [0.32, 0.42, 0.44],
      envHi: [1.42, 1.52, 1.58],
      rain: [0.46, 0.58, 0.66, 0.42]
    },
    fade: "#dceaf0"
  }
};
var $t = ["soft", "rimlight", "golden", "blue"];
var It = {
  soft: {
    label: "柔光"
  },
  rimlight: {
    label: "侧逆光",
    key: "#fff6ea",
    rim: "#ffffff",
    rimPower: 1.6,
    keyDir: [-0.71, 0.57, -0.41],
    fillTop: [0.86, 0.85, 0.88],
    fillBottom: [0.62, 0.59, 0.68],
    envLo: [0.4, 0.38, 0.46],
    paper: [0.92, 0.91, 0.94]
  },
  golden: {
    label: "黄金时刻",
    key: "#ffd9a8",
    rim: "#ffb070",
    rimPower: 1.4,
    keyDir: [-0.84, 0.5, 0.22],
    fillTop: [1, 0.93, 0.86],
    fillBottom: [0.78, 0.66, 0.62],
    envLo: [0.62, 0.48, 0.42],
    envHi: [1.6, 1.35, 1.1],
    paper: [1, 0.93, 0.86]
  },
  blue: {
    label: "蓝调",
    key: "#cfd8ff",
    keyPower: 0.85,
    rim: "#ff9ad6",
    rimPower: 1.1,
    fillTop: [0.8, 0.84, 1],
    fillBottom: [0.52, 0.56, 0.8],
    envLo: [0.3, 0.34, 0.52],
    envHi: [1, 1.1, 1.5],
    paper: [0.82, 0.86, 1]
  }
};
var Gt = ["lilac", "sakura", "mint", "cream", "sky", "dusk"];
var Ae = {
  lilac: {
    label: "浅紫",
    top: "#f6f2f6",
    bottom: "#e4dce8",
    glow: "#3a3438",
    floor: "#ece4ee",
    shadow: "#b7a6c4"
  },
  sakura: {
    label: "樱粉",
    top: "#fbf1f3",
    bottom: "#f3d6dd",
    glow: "#3a3032",
    floor: "#f6e2e7",
    shadow: "#cf9fb0"
  },
  mint: {
    label: "薄荷",
    top: "#f1f8f5",
    bottom: "#cfe7df",
    glow: "#303a36",
    floor: "#dcefe8",
    shadow: "#8fb7ab"
  },
  cream: {
    label: "奶油",
    top: "#fbf7ee",
    bottom: "#f0e3c8",
    glow: "#3a3628",
    floor: "#f5ecd8",
    shadow: "#c8ac80"
  },
  sky: {
    label: "天蓝",
    top: "#f0f6fc",
    bottom: "#cbdff3",
    glow: "#30363c",
    floor: "#dbe8f6",
    shadow: "#8fa9cc"
  },
  dusk: {
    label: "夜蓝",
    top: "#4a4868",
    bottom: "#2a2944",
    glow: "#201c2c",
    floor: "#35334f",
    shadow: "#16152a",
    dark: true
  }
};
function q0(_0x128e08) {
  let _0x5bd325 = String(_0x128e08).replace("#", "");
  let _0xd5fb79 = parseInt(_0x5bd325.length === 3 ? _0x5bd325.replace(/./g, "$&$&") : _0x5bd325, 16);
  let _0x39e51f = [_0xd5fb79 >> 16 & 255, _0xd5fb79 >> 8 & 255, _0xd5fb79 & 255];
  let _0x126ea7 = (_0x5b1d71, _0x364167) => "#" + _0x39e51f.map(_0x1974d2 => Math.round(_0x1974d2 + (_0x5b1d71 - _0x1974d2) * _0x364167).toString(16).padStart(2, "0")).join("");
  let _0x56e36b = (_0x39e51f[0] * 0.2126 + _0x39e51f[1] * 0.7152 + _0x39e51f[2] * 0.0722) / 255;
  return {
    label: "自选",
    top: _0x126ea7(255, 0.55),
    bottom: _0x126ea7(255, 0.12),
    glow: _0x56e36b > 0.4 ? "#34323a" : "#1c1a24",
    floor: _0x126ea7(255, 0.3),
    shadow: _0x126ea7(0, 0.42),
    dark: _0x56e36b < 0.3
  };
}
var f0 = "\n// Light through moving water: two wobbling nets of bright lines, brightest where they cross.\nfloat caustic(vec2 p, float t){\n  vec2 q = p;\n  q += 0.30 * vec2(sin(q.y * 2.3 + t * 0.9), sin(q.x * 2.1 - t * 0.8));\n  q += 0.18 * vec2(sin(q.y * 4.7 - t * 1.3 + 1.7), sin(q.x * 4.3 + t * 1.1 + 0.6));\n  float l1 = pow(1.0 - min(abs(sin(q.x * 3.1416) * sin(q.y * 3.1416)) * 2.4, 1.0), 4.0);\n  vec2 r = vec2(p.x * 0.8 - p.y * 0.6, p.x * 0.6 + p.y * 0.8) * 1.37 + vec2(3.1, 1.7);\n  r += 0.25 * vec2(sin(r.y * 2.9 + t * 1.2), sin(r.x * 2.6 - t * 1.0));\n  float l2 = pow(1.0 - min(abs(sin(r.x * 3.1416) * sin(r.y * 3.1416)) * 2.4, 1.0), 4.0);\n  return l1 * 0.6 + l2 * 0.45 + l1 * l2 * 1.6;\n}";
var F0 = "\nuniform vec3 uBgTop, uBgBottom, uBgGlow;\nuniform vec2 uViewport;\nvec3 backgroundAt(vec2 frag){\n  vec2 q = frag / uViewport;\n  vec3 c = mix(uBgBottom, uBgTop, smoothstep(0.0, 1.0, q.y));\n  vec2 d = (q - vec2(0.5, 0.58)) * vec2(uViewport.x / uViewport.y, 1.0);\n  c += uBgGlow * exp(-dot(d, d) * 3.2);\n  return c;\n}\n#if SCENE > 0\nuniform float uSceneTime;     // seconds on the water's clock (so slow motion slows the scene too)\nuniform float uPix;           // the angle one pixel covers\nuniform float uFocus;         // how far away the camera is focused (on the legs)\nuniform float uRain;          // 0..1: is it raining\n\n// Random numbers from a point: made from the bits of the two numbers with whole-number\n// arithmetic, so the same point always gives the same result. (The usual fract(sin(dot())) gives\n// a different one when the compiler rearranges the sum that leads to it, and noise built on it\n// then shows seams.)\nuint hashBits(vec2 p){\n  uvec2 q = floatBitsToUint(p);\n  uint n = (q.x * 0x9E3779B1u) ^ ((q.y + 0x85EBCA6Bu) * 0xC2B2AE35u);\n  n ^= n >> 15; n *= 0x2C1B3C6Du; n ^= n >> 12; n *= 0x297A2D39u; n ^= n >> 15;\n  return n;\n}\nfloat h21(vec2 p){ return float(hashBits(p) >> 8) * (1.0 / 16777216.0); }\nvec2 h22(vec2 p){ uint n = hashBits(p); return vec2(float(n >> 8), float((n * 0x9E3779B1u) >> 8)) * (1.0 / 16777216.0); }\nfloat vnoise(vec2 p){\n  vec2 i = floor(p), f = fract(p);\n  f = f * f * (3.0 - 2.0 * f);\n  return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y);\n}\nfloat fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = vec2(p.x * 1.6 - p.y * 1.2, p.x * 1.2 + p.y * 1.6) + 7.3; a *= 0.5; } return s; }\n// Lines drawn by area, not by point: how much of a stretch of width fp around x is covered by\n// lines of half-width w that repeat every c. Never shimmers, however far away or out of focus.\nfloat pulseInt(float x, float c, float w){ float k = floor(x / c), f = x - k * c; return k * 2.0 * w + min(f, w) + max(f - (c - w), 0.0); }\nfloat lineCover(float x, float c, float w, float fp){ return (pulseInt(x + 0.5 * fp, c, w) - pulseInt(x - 0.5 * fp, c, w)) / fp; }\nfloat gridCover(vec2 p, float c, float w, float fp){ float a = lineCover(p.x, c, w, fp), b = lineCover(p.y, c, w, fp); return a + b - a * b; }\n// how much of that stretch lies between a and b\nfloat boxCover(float x, float a, float b, float fp){ return clamp((min(x + 0.5 * fp, b) - max(x - 0.5 * fp, a)) / fp, 0.0, 1.0); }\n// the size on a surface of what one pixel sees there, plus the blur of being out of focus\nfloat footprint(float t, float facing, float dof){ return t * uPix / max(facing, 0.07) + dof * abs(t - uFocus) + 1e-5; }\nfloat sdBox2(vec2 p, vec2 c, vec2 h, float r){ vec2 q = abs(p - c) - h + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }\nfloat sdEll(vec2 p, vec2 c, vec2 r){ return (length((p - c) / r) - 1.0) * min(r.x, r.y); }\n" + f0 + "\n// The floor right round the legs is a mesh of its own (it carries their shadows and their image\n// in the wet floor), a disc 1.6 m in radius: the backdrop need not paint what that will cover.\nbool underFloorMesh(vec3 p){ return dot(p.xz, p.xz) < 1.59 * 1.59; }\nbool gSkipped = false;        // set by sceneAt() when it left a pixel to the floor mesh\n// a box seen from outside: where the ray enters it, and through which side\nbool boxHit(vec3 ro, vec3 rd, vec3 b0, vec3 b1, out float t, out vec3 n){\n  vec3 t0 = (b0 - ro) / rd, t1 = (b1 - ro) / rd;\n  vec3 tn = min(t0, t1), tf = max(t0, t1);\n  t = max(tn.x, max(tn.y, tn.z));\n  n = -sign(rd) * step(tn.yzx, tn.xyz) * step(tn.zxy, tn.xyz);\n  return t < min(tf.x, min(tf.y, tf.z)) && t > 0.0;\n}\n#endif\n\n#if SCENE == 1\n// ================================================================ bathroom\n// Pale aqua tiles up to a trim line, white above; a full bathtub along the wall behind the legs\n// with a few things standing on its rim; a floor of small tiles, wet enough to mirror the room.\nconst vec3 RM0 = vec3(-1.45, 0.0, -1.30), RM1 = vec3(2.3, 2.5, 2.9);\nconst vec3 TB0 = vec3(" + h0.map(_0x835bcf => _0x835bcf.toFixed(2)).join(", ") + "), TB1 = vec3(" + d0.map(_0x5a9e27 => _0x5a9e27.toFixed(2)).join(", ") + ");\n#ifdef BATH_CUTAWAY\nuniform float uTub;\n#endif\nconst float DOF = 0.011;\n\n// fine = false: the wall as a blurred mirror image shows it, without the lines between the tiles\nvec3 bathWall(vec3 p, vec3 n, float fp, bool fine){\n  vec2 q = vec2(abs(n.x) > 0.5 ? p.z : p.x, p.y);\n  float low = 1.0 - boxCover(q.y, 1.05, 9.0, fp);\n  float trim = boxCover(q.y, 1.05, 1.125, fp);\n  vec3 c = mix(vec3(0.930, 0.925, 0.915), vec3(0.640, 0.835, 0.875), low);\n  c = mix(c, vec3(0.36, 0.64, 0.74), trim);\n  if (fine) {\n    c *= 1.0 + (h21(floor(q / 0.15) + n.xz * 31.0) - 0.5) * 0.06 * clamp(1.0 - fp / 0.08, 0.0, 1.0);\n    c = mix(c, mix(vec3(0.83), vec3(0.88, 0.93, 0.94), low), gridCover(q, 0.15, 0.0022, fp) * 0.85);\n  }\n  // the ceiling lamp: brighter higher up, darker into the corners and down at the floor\n  c *= mix(0.80, 1.05, smoothstep(0.0, 2.0, p.y));\n  vec2 e = min(abs(p.xz - RM0.xz), abs(p.xz - RM1.xz));\n  c *= 1.0 - 0.16 * exp(-(abs(n.x) > 0.5 ? e.y : e.x) / 0.22) - 0.14 * exp(-p.y / 0.10);\n  return c;\n}\nvec3 bathTub(vec3 p, vec3 n, float fp){\n  vec3 enamel = vec3(0.955, 0.955, 0.965), c;\n  if (n.y > 0.5) {\n    // the rim, and inside it the water\n    vec2 m = min(p.xz - TB0.xz, TB1.xz - p.xz);\n    float inner = min(m.x, m.y) - 0.075;\n    vec3 water = vec3(0.60, 0.90, 0.93) + vec3(0.32, 0.20, 0.16) * caustic(p.xz * 2.6, uSceneTime * 0.6) * clamp(1.0 - fp / 0.05, 0.0, 1.0);\n    water *= 1.0 - 0.22 * exp(-max(inner, 0.0) / 0.035);\n    c = mix(enamel * 1.02, water, smoothstep(-fp, fp, inner));\n  } else {\n    float up = (p.y - TB0.y) / (TB1.y - TB0.y);\n    c = enamel * mix(0.78, 1.0, smoothstep(0.0, 0.9, up));\n    c *= 1.0 - 0.14 * exp(-p.y / 0.07);\n    c += vec3(0.05) * smoothstep(0.93, 0.985, up);            // light on the rolled top edge\n    if (n.x > 0.5) c *= 0.93;\n  }\n  return c;\n}\n// What stands and hangs at the back wall over the tub. q: (x, y) on a plane just in front of it\nvec4 bathProps(vec2 q, float fp, bool withTub){\n  float e = max(fp, 0.0015);\n  vec4 o = vec4(0.0);\n  #define PUT(sd, col) o = mix(o, vec4(col, 1.0), 1.0 - smoothstep(-e, e, sd));\n  // the mixer tap on the wall over the tub, with the rail of the shower going up from it\n  PUT(sdBox2(q, vec2(-0.545, 1.36), vec2(0.007, 0.57), 0.006), vec3(0.80, 0.83, 0.86))\n  PUT(sdBox2(q, vec2(-0.47, 1.93), vec2(0.085, 0.012), 0.01), vec3(0.82, 0.85, 0.88))\n  PUT(sdBox2(q, vec2(-0.56, 0.755), vec2(0.012, 0.03), 0.006), vec3(0.76, 0.79, 0.83))\n  PUT(sdBox2(q, vec2(-0.56, 0.80), vec2(0.085, 0.020), 0.018), vec3(0.84, 0.87, 0.90))\n  PUT(sdEll(q, vec2(-0.655, 0.80), vec2(0.027, 0.027)), vec3(0.91, 0.93, 0.95))\n  PUT(sdEll(q, vec2(-0.465, 0.80), vec2(0.027, 0.027)), vec3(0.91, 0.93, 0.95))\n  PUT(sdEll(q, vec2(-0.655, 0.80), vec2(0.009, 0.009)), vec3(0.92, 0.32, 0.32))\n  PUT(sdEll(q, vec2(-0.465, 0.80), vec2(0.009, 0.009)), vec3(0.26, 0.52, 0.92))\n  if (!withTub) return o; // 墙上龙头和淋浴杆保留。\n  // two bottles and a rubber duck on the rim\n  PUT(sdBox2(q, vec2(-1.23, 0.665), vec2(0.036, 0.105), 0.018), vec3(0.98, 0.60, 0.70))\n  PUT(sdBox2(q, vec2(-1.23, 0.79), vec2(0.019, 0.024), 0.006), vec3(0.97, 0.97, 0.98))\n  PUT(sdBox2(q, vec2(-1.105, 0.645), vec2(0.043, 0.085), 0.02), vec3(0.72, 0.64, 0.95))\n  PUT(sdBox2(q, vec2(-1.105, 0.755), vec2(0.008, 0.03), 0.004), vec3(0.95, 0.95, 0.97))\n  PUT(sdBox2(q, vec2(-1.085, 0.787), vec2(0.03, 0.008), 0.004), vec3(0.95, 0.95, 0.97))\n  PUT(sdEll(q, vec2(-0.31, 0.607), vec2(0.064, 0.047)), vec3(1.0, 0.80, 0.22))\n  PUT(sdEll(q, vec2(-0.268, 0.668), vec2(0.034, 0.034)), vec3(1.0, 0.82, 0.24))\n  PUT(sdEll(q, vec2(-0.228, 0.664), vec2(0.017, 0.009)), vec3(1.0, 0.50, 0.16))\n  PUT(sdEll(q, vec2(-0.258, 0.678), vec2(0.0055, 0.0055)), vec3(0.16, 0.12, 0.12))\n  return o;\n}\n// the room without its floor: walls, ceiling, tub, the things on the tub. blur: extra softness (m)\nvec3 roomAt(vec3 ro, vec3 rd, float blur, bool things, bool withTub, out float t, out bool floorHit){\n  vec3 d = rd + (1.0 - abs(sign(rd))) * 1e-5;\n  vec3 tf = (mix(RM0, RM1, step(0.0, d)) - ro) / d;\n  t = max(min(tf.x, min(tf.y, tf.z)), 0.3);\n  vec3 p = ro + d * t, c;\n  floorHit = false;\n  if (tf.y < tf.x && tf.y < tf.z) {\n    if (d.y < 0.0) { floorHit = true; c = vec3(0.8); }\n    else c = vec3(0.97, 0.965, 0.95) * (0.86 + 0.5 * exp(-dot(p.xz - vec2(0.3, 0.6), p.xz - vec2(0.3, 0.6)) / 0.9));   // ceiling, glowing round the lamp\n  } else {\n    vec3 n = tf.x < tf.z ? vec3(-sign(d.x), 0.0, 0.0) : vec3(0.0, 0.0, -sign(d.z));\n    c = bathWall(p, n, footprint(t, abs(dot(d, n)), DOF) + blur, things);\n  }\n  float tt; vec3 tn;\n  if (withTub && boxHit(ro, d, TB0, TB1, tt, tn) && tt < t) {\n    t = tt; floorHit = false;\n    c = bathTub(ro + d * tt, tn, footprint(tt, abs(dot(d, tn)), DOF) + blur);\n  }\n  // the bottles and the duck stand in a plane just in front of the back wall\n  float tp = (-1.262 - ro.z) / d.z;\n  if (things && tp > 0.0 && tp < t && ro.z > -1.262) {\n    vec2 q = (ro + d * tp).xy;\n    if (q.x > -1.32 && q.x < -0.2 && q.y > 0.5 && q.y < 2.0) {\n      vec4 pr = bathProps(q, footprint(tp, 1.0, DOF) + blur, withTub);\n      c = mix(c, pr.rgb * 0.97, pr.a);\n    }\n  }\n  return c;\n}\nvec3 bathFloor(vec3 p, vec3 rd, float t, bool withTub){\n  float fp = footprint(t, -rd.y, DOF);\n  vec2 q = p.xz + vec2(0.05, 0.02);\n  float j = gridCover(q, 0.20, 0.0028, fp);\n  vec3 tile = vec3(0.690, 0.735, 0.780) * (1.0 + (h21(floor(q / 0.20)) - 0.5) * 0.05 * clamp(1.0 - fp / 0.1, 0.0, 1.0));\n  vec3 c = mix(tile, vec3(0.90, 0.92, 0.94), j * 0.8);\n  // darker along the walls and under the tub's side\n  vec2 e = min(p.xz - RM0.xz, RM1.xz - p.xz);\n  if (!withTub) c *= 1.0 - 0.16 * exp(-min(e.x, e.y) / 0.14);\n  else c *= 1.0 - 0.16 * exp(-min(e.x, e.y) / 0.14) - 0.20 * exp(-max(p.z - TB1.z, 0.0) / 0.10) * step(p.x, TB1.x + 0.05);\n  // wet tiles: a soft mirror of the room\n  float F = 0.05 + 0.95 * pow(1.0 - clamp(-rd.y, 0.0, 1.0), 5.0);\n  // (looked at from well above, a wet tile mirrors next to nothing: the room is not worked out there)\n  float k = F * 0.42 * smoothstep(0.055, 0.11, F);\n  if (k > 0.0) {\n    float tr; bool fh;\n    c = mix(c, roomAt(vec3(p.x, 0.002, p.z), vec3(rd.x, -rd.y, rd.z), 0.03, false, withTub, tr, fh), k);\n  }\n  return c;\n}\n// is this point of the floor behind the tub, as seen along this ray?\nbool tubInFront(vec3 ro, vec3 rd, float t){\n  float tt; vec3 tn;\n  return boxHit(ro, rd + (1.0 - abs(sign(rd))) * 1e-5, TB0, TB1, tt, tn) && tt < t;\n}\nvec3 bathView(vec3 ro, vec3 rd, bool skipNear, bool withTub){\n  vec3 c = vec3(0.0);\n  float tg = -ro.y / min(rd.y, -1e-4);\n  vec3 pg = ro + rd * tg;\n  if (skipNear && ro.y > 0.0 && rd.y < -1e-4 && underFloorMesh(pg) && all(greaterThan(pg.xz, RM0.xz)) && all(lessThan(pg.xz, RM1.xz)) && (!withTub || !tubInFront(ro, rd, tg))) gSkipped = true;\n  else {\n    float t; bool fh;\n    c = roomAt(ro, rd, 0.0, true, withTub, t, fh);\n    if (fh && ro.y > 0.0) c = bathFloor(ro + rd * t, rd, t, withTub);\n    else if (fh) c = vec3(0.86, 0.88, 0.90);\n  }\n  return c;\n}\n// 完整浴缸用原有的单次绘制。过渡时两幅图使用同一条视线和同一个混合量。\nbool hiddenAt(vec3 ro, vec3 rd, float t){\n#ifdef BATH_CUTAWAY\n  return false;\n#else\n  return tubInFront(ro, rd, t);\n#endif\n}\nvec3 groundAt(vec3 p, vec3 rd, float t){\n#ifdef BATH_CUTAWAY\n  vec3 clear = bathFloor(p, rd, t, false);\n  if (uTub <= 0.0 || tubInFront(cameraPosition, rd, t)) return clear;\n  return mix(clear, bathFloor(p, rd, t, true), uTub);\n#else\n  return bathFloor(p, rd, t, true);\n#endif\n}\nvec3 sceneAt(vec3 ro, vec3 rd, bool skipNear){\n#ifdef BATH_CUTAWAY\n  vec3 clear = bathView(ro, rd, skipNear, false);\n  if (uTub <= 0.0 || gSkipped) return clear;\n  return mix(clear, bathView(ro, rd, skipNear, true), uTub);\n#else\n  return bathView(ro, rd, skipNear, true);\n#endif\n}\n// steam: thin near the floor, thicker higher up, drifting\nvec3 airAt(vec3 c, vec3 rd, vec2 frag){\n  vec2 q = frag / uViewport;\n  float n = vnoise(vec2(q.x * 2.6 + uSceneTime * 0.02 + 0.25 * sin(q.y * 5.0 - uSceneTime * 0.07), q.y * 2.0 - uSceneTime * 0.06));\n  float a = (0.10 + 0.16 * uRain) * smoothstep(0.15, 1.0, q.y) * (0.45 + 0.9 * n);\n  return mix(c, vec3(0.96, 0.97, 0.98), a);\n}\n#endif\n\n#if SCENE == 2\n// ================================================================ a street at night, in the rain\n// Far lights of signs, windows and cars, all out of focus; wet asphalt that mirrors them in long\n// streaks; a pedestrian crossing behind the legs.\nconst float DOF = 0.02;\nvec3 neon(float k){ return k < 0.27 ? vec3(1.0, 0.20, 0.50) : k < 0.54 ? vec3(0.13, 0.78, 1.0) : k < 0.74 ? vec3(1.0, 0.58, 0.18) : k < 0.88 ? vec3(0.62, 0.36, 1.0) : vec3(1.0, 0.92, 0.78); }\n// Round lights low over the street (lamps, cars, shop fronts), as a lens far out of focus shows\n// them. smear > 0: their mirror image in the wet road, drawn out toward the viewer and fading.\n// (Three rows of them by height; a pixel only looks at the rows and the two cells that can reach it.)\nvec3 cityLights(float az, float el, float smear){\n  vec3 acc = vec3(0.0);\n  const float N = 64.0, cell = 6.2831853 / N;\n  float g = az / cell, ix = floor(g), side = fract(g) > 0.5 ? 1.0 : -1.0;\n  for (int j = 0; j < 3; j++) {\n    float lo = j == 0 ? 0.008 : j == 1 ? 0.07 : 0.16, span = j == 0 ? 0.05 : j == 1 ? 0.08 : 0.15;\n    if (el < lo - 0.026 || (smear == 0.0 && el > lo + span + 0.026)) continue;\n    for (int i = 0; i < 2; i++) {\n      float cx = ix + float(i) * side;\n      vec2 w = vec2(mod(cx, N), float(j));\n      uint n = hashBits(w + 9.2);\n      if (float(n & 1023u) < (j == 0 ? 123.0 : j == 1 ? 256.0 : 460.0)) continue;\n      float lx = (cx + 0.1 + 0.8 * float((n >> 10) & 1023u) / 1023.0) * cell;\n      if (abs(az - lx) > 0.0255) continue;          // (too far to the side for this light, however big it is)\n      uint m = hashBits(w + 3.7);\n      float ly = lo + span * float((n >> 20) & 1023u) / 1023.0;\n      float rad = 0.008 + 0.017 * float(m & 1023u) / 1023.0;\n      float dy = el - ly, fall = 1.0;\n      if (smear > 0.0 && dy > 0.0) { fall = exp(-dy * 3.2); dy /= 1.0 + smear; }\n      float d = length(vec2(az - lx, dy));\n      float disc = (1.0 - smoothstep(rad * 0.80, rad, d)) * (0.66 + 0.34 * smoothstep(rad * 0.45, rad * 0.8, d));\n      acc += neon(float((m >> 10) & 1023u) / 1023.0) * disc * fall * (0.55 + 1.25 * float((m >> 20) & 1023u) / 1023.0);\n    }\n  }\n  return acc;\n}\n// big signs: upright bars of neon with a halo\nvec3 signs(float az, float el, float smear){\n  vec3 acc = vec3(0.0);\n  if (el < 0.08 || (smear == 0.0 && el > 0.42)) return acc;\n  const float N = 30.0, cell = 6.2831853 / N;\n  float g = az / cell, ix = floor(g), side = fract(g) > 0.5 ? 1.0 : -1.0;\n  for (int i = 0; i < 2; i++) {\n    float cx = ix + float(i) * side;\n    uint n = hashBits(vec2(mod(cx, N), 4.4));\n    if (float(n & 255u) < 56.0) continue;\n    float rx = float((n >> 8) & 255u) / 255.0, ry = float((n >> 16) & 255u) / 255.0;\n    float lx = (cx + 0.2 + 0.6 * rx) * cell, ly = 0.17 + 0.12 * ry;\n    vec2 hs = vec2(0.010 + 0.008 * ry, 0.045 + 0.04 * rx);\n    float dy = el - ly, fall = 1.0;\n    if (smear > 0.0 && dy > 0.0) { fall = exp(-dy * 2.4); dy /= 1.0 + smear; }\n    float sd = sdBox2(vec2(az, dy + ly), vec2(lx, ly), hs, 0.008);\n    acc += neon(float(n >> 24) / 255.0) * ((1.0 - smoothstep(-0.008, 0.008, sd)) * 1.5 + exp(-max(sd, 0.0) * 34.0) * 0.30) * fall;\n  }\n  return acc;\n}\nvec3 nightSky(float el){ return mix(vec3(0.105, 0.070, 0.180), vec3(0.022, 0.026, 0.066), smoothstep(-0.02, 0.6, el)); }\nvec3 skyAt(vec3 rd){\n  float el = asin(clamp(rd.y, -1.0, 1.0)), az = atan(rd.x, rd.z);\n  vec3 c = nightSky(el);\n  // buildings: dark fronts of different heights, some windows lit\n  float seg = az / 0.17, id = floor(seg);\n  float top = 0.15 + 0.30 * h21(vec2(id, 2.0)) * (0.5 + 0.5 * h21(vec2(floor(seg * 0.37), 5.0)));\n  float side = min(fract(seg), 1.0 - fract(seg)) * 0.17;\n  float front = (1.0 - smoothstep(top - 0.010, top + 0.010, el)) * smoothstep(0.0, 0.010, side);\n  vec3 wall = mix(vec3(0.040, 0.040, 0.078), vec3(0.070, 0.052, 0.110), h21(vec2(id, 8.0)));\n  vec2 wg = vec2(az / 0.0125, el / 0.019), wid = floor(wg), wf = abs(fract(wg) - 0.5);\n  float lit = step(0.76, h21(wid + id * 13.0)) * (1.0 - smoothstep(0.05, 0.42, wf.x)) * (1.0 - smoothstep(0.04, 0.42, wf.y));\n  wall += mix(vec3(0.60, 0.42, 0.22), vec3(0.30, 0.42, 0.60), step(0.8, h21(wid + 3.0))) * lit * 0.42;\n  c = mix(c, wall, front);\n  c += cityLights(az, el, 0.0) + signs(az, el, 0.0);\n  // rain and spray hanging in the air near the ground\n  return mix(c, vec3(0.16, 0.11, 0.25), exp(-max(el, 0.0) * 9.0) * 0.55);\n}\nvec3 groundAt(vec3 p, vec3 rd, float t){\n  float fp = footprint(t, -rd.y, DOF);\n  float fine = clamp(1.0 - fp / 0.06, 0.0, 1.0);\n  float n = fine > 0.0 ? vnoise(p.xz * 26.0) : 0.5;\n  vec3 c = vec3(0.040, 0.043, 0.062) * (0.8 + 0.4 * n * fine);\n  // the crossing: broad painted bars, worn\n  float zb = lineCover(p.x + 0.42, 0.84, 0.21, fp) * boxCover(p.z, -3.3, -1.25, fp);\n  c = mix(c, vec3(0.26, 0.27, 0.32) * (0.75 + 0.35 * n), zb * 0.75);\n  // shallow puddles gather where the road dips; they mirror better\n  float pud = smoothstep(0.40, 0.66, vnoise(p.xz * 1.5 + 3.0) * 0.8 + 0.1 + 0.1 * sin(p.x * 9.0 + 2.0 * sin(p.z * 7.0)));\n  float el = asin(clamp(-rd.y, 0.0, 1.0)), az = atan(rd.x, rd.z) + (n - 0.5) * 0.03 * (1.0 - 0.7 * pud);\n  float F = (0.05 + 0.95 * pow(1.0 - clamp(-rd.y, 0.0, 1.0), 4.0)) * mix(0.45, 0.95, pud);\n  c = mix(c, nightSky(el) + cityLights(az, el, 6.0) + signs(az, el, 5.0), F);\n  // rings where the rain lands\n  if (uRain > 0.0 && fine > 0.0) {\n    vec2 g = p.xz / 0.17, id = floor(g);\n    vec2 r = h22(id);\n    float clock = uSceneTime * (0.8 + 0.5 * r.x) + r.y, ph = fract(clock);\n    float ring = exp(-pow((length(fract(g) - 0.5 - (r - 0.5) * 0.5) * 0.17 - ph * 0.05) / 0.003, 2.0)) * (1.0 - ph) * (1.0 - ph) * step(0.62, h21(id + floor(clock) * 7.0));\n    c += vec3(0.22, 0.26, 0.40) * ring * fine * uRain;\n  }\n  // far away the road goes into the haze\n  return mix(c, vec3(0.115, 0.080, 0.185), 1.0 - exp(-t / 30.0));\n}\nvec3 sceneAt(vec3 ro, vec3 rd, bool skipNear){\n  vec3 c = vec3(0.0);\n  if (ro.y > 0.0 && rd.y < -1e-4) { float t = -ro.y / rd.y; vec3 p = ro + rd * t; if (skipNear && underFloorMesh(p)) gSkipped = true; else c = groundAt(p, rd, t); }\n  else c = skyAt(rd.y < 0.0 ? vec3(rd.x, -rd.y, rd.z) : rd);\n  return c;\n}\nbool hiddenAt(vec3 ro, vec3 rd, float t){ return false; }\n// rain in the distance: faint slanted streaks\nvec3 airAt(vec3 c, vec3 rd, vec2 frag){\n  if (uRain > 0.0) {\n    vec2 q = frag / uViewport.y;\n    vec2 g = vec2((q.x + q.y * 0.12) * 110.0, q.y * 4.0 + uSceneTime * 3.6);\n    float s = h21(vec2(floor(g.x), floor(g.y + h21(vec2(floor(g.x), 1.0)) * 7.0)));\n    float streak = step(0.94, s) * (1.0 - smoothstep(0.0, 0.5, abs(fract(g.x) - 0.5)));\n    c += vec3(0.22, 0.24, 0.36) * streak * 0.20 * uRain;\n  }\n  return c;\n}\n#endif\n\n#if SCENE == 3\n// ================================================================ by the pool\n// A pale stone deck in full sun; behind the legs the water, turquoise, with a net of light on\n// the bottom; a white wall and a hedge on the far side, blue sky above.\nconst float DOF = 0.014;\nconst float POOL_Z = -0.60, COPING = 0.17, POOL_END = -17.0;\nvec3 blueSky(float el){ return mix(vec3(0.70, 0.88, 1.0), vec3(0.20, 0.52, 0.96), smoothstep(0.0, 0.85, el)); }\nvec3 skyAt(vec3 rd){\n  float el = asin(clamp(rd.y, -1.0, 1.0)), az = atan(rd.x, rd.z);\n  vec3 c = blueSky(el);\n  if (el > 0.05 && el < 0.60) {\n    float cl = smoothstep(0.46, 0.70, fbm(vec2(az * 1.7, el * 6.5) + 4.0));\n    c = mix(c, vec3(1.0), cl * smoothstep(0.05, 0.14, el) * (1.0 - smoothstep(0.30, 0.60, el)) * 0.9);\n  }\n  // the far side of the garden: hedge above a white wall\n  if (el < 0.16) {\n    float hedgeTop = 0.112 + 0.022 * vnoise(vec2(az * 13.0, 2.0)) + 0.010 * vnoise(vec2(az * 31.0, 7.0));\n    vec3 hedge = mix(vec3(0.20, 0.44, 0.25), vec3(0.38, 0.62, 0.32), vnoise(vec2(az * 24.0, el * 34.0)) * 0.65 + vnoise(vec2(az * 55.0, el * 70.0)) * 0.35);\n    hedge *= mix(0.80, 1.06, smoothstep(0.06, 0.13, el));\n    c = mix(c, hedge, 1.0 - smoothstep(hedgeTop - 0.014, hedgeTop + 0.014, el));\n    c = mix(c, vec3(0.97, 0.96, 0.93) * mix(0.86, 1.0, smoothstep(0.0, 0.06, el)), 1.0 - smoothstep(0.058, 0.064, el));\n  }\n  return c;\n}\nvec3 groundAt(vec3 p, vec3 rd, float t){\n  float fp = footprint(t, -rd.y, DOF);\n  float fine = clamp(1.0 - fp / 0.08, 0.0, 1.0);\n  // the deck: big pale slabs\n  vec2 q = p.xz + vec2(0.17, 0.05);\n  float j = gridCover(q, 0.45, 0.0028, fp);\n  vec3 deck = vec3(0.905, 0.865, 0.790) * (1.0 + (h21(floor(q / 0.45)) - 0.5) * 0.07 * clamp(1.0 - fp / 0.2, 0.0, 1.0)) * (0.955 + 0.09 * vnoise(p.xz * 34.0) * fine);\n  deck = mix(deck, vec3(0.66, 0.62, 0.56), j * 0.75);\n  // the coping stones along the edge\n  float onCop = boxCover(p.z, POOL_Z - COPING, POOL_Z, fp);\n  vec3 cop = vec3(0.975, 0.97, 0.955) * (1.0 - 0.10 * lineCover(p.x + 0.2, 0.6, 0.002, fp)) * (1.0 - 0.07 * smoothstep(POOL_Z - 0.02, POOL_Z, p.z));\n  vec3 c = mix(deck, cop, onCop);\n  // the water\n  float inW = boxCover(p.z, POOL_END, POOL_Z - COPING, fp);\n  if (inW > 0.0) {\n    float deep = smoothstep(0.0, 7.0, POOL_Z - COPING - p.z);\n    vec3 w = mix(vec3(0.34, 0.86, 0.90), vec3(0.07, 0.50, 0.82), deep);\n    // tiles on the bottom, wobbling under the surface\n    vec2 wq = p.xz + 0.03 * vec2(sin(p.z * 9.0 + uSceneTime * 1.3), sin(p.x * 8.0 - uSceneTime * 1.1));\n    w *= 1.0 - 0.13 * gridCover(wq, 0.25, 0.007, fp) * (1.0 - deep);\n    w += vec3(0.60, 0.52, 0.40) * caustic(p.xz * 1.5, uSceneTime * 0.8) * clamp(1.0 - fp / 0.16, 0.0, 1.0) * (1.0 - 0.55 * deep);\n    // the sky mirrored where the view skims the surface, and sun dancing on the ripples\n    float F = 0.02 + 0.98 * pow(1.0 - clamp(-rd.y, 0.0, 1.0), 5.0);\n    w = mix(w, blueSky(asin(clamp(-rd.y, 0.0, 1.0))), F * 0.8);       // (the plain sky: ripples would break up any cloud)\n    vec2 sg = p.xz * vec2(7.0, 3.0), sid = floor(sg);\n    vec2 sr = h22(sid);\n    float tw = smoothstep(0.86, 1.0, sin(uSceneTime * (2.0 + 3.0 * sr.x) + sr.y * 6.28)) * step(0.6, sr.x);\n    w += vec3(1.0) * tw * (1.0 - smoothstep(0.0, 0.32, length(fract(sg) - 0.5 - (sr - 0.5) * 0.4))) * 0.9 * clamp(1.0 - fp / 0.5, 0.0, 1.0);\n    // the shade of the edge on the water right below it\n    w *= 1.0 - 0.34 * exp(-(POOL_Z - COPING - p.z) / 0.045);\n    // a swim ring drifting on the water\n    vec2 rv = p.xz - vec2(-1.37 + 0.06 * sin(uSceneTime * 0.21), -3.16 + 0.05 * sin(uSceneTime * 0.17 + 1.0));\n    float rr = length(rv), e = fp + 0.004;\n    float ringM = (1.0 - smoothstep(0.225 - e, 0.225 + e, rr)) * smoothstep(0.115 - e, 0.115 + e, rr);\n    vec3 ringC = mix(vec3(0.97, 0.97, 0.96), vec3(0.96, 0.33, 0.30), smoothstep(-0.25, 0.25, sin(atan(rv.y, rv.x) * 4.0 + 0.6 + uSceneTime * 0.05) / max(e * 14.0, 0.2)));\n    ringC *= 0.84 + 0.22 * (1.0 - abs(rr - 0.17) / 0.055);\n    w *= 1.0 - 0.20 * (1.0 - smoothstep(0.225, 0.29, length(rv - vec2(0.03, 0.02))));\n    w = mix(w, ringC, ringM);\n    c = mix(c, w, inW);\n  }\n  return mix(c, vec3(0.80, 0.90, 0.96), (1.0 - exp(-t / 60.0)) * 0.8);\n}\nvec3 sceneAt(vec3 ro, vec3 rd, bool skipNear){\n  vec3 c = vec3(0.0);\n  if (ro.y > 0.0 && rd.y < -1e-4) { float t = -ro.y / rd.y; vec3 p = ro + rd * t; if (skipNear && underFloorMesh(p)) gSkipped = true; else c = groundAt(p, rd, t); }\n  else c = skyAt(rd.y < 0.0 ? vec3(rd.x, -rd.y, rd.z) : rd);\n  return c;\n}\nbool hiddenAt(vec3 ro, vec3 rd, float t){ return false; }\nvec3 airAt(vec3 c, vec3 rd, vec2 frag){ return c; }\n#endif\n\n#if SCENE >= 4\n// ================================================================ simple rooms and a garden\n// One lightweight backdrop shared by the added scenes: each picks its own wall, floor and light.\nconst float DOF = 0.012;\nvec3 skyAt(vec3 rd){\n  float el = asin(clamp(rd.y, -1.0, 1.0)), az = atan(rd.x, -rd.z);\n#if SCENE == 4\n  vec3 c = mix(vec3(0.93, 0.86, 0.78), vec3(0.99, 0.95, 0.90), smoothstep(-0.10, 0.50, el));\n  float win = boxCover(az, -0.55, 0.55, 0.02) * boxCover(el, -0.02, 0.22, 0.02);\n  vec3 sky = mix(vec3(0.62, 0.80, 0.96), vec3(0.88, 0.94, 1.0), smoothstep(-0.02, 0.22, el));\n  sky *= 1.0 - 0.32 * (1.0 - smoothstep(0.004, 0.014, abs(az)));\n  c = mix(c, sky, win);\n  c *= 0.95 + 0.05 * vnoise(vec2(az * 18.0, el * 9.0));\n#elif SCENE == 5\n  vec3 c = mix(vec3(0.80, 0.88, 0.81), vec3(0.96, 0.97, 0.93), smoothstep(0.12, 0.32, el));\n  float board = boxCover(az, -0.75, 0.75, 0.02) * boxCover(el, -0.02, 0.20, 0.02);\n  vec3 green = vec3(0.22, 0.42, 0.34) * (0.92 + 0.10 * vnoise(vec2(az * 22.0, el * 40.0)));\n  float chalk = lineCover(el, 0.045, 0.0015, 0.006) * step(0.0, sin(az * 37.0));\n  green += vec3(0.55, 0.62, 0.56) * chalk * 0.25;\n  c = mix(c, green, board * 0.9);\n#else\n  vec3 c = mix(vec3(0.72, 0.88, 1.0), vec3(0.24, 0.55, 0.93), smoothstep(0.0, 0.90, el));\n  float cl = smoothstep(0.55, 0.75, fbm(vec2(az * 2.2, el * 7.0) + 3.0));\n  c = mix(c, vec3(1.0), cl * smoothstep(0.03, 0.16, el) * (1.0 - smoothstep(0.32, 0.70, el)) * 0.85);\n  if (el < 0.14) {\n    float tops = 0.09 + 0.03 * vnoise(vec2(az * 9.0, 1.0)) + 0.015 * vnoise(vec2(az * 23.0, 4.0));\n    vec3 tree = mix(vec3(0.15, 0.34, 0.19), vec3(0.34, 0.55, 0.28), vnoise(vec2(az * 28.0, el * 30.0)));\n    c = mix(c, tree, 1.0 - smoothstep(tops - 0.012, tops + 0.012, el));\n  }\n#endif\n  return c;\n}\nvec3 groundAt(vec3 p, vec3 rd, float t){\n  float fp = footprint(t, max(-rd.y, 0.07), DOF);\n  vec2 q = p.xz;\n#if SCENE == 4\n  float plank = gridCover(q, 0.19, 0.0018, fp);\n  vec3 wood = vec3(0.72, 0.55, 0.42) * (0.94 + 0.12 * vnoise(vec2(q.x * 8.0, floor(q.y / 0.19) * 3.1)));\n  wood = mix(wood, vec3(0.48, 0.34, 0.26), plank * 0.6);\n  vec3 c = mix(wood, vec3(0.82, 0.72, 0.68), (1.0 - smoothstep(0.0, 0.9, length(q - vec2(0.0, -0.25)))) * 0.75);\n#elif SCENE == 5\n  float g = gridCover(q, 0.32, 0.0025, fp);\n  vec3 tile = vec3(0.86, 0.87, 0.82) * (0.97 + 0.05 * h21(floor(q / 0.32)));\n  vec3 c = mix(tile, vec3(0.54, 0.58, 0.55), g * 0.65);\n#else\n  float path = boxCover(q.x, -0.42, 0.42, fp);\n  vec3 grass = mix(vec3(0.33, 0.52, 0.28), vec3(0.48, 0.66, 0.34), fbm(q * 2.2));\n  vec3 stone = vec3(0.78, 0.76, 0.70) * (0.96 + 0.07 * vnoise(q * 9.0));\n  vec3 c = mix(grass, stone, path);\n#endif\n  return mix(c, vec3(0.86, 0.90, 0.94), (1.0 - exp(-t / 70.0)) * 0.55);\n}\nvec3 sceneAt(vec3 ro, vec3 rd, bool skipNear){\n  vec3 c = vec3(0.0);\n  if (ro.y > 0.0 && rd.y < -1e-4) { float t = -ro.y / rd.y; vec3 p = ro + rd * t; if (skipNear && underFloorMesh(p)) gSkipped = true; else c = groundAt(p, rd, t); }\n  else c = skyAt(rd.y < 0.0 ? vec3(rd.x, -rd.y, rd.z) : rd);\n  return c;\n}\nbool hiddenAt(vec3 ro, vec3 rd, float t){ return false; }\nvec3 airAt(vec3 c, vec3 rd, vec2 frag){ return c; }\n#endif\n";
var ht = {
  lean: {
    label: "倚胯",
    hipTilt: 8,
    legs: [{
      x: y,
      z: 0.015,
      yaw: -2,
      twist: 20,
      roll: -4.5,
      valgus: 9,
      pitch: -17,
      knee: 38,
      heel: 7
    }, {
      x: y - 0.002,
      yaw: 7,
      roll: -6.5,
      valgus: 2,
      pitch: 1.5,
      knee: 3
    }],
    waist: {
      roll: 4
    }
  },
  step: {
    label: "一前一后",
    legs: [{
      x: y - 0.002,
      z: 0.018,
      yaw: 4,
      twist: 16,
      roll: -8,
      valgus: 4,
      pitch: -19,
      knee: 19,
      heel: 2
    }, {
      x: y - 0.002,
      z: -0.008,
      yaw: 8,
      roll: -4.4,
      valgus: 2.5,
      pitch: 6,
      knee: 3
    }],
    waist: {
      roll: 2
    }
  },
  kneein: {
    label: "屈膝",
    legs: [{
      x: y - 0.002,
      z: 0.015,
      yaw: -6,
      twist: 12,
      roll: -8.5,
      valgus: 17,
      pitch: -24,
      knee: 50,
      heel: 33
    }, {
      x: y - 0.002,
      yaw: 6,
      roll: -5.5,
      valgus: 2.5,
      pitch: 2,
      knee: 3
    }],
    waist: {
      roll: 3
    }
  },
  crossed: {
    label: "交叉",
    legs: [{
      x: y - 0.004,
      z: 0.02,
      yaw: 4,
      twist: 10,
      roll: -15,
      valgus: 5,
      pitch: -21,
      knee: 34,
      heel: 16
    }, {
      x: y - 0.004,
      z: -0.004,
      yaw: 7,
      roll: -4.4,
      valgus: 2.5,
      pitch: 3,
      knee: 3
    }],
    waist: {
      roll: 3
    }
  },
  together: {
    label: "并立",
    legs: [{
      x: y - 0.002,
      yaw: 6,
      roll: -5,
      valgus: 4.2,
      knee: 2
    }, {
      x: y - 0.002,
      yaw: 3,
      roll: -4.8,
      valgus: 4.4,
      pitch: -1.5,
      knee: 4
    }]
  },
  tiptoe: {
    label: "踮脚",
    legs: [{
      x: y - 0.002,
      yaw: 7,
      roll: -4.8,
      valgus: 4.6,
      heel: 36,
      knee: 2
    }, {
      x: y - 0.002,
      yaw: 4,
      roll: -5,
      valgus: 4.8,
      pitch: -2,
      knee: 5,
      heel: 34
    }]
  },
  arch: {
    label: "翘臀",
    legs: [{
      x: y - 0.002,
      yaw: 5,
      roll: -4.8,
      valgus: 4.5,
      pitch: -2,
      heel: 34,
      knee: 2
    }, {
      x: y - 0.002,
      yaw: 3,
      roll: -5,
      valgus: 4.7,
      pitch: -3.5,
      knee: 4,
      heel: 31
    }],
    pelvis: {
      pitch: 10
    },
    waist: {
      pitch: -3
    }
  },
  point: {
    label: "足尖点地",
    legs: [{
      x: y - 0.002,
      z: 0.01,
      yaw: 12,
      twist: 8,
      roll: 0,
      valgus: 2,
      pitch: -24,
      ankle: 24,
      toe: -8,
      reach: true
    }, {
      x: y - 0.002,
      yaw: 6,
      roll: -5.2,
      valgus: 2.5,
      pitch: 1,
      knee: 3
    }]
  },
  pigeon: {
    label: "内八",
    legs: [{
      x: y - 0.008,
      yaw: -14,
      roll: -2,
      valgus: 9,
      pitch: -6,
      knee: 12
    }, {
      x: y - 0.008,
      yaw: -11,
      roll: -1.6,
      valgus: 8.5,
      pitch: -4,
      knee: 9
    }]
  },
  single: {
    label: "单腿",
    solo: true,
    legs: [{
      x: 0
    }, {
      x: 0.092,
      yaw: 6
    }]
  },
  wide: {
    label: "外八",
    legs: [{
      x: y - 0.008,
      yaw: 14,
      roll: -2,
      valgus: 8.5,
      pitch: -5,
      knee: 11
    }, {
      x: y - 0.008,
      yaw: 11,
      roll: -1.6,
      valgus: 8,
      pitch: -4,
      knee: 9
    }]
  },
  vstep: {
    label: "V 字步",
    hipTilt: 4,
    legs: [{
      x: y - 0.014,
      z: 0.01,
      yaw: -10,
      roll: -6,
      valgus: 6,
      pitch: -12,
      knee: 24,
      heel: 8
    }, {
      x: y + 0.01,
      z: -0.008,
      yaw: 10,
      roll: -5,
      valgus: 5,
      pitch: 4,
      knee: 6
    }],
    waist: {
      roll: 2
    }
  },
  heelup: {
    label: "高跟挺立",
    legs: [{
      x: y - 0.002,
      yaw: 6,
      roll: -4.8,
      valgus: 4.4,
      pitch: -3,
      heel: 38,
      knee: 2
    }, {
      x: y - 0.002,
      yaw: 4,
      roll: -5,
      valgus: 4.6,
      pitch: -2,
      heel: 36,
      knee: 4
    }],
    pelvis: {
      pitch: 5
    },
    waist: {
      pitch: -2
    }
  },
  side: {
    label: "侧身",
    hipTilt: 10,
    legs: [{
      x: y - 0.002,
      z: 0.02,
      yaw: -4,
      twist: 16,
      roll: -7,
      valgus: 7,
      pitch: -14,
      knee: 26,
      heel: 6
    }, {
      x: y - 0.004,
      z: -0.01,
      yaw: 8,
      roll: -5,
      valgus: 3,
      pitch: 3,
      knee: 4
    }],
    waist: {
      roll: 6
    }
  },
  squat: {
    label: "半蹲",
    legs: [{
      x: y - 0.008,
      z: 0.012,
      yaw: -8,
      twist: 10,
      roll: -10,
      valgus: 20,
      pitch: -30,
      knee: 62,
      heel: 36
    }, {
      x: y - 0.008,
      z: -0.006,
      yaw: 8,
      roll: -7,
      valgus: 12,
      pitch: -12,
      knee: 48,
      heel: 30
    }],
    waist: {
      pitch: -4
    }
  },
  shy: {
    label: "害羞内扣",
    legs: [{
      x: y - 0.006,
      yaw: -9,
      roll: -3,
      valgus: 7,
      pitch: -8,
      knee: 18
    }, {
      x: y - 0.006,
      yaw: -7,
      roll: -2.8,
      valgus: 6.5,
      pitch: -6,
      knee: 15
    }],
    waist: {
      roll: 2
    }
  },
  sitcross: {
    label: "翘二郎腿",
    chair: true,
    drop: 0.35,
    pelvis: {
      pitch: 10
    },
    legs: [{
      x: y - 0.012,
      z: 0.032,
      yaw: -26,
      twist: 20,
      roll: -10,
      valgus: 20,
      pitch: -55,
      knee: 106,
      heel: 40
    }, {
      x: y + 0.006,
      z: -0.012,
      yaw: 18,
      roll: -4,
      valgus: 5,
      pitch: -30,
      knee: 58,
      heel: 24
    }],
    waist: {
      roll: 5
    }
  },
  sitside: {
    label: "侧坐",
    chair: true,
    drop: 0.35,
    pelvis: {
      pitch: 8
    },
    legs: [{
      x: y - 0.01,
      z: 0.024,
      yaw: -14,
      twist: 14,
      roll: -8,
      valgus: 16,
      pitch: -32,
      knee: 72,
      heel: 12
    }, {
      x: y - 0.004,
      z: -0.008,
      yaw: 8,
      roll: -3,
      valgus: 5,
      pitch: -6,
      knee: 26,
      heel: 6
    }],
    waist: {
      roll: 8
    }
  },
  kneel: {
    label: "交叠腿",
    pelvis: {
      pitch: 12
    },
    legs: [{
      x: y - 0.008,
      z: 0.012,
      yaw: -8,
      roll: -8,
      valgus: 12,
      pitch: -36,
      knee: 82,
      heel: 12
    }, {
      x: y - 0.008,
      z: -0.006,
      yaw: 8,
      roll: -6,
      valgus: 10,
      pitch: -28,
      knee: 76,
      heel: 10
    }],
    waist: {
      pitch: -3
    }
  },
  leglift: {
    label: "抬腿",
    legs: [{
      x: y - 0.006,
      z: 0.012,
      yaw: -8,
      twist: 8,
      roll: -7,
      valgus: 10,
      pitch: -34,
      knee: 44,
      heel: 18
    }, {
      x: y - 0.002,
      z: -0.006,
      yaw: 5,
      roll: -4,
      valgus: 3,
      pitch: 2,
      knee: 4
    }],
    pelvis: {
      pitch: 5
    },
    waist: {
      roll: -3
    }
  },
  leanback: {
    label: "后仰",
    legs: [{
      x: y - 0.004,
      z: 0.012,
      yaw: -6,
      roll: -6,
      valgus: 8,
      pitch: -10,
      knee: 28,
      heel: 12
    }, {
      x: y - 0.004,
      z: -0.006,
      yaw: 6,
      roll: -5,
      valgus: 6,
      pitch: -6,
      knee: 22,
      heel: 10
    }],
    pelvis: {
      pitch: -8
    },
    waist: {
      pitch: -8
    }
  },
  mleg: {
    label: "M 字开腿",
    chair: true,
    drop: 0.35,
    pelvis: {
      pitch: 6
    },
    legs: [{
      x: y - 0.03,
      z: 0.035,
      yaw: 30,
      twist: -8,
      roll: -10,
      valgus: 24,
      pitch: -40,
      knee: 92,
      heel: 36
    }, {
      x: y - 0.03,
      z: 0.035,
      yaw: 30,
      twist: -8,
      roll: -10,
      valgus: 24,
      pitch: -40,
      knee: 92,
      heel: 36
    }],
    waist: {
      pitch: 2
    }
  },
  seiza: {
    label: "跪坐",
    drop: 0.34,
    legs: [{
      x: y - 0.004,
      z: -0.01,
      yaw: -8,
      twist: 6,
      roll: -6,
      valgus: 6,
      pitch: -58,
      knee: 120,
      heel: 64
    }, {
      x: y - 0.004,
      z: -0.01,
      yaw: 8,
      twist: 6,
      roll: -6,
      valgus: 6,
      pitch: -58,
      knee: 120,
      heel: 64
    }],
    pelvis: {
      pitch: -4
    },
    waist: {
      pitch: 4
    }
  },
  duck: {
    label: "鸭子坐",
    drop: 0.40,
    legs: [{
      x: y - 0.012,
      z: 0.005,
      yaw: 40,
      twist: -8,
      roll: -10,
      valgus: 30,
      pitch: -56,
      knee: 122,
      heel: 64
    }, {
      x: y - 0.012,
      z: 0.005,
      yaw: 40,
      twist: -8,
      roll: -10,
      valgus: 30,
      pitch: -56,
      knee: 122,
      heel: 64
    }],
    pelvis: {
      pitch: -6
    },
    waist: {
      pitch: 6
    }
  }
};
var Ht = ["lean", "step", "kneein", "crossed", "together", "tiptoe", "arch", "point", "pigeon", "single", "wide", "vstep", "heelup", "side", "squat", "shy", "sitcross", "sitside", "kneel", "leglift", "leanback", "mleg", "seiza", "duck"];
var I0 = "lean";
var _t = [["preset", "套装"], ["library", "素材库"], ["pose", "姿势"], ["style", "款式"], ["color", "颜色"], ["material", "材质"], ["pattern", "花纹"], ["fun", "彩蛋"]];
var p0 = [["", "不变"], ["sakura", "变樱粉"], ["mist", "变雾蓝"], ["taro", "变香芋紫"], ["cherry", "变正红"]];
var u0 = [["auto", "随款式"], ["clean", le.clean.label], ["elastic", le.elastic.label], ["picot", le.picot.label], ["lace", le.lace.label], ["frill", le.frill.label], ["rib", le.rib.label], ["piping", le.piping.label], ["scallop", le.scallop.label]];
var Wt = {
  w: 180,
  h: 240
};
var m = (_0x397971, _0x2b59a6 = {}, _0x237f05 = []) => {
  let _0x2b2169 = document.createElement(_0x397971);
  for (let [_0x6b9eb4, _0x125a41] of Object.entries(_0x2b59a6)) {
    if (_0x6b9eb4 === "text") {
      _0x2b2169.textContent = _0x125a41;
    } else if (_0x6b9eb4 === "class") {
      _0x2b2169.className = _0x125a41;
    } else {
      _0x2b2169.setAttribute(_0x6b9eb4, _0x125a41);
    }
  }
  for (let _0xe39bed of _0x237f05) {
    _0x2b2169.append(_0xe39bed);
  }
  return _0x2b2169;
};
var W = (_0x15cbb6, _0x3217d8, _0x418c11 = "") => m("div", {
  class: "chips " + _0x418c11,
  "data-key": _0x15cbb6
}, _0x3217d8.map(([_0x461756, _0x550405, _0x344402 = {}]) => m("button", {
  "data-v": _0x461756,
  text: _0x550405,
  ..._0x344402
})));
var ee = (_0x26a441, _0x1103ae) => m("div", {
  class: "row"
}, [m("span", {
  class: "label",
  text: _0x26a441
}), _0x1103ae]);
function dt(_0x59d2c6, _0x23ad8d) {
  let _0x2ff4d8 = [];
  let _0x28abf4 = [];
  let _0x3e393e = null;
  for (let [_0x156418, _0x50d902, _0x342e4e] of _0x23ad8d) {
    if (_0x342e4e && _0x342e4e !== _0x3e393e) {
      _0x3e393e = _0x342e4e;
      _0x28abf4.push(m("span", {
        class: "cards-head",
        text: _0x342e4e
      }));
    }
    let _0x482886 = m("canvas", {
      width: Wt.w,
      height: Wt.h,
      "aria-hidden": "true"
    });
    _0x2ff4d8.push(_0x482886);
    _0x28abf4.push(m("button", {
      class: "card",
      "data-v": _0x156418
    }, [_0x482886, m("span", {
      text: _0x50d902
    })]));
  }
  return {
    box: m("div", {
      class: "cards",
      "data-key": _0x59d2c6
    }, _0x28abf4),
    canvases: _0x2ff4d8
  };
}
var Ut = _0x51449f => m("label", {
  class: "swatch custom",
  title: _0x51449f,
  "aria-label": _0x51449f
}, [m("input", {
  type: "color",
  value: "#7fb9c9"
})]);
function j0(_0x84b048, _0x202472) {
  _0x84b048.textContent = "";
  let _0x4f7cec = m("div", {
    class: "tabs",
    role: "tablist",
    "aria-label": "衣橱分类"
  }, _t.map(([_0x359336, _0x4d6e88], _0x446975) => m("button", {
    role: "tab",
    "data-tab": _0x359336,
    "aria-selected": String(_0x446975 === 0),
    text: _0x4d6e88
  })));
  let _0xb33e57 = m("p", {
    class: "pane-hint"
  });
  let _0xff4a16 = m("p", {
    class: "pane-hint"
  });
  let _0x4e97fd = Ut("自选颜色");
  let _0x1811a1 = W("color", Rt.map(_0x212aae => [_0x212aae, "", {
    class: "swatch",
    style: "--c:" + Pe[_0x212aae].dye,
    "aria-label": Pe[_0x212aae].label,
    title: Pe[_0x212aae].label
  }]), "swatches");
  _0x1811a1.append(_0x4e97fd);
  let _0x5f8e2a = m("button", {
    class: "pill real-skin",
    type: "button",
    text: "真人肤质",
    title: "换成更接近真人的暖肤色"
  });
  _0x5f8e2a.addEventListener("click", () => {
    let _0x4c1e2d = !_0x5f8e2a.classList.contains("on");
    _0x5f8e2a.classList.toggle("on", _0x4c1e2d);
    if (window.__taisiSkin) window.__taisiSkin(_0x4c1e2d);
  });
  _0x1811a1.append(_0x5f8e2a);
  let _0x234ef4 = dt("preset", it.map((_0xc614a9, _0x30d2eb) => [String(_0x30d2eb), _0xc614a9.name, Bt[_0xc614a9.style]]));
  let _0x9a12cd = m("div", {
    class: "cards library",
    "data-key": "library"
  });
  for (let [_0x4b7d21, _0x3c81aa] of [["经典", [16, 17, 18]], ["清甜", [19, 20, 21]], ["大胆", [22, 23, 24]], ["玩水", [25, 26, 27]]]) {
    _0x9a12cd.append(m("span", {
      class: "cards-head",
      text: _0x4b7d21
    }));
    for (let _0x2f55d8 of _0x3c81aa) {
      _0x9a12cd.append(m("button", {
        class: "libcard",
        "data-key": "preset",
        "data-v": String(_0x2f55d8),
        text: it[_0x2f55d8].name
      }));
    }
  }
  let _0x55e341 = m("div", {
    class: "cards saved-cards",
    "data-key": "saved",
    hidden: ""
  });
  function _0x49954e(_0x2bf68a) {
    _0x55e341.hidden = false;
    _0x55e341.replaceChildren();
    _0x55e341.append(m("span", {
      class: "cards-head",
      text: "我的搭配"
    }));
    if (!_0x2bf68a.length) {
      _0x55e341.append(m("p", {
        class: "cards-empty",
        text: "还没有收藏。点右上角的相机，拍好后点「收藏这一套」，就会出现在这里。"
      }));
      return;
    }
    for (let {
      id: _0x3a3d1a,
      thumb: _0x19eed6,
      pose: _0xafcb44,
      scene: _0x30da17
    } of _0x2bf68a) {
      let _0x423fd7 = ht[_0xafcb44]?.label || "搭配";
      let _0x26eae9 = [_0x423fd7, ct[_0x30da17]?.label].filter(Boolean).join(" · ");
      let _0x158fa3 = m("button", {
        class: "card",
        "data-v": _0x3a3d1a,
        title: _0x26eae9,
        "aria-label": "换上" + _0x26eae9
      }, [m("img", {
        src: _0x19eed6,
        alt: "",
        loading: "lazy"
      }), m("span", {
        text: _0x423fd7
      })]);
      let _0x15b691 = m("button", {
        class: "saved-remove",
        "data-v": _0x3a3d1a,
        title: "移除",
        "aria-label": "移除" + _0x26eae9,
        text: "×"
      });
      _0x55e341.append(m("div", {
        class: "saved-item"
      }, [_0x158fa3, _0x15b691]));
    }
  }
  let _0x48ffe4 = dt("pose", Ht.map(_0x157d7a => [_0x157d7a, ht[_0x157d7a].label]));
  let _0x24b592 = [["pose", null, [_0x48ffe4.box, m("p", {
    class: "pane-hint keys",
    text: "键盘数字键 1 到 9 也能换前九个姿势。"
  })]], ["preset", null, [_0x55e341, _0x234ef4.box, m("p", {
    class: "pane-hint",
    text: "每套都是配好的：丝袜、内裤和站姿一起换。想自己搭，再去后面几页。"
  })]], ["library", null, [_0x9a12cd, m("p", {
    class: "pane-hint",
    text: "素材库按风格分了四组，点一下整套换上。这里都是新配的组合，老套装仍在「套装」页。"
  })]], ["style", "leg", [ee("长度", W("length", zt.map(_0xf4e544 => [_0xf4e544, je[_0xf4e544].label]))), ee("袜口", W("cuff", Pt.map(_0xeeb73 => [_0xeeb73, Ye[_0xeeb73].label]))), ee("吊带", W("garter", [["0", "不要"], ["1", "要（大腿袜）"]]))]], ["style", "panty", [ee("裁剪", W("cut", Dt.map(_0x45ee2d => [_0x45ee2d, Fe[_0x45ee2d].label]))), ee("边饰", W("edge", u0)), ee("结饰", W("bow", [["0", "不要"], ["1", "蝴蝶结"], ["small", "同色小结"]])), ee("腰带", W("belt", Ft.map(_0x2e7c59 => [_0x2e7c59, ge[_0x2e7c59].label])))]], ["color", null, [_0x1811a1]], ["material", "leg", [ee("材质", W("material", Lt.map(_0x5d2efb => [_0x5d2efb, Me[_0x5d2efb].label]))), ee("厚度", W("denier", Et.map(_0x2b4521 => [String(_0x2b4521), _0x2b4521 + "D"]))), _0xb33e57]], ["material", "panty", [ee("面料", W("fabric", Mt.map(_0x1a10cf => [_0x1a10cf, se[_0x1a10cf].label]))), _0xff4a16]], ["pattern", "leg", [W("pattern", Ct.map(_0x47d0f0 => [_0x47d0f0, Je[_0x47d0f0].label]))]], ["pattern", "panty", [W("print", qt.map(_0x3344da => [_0x3344da, Ke[_0x3344da].label])), m("p", {
    class: "pane-hint",
    text: "印花用第二种颜色印在布面上；条纹就是蓝白条纹那一类。"
  })]], ["fun", "leg", [ee("显形", W("secret", At.map(_0x4e371d => [_0x4e371d, _0x4e371d === "none" ? "无" : "藏" + Ve[_0x4e371d].label]))), ee("变色", W("wetColor", p0)), m("p", {
    class: "pane-hint",
    text: "平时看不出来，泼上水才显出来。选好以后往腿上泼水试试。"
  })]]];
  let _0x5223dc = m("div", {
    class: "panes"
  }, _0x24b592.map(([_0x2ba2ad, _0x29cd51, _0xb1bd86]) => {
    let _0x3a1948 = m("div", {
      class: "pane",
      "data-pane": _0x2ba2ad,
      role: "tabpanel"
    }, _0xb1bd86);
    if (_0x29cd51) {
      _0x3a1948.dataset.item = _0x29cd51;
    }
    return _0x3a1948;
  }));
  let _0x58766a = (_0x2107d8, _0x29220b, _0x39812d) => m("div", {
    class: "seg",
    "data-key": _0x2107d8,
    role: "radiogroup",
    "aria-label": _0x29220b
  }, _0x39812d.map(([_0xd72897, _0x4e3d58]) => m("button", {
    "data-v": _0xd72897,
    role: "radio",
    text: _0x4e3d58
  })));
  let _0x3afe07 = _0x58766a("item", "换哪一件", [["leg", "丝袜"], ["panty", "内裤"]]);
  let _0x25e1d6 = _0x58766a("target", "穿在哪条腿上", [["-1", "双腿"], ["0", "左腿"], ["1", "右腿"]]);
  _0x25e1d6.classList.add("target");
  let _0x2ed0de = m("div", {
    class: "sheet-head"
  }, [_0x3afe07, _0x25e1d6]);
  let _0x913df6 = m("button", {
    id: "favoriteBtn",
    class: "pill"
  }, [m("span", {
    class: "heart",
    "aria-hidden": "true",
    text: "♡"
  }), m("span", {
    text: "收藏"
  })]);
  let _0x2a8dcf = m("button", {
    id: "randomBtn",
    class: "pill",
    text: "随机一套"
  });
  let _0x2d280a = m("button", {
    id: "freshPair",
    class: "pill",
    text: "换一双新的"
  });
  let _0x2703e4 = m("button", {
    id: "shareBtn",
    class: "pill",
    text: "复制链接",
    title: "把这一套连同姿势和场景生成一个链接"
  });
  let _0x38fc12 = m("div", {
    class: "sheet-foot"
  }, [m("div", {
    class: "foot-actions"
  }, [_0x913df6, _0x2a8dcf, _0x2d280a, _0x2703e4])]);
  _0x84b048.append(_0x2ed0de, _0x4f7cec, _0x5223dc, _0x38fc12);
  let _0x5f0954 = _t[0][0];
  let _0x3c05b7 = "leg";
  let _0x41d9b9 = _0x4f7cec.querySelector("[data-tab=\"fun\"]");
  function _0x429bb7() {
    _0x2d280a.hidden = _0x3c05b7 !== "leg" || !_0x202472.damaged();
  }
  function _0xe01aee(_0x1ddca7) {
    if (_0x1ddca7 === "fun" && _0x3c05b7 === "panty") {
      _0x1ddca7 = "style";
    }
    _0x5f0954 = _0x1ddca7;
    for (let _0x4d776b of _0x4f7cec.children) {
      _0x4d776b.setAttribute("aria-selected", String(_0x4d776b.dataset.tab === _0x1ddca7));
    }
    for (let _0x5c6e84 of _0x5223dc.children) {
      _0x5c6e84.hidden = _0x5c6e84.dataset.pane !== _0x1ddca7 || !!_0x5c6e84.dataset.item && _0x5c6e84.dataset.item !== _0x3c05b7;
    }
    _0x5223dc.scrollTop = 0;
    _0x41d9b9.hidden = _0x3c05b7 === "panty";
    let _0x362086 = _0x4f7cec.querySelector("[aria-selected=\"true\"]");
    if (_0x362086 && _0x362086.scrollIntoView) {
      _0x362086.scrollIntoView({
        block: "nearest",
        inline: "nearest"
      });
    }
    if (_0x202472.tabShown) {
      _0x202472.tabShown(_0x1ddca7);
    }
  }
  _0x4f7cec.addEventListener("click", _0x5e5b1d => {
    let _0x3c6d55 = _0x5e5b1d.target.closest("button");
    if (_0x3c6d55) {
      _0xe01aee(_0x3c6d55.dataset.tab);
      _0x91c047();
    }
  });
  let _0x2a6ad9 = _0x333cfc => !_0x333cfc.trimWaist && !_0x333cfc.trimLeg ? "auto" : _0x333cfc.trimLeg === "frill" ? "frill" : _0x333cfc.trimWaist === "rib" ? "rib" : _0x333cfc.trimLeg || _0x333cfc.trimWaist;
  function _0x91c047() {
    _0x429bb7();
    let _0x22fac4 = _0x202472.spec();
    let _0x5e34d5 = _0x202472.panty();
    let _0x4078be = _0x3c05b7 === "panty";
    let _0x1fac76 = _0x5e34d5.bow === null ? !!Fe[_0x5e34d5.cut].bow : _0x5e34d5.bow;
    let _0x1ebda3 = {
      pose: _0x202472.poseName(),
      length: _0x22fac4.length,
      cuff: _0x22fac4.cuff,
      garter: _0x22fac4.garter ? "1" : "0",
      material: _0x22fac4.material,
      denier: String(_0x22fac4.denier),
      pattern: _0x22fac4.pattern,
      secret: _0x22fac4.secret,
      wetColor: _0x22fac4.wetColor || "",
      target: String(_0x202472.solo() ? -1 : _0x202472.targetLeg()),
      item: _0x3c05b7,
      cut: _0x5e34d5.cut,
      edge: _0x2a6ad9(_0x5e34d5),
      bow: _0x1fac76 === "small" ? "small" : _0x1fac76 ? "1" : "0",
      belt: _0x5e34d5.belt || "lace",
      fabric: _0x5e34d5.fabric,
      print: _0x5e34d5.print,
      color: _0x4078be ? _0x5e34d5.color : _0x22fac4.color
    };
    for (let _0x5a5ad8 of _0x84b048.querySelectorAll("[data-key]")) {
      let _0x15415a = _0x1ebda3[_0x5a5ad8.dataset.key];
      for (let _0x1e0452 of _0x5a5ad8.querySelectorAll("button")) {
        let _0x50cd03 = _0x15415a !== undefined && _0x1e0452.dataset.v === _0x15415a;
        _0x1e0452.classList.toggle("on", _0x50cd03);
        if (_0x1e0452.getAttribute("role") === "radio") {
          _0x1e0452.setAttribute("aria-checked", String(_0x50cd03));
        }
      }
    }
    _0x2ed0de.classList.toggle("no-target", _0x4078be || _0x5f0954 === "pose" || _0x5f0954 === "preset" || _0x202472.solo());
    let _0x3e66fd = _0x4078be ? _0x5e34d5.color : _0x22fac4.color;
    _0x4e97fd.classList.toggle("on", !Pe[_0x3e66fd]);
    if (!Pe[_0x3e66fd]) {
      _0x4e97fd.style.setProperty("--c", _0x3e66fd);
    }
    let _0xb8f4e = Me[_0x22fac4.material];
    let _0x316b83 = se[_0x5e34d5.fabric];
    _0xb33e57.textContent = _0xb8f4e.label + "：" + _0xb8f4e.hint + (_0xb8f4e.minDenier ? "。这种料子不透，厚度不起作用。" : "。");
    _0xff4a16.textContent = _0x316b83.label + "：" + _0x316b83.hint + (_0x5e34d5.fabric === "lace" ? "。中间有衬里。" : "。");
    _0x5223dc.querySelector("[data-key=\"denier\"]").classList.toggle("idle", _0xb8f4e.minDenier > 0);
    _0x5223dc.querySelector("[data-key=\"garter\"]").classList.toggle("idle", _0x22fac4.length !== "thigh");
    _0x5223dc.querySelector("[data-key=\"cuff\"]").classList.toggle("idle", _0x22fac4.length === "tights");
    _0x5223dc.querySelector("[data-key=\"print\"]").classList.toggle("idle", _0x5e34d5.fabric === "lace" || _0x5e34d5.fabric === "latex");
    _0x5223dc.querySelector("[data-key=\"belt\"]").classList.toggle("idle", !_0x22fac4.garter || _0x22fac4.length !== "thigh");
  }
  _0x84b048.addEventListener("click", _0x4ac21c => {
    let _0x504014 = _0x4ac21c.target.closest("button");
    let _0x33a8d9 = _0x504014 && _0x504014.closest("[data-key]");
    if (!_0x33a8d9) {
      if (_0x504014 === _0x2d280a) {
        _0x202472.fresh();
        return;
      }
      if (_0x504014 === _0x2a8dcf) {
        _0x202472.random();
        _0x91c047();
      } else if (_0x504014 === _0x2703e4) {
        _0x202472.share();
      } else if (_0x504014 === _0x913df6) {
        _0x202472.save();
      }
      return;
    }
    let _0xbf9720 = _0x33a8d9.dataset.key;
    let _0x6e54f6 = _0x504014.dataset.v;
    if (_0xbf9720 === "saved") {
      if (_0x504014.classList.contains("saved-remove")) {
        _0x202472.removeSaved(_0x6e54f6);
      } else {
        _0x202472.wearSaved(_0x6e54f6);
      }
      return;
    }
    if (_0xbf9720 === "item") {
      _0x3c05b7 = _0x6e54f6;
      _0xe01aee(_0x5f0954 === "pose" || _0x5f0954 === "preset" ? "style" : _0x5f0954);
    } else if (_0xbf9720 === "pose") {
      _0x202472.pose(_0x6e54f6);
    } else if (_0xbf9720 === "preset") {
      _0x202472.preset(Number(_0x6e54f6));
    } else if (_0xbf9720 === "target") {
      _0x202472.target(Number(_0x6e54f6));
    } else if (_0xbf9720 === "denier") {
      _0x202472.wear({
        denier: Number(_0x6e54f6)
      });
    } else if (_0xbf9720 === "garter") {
      _0x202472.wear(_0x6e54f6 === "1" ? {
        garter: true,
        length: "thigh"
      } : {
        garter: false
      });
    } else if (_0xbf9720 === "wetColor") {
      _0x202472.wear({
        wetColor: _0x6e54f6 || null
      });
    } else if (_0xbf9720 === "cut") {
      _0x202472.wearPanty({
        cut: _0x6e54f6,
        trimWaist: null,
        trimLeg: null,
        bow: null
      });
    } else if (_0xbf9720 === "edge") {
      _0x202472.wearPanty(_0x6e54f6 === "auto" ? {
        trimWaist: null,
        trimLeg: null
      } : _0x6e54f6 === "frill" ? {
        trimWaist: "picot",
        trimLeg: "frill"
      } : _0x6e54f6 === "rib" ? {
        trimWaist: "rib",
        trimLeg: "elastic"
      } : {
        trimWaist: _0x6e54f6,
        trimLeg: _0x6e54f6
      });
    } else if (_0xbf9720 === "bow") {
      _0x202472.wearPanty({
        bow: _0x6e54f6 === "small" ? "small" : _0x6e54f6 === "1"
      });
    } else if (_0xbf9720 === "belt") {
      _0x202472.wearPanty({
        belt: _0x6e54f6
      });
    } else if (_0xbf9720 === "fabric" || _0xbf9720 === "print") {
      _0x202472.wearPanty({
        [_0xbf9720]: _0x6e54f6
      });
    } else if (_0xbf9720 === "color") {
      (_0x3c05b7 === "panty" ? _0x202472.wearPanty : _0x202472.wear)({
        color: _0x6e54f6
      });
    } else {
      _0x202472.wear({
        [_0xbf9720]: _0x6e54f6
      });
    }
    _0x91c047();
  });
  _0x4e97fd.querySelector("input").addEventListener("input", _0x23ac00 => {
    (_0x3c05b7 === "panty" ? _0x202472.wearPanty : _0x202472.wear)({
      color: _0x23ac00.target.value
    });
    _0x91c047();
  });
  _0x234ef4.box.addEventListener("pointerover", _0x379931 => {
    let _0x6a2557 = _0x379931.target.closest(".card");
    if (_0x6a2557 && _0x379931.pointerType === "mouse" && _0x202472.preview) {
      _0x202472.preview(Number(_0x6a2557.dataset.v));
    }
  });
  _0x234ef4.box.addEventListener("pointerleave", _0x5d2ba6 => {
    if (_0x5d2ba6.pointerType === "mouse" && _0x202472.preview) {
      _0x202472.preview(null);
    }
  });
  _0x234ef4.box.addEventListener("wheel", _0x4fd002 => {
    let _0x13bd38 = _0x234ef4.box;
    let _0x540e55 = _0x13bd38.scrollWidth - _0x13bd38.clientWidth;
    if (_0x540e55 < 1 || _0x4fd002.ctrlKey || Math.abs(_0x4fd002.deltaX) >= Math.abs(_0x4fd002.deltaY)) {
      return;
    }
    let _0x31abba = _0x4fd002.deltaY * (_0x4fd002.deltaMode === 1 ? 33 : _0x4fd002.deltaMode === 2 ? _0x13bd38.clientWidth : 1);
    if (!(_0x31abba > 0 ? _0x13bd38.scrollLeft >= _0x540e55 - 1 : _0x13bd38.scrollLeft <= 0)) {
      _0x4fd002.preventDefault();
      _0x13bd38.scrollLeft += _0x31abba;
    }
  }, {
    passive: false
  });
  _0xe01aee(_0x5f0954);
  _0x91c047();
  return {
    sync: _0x91c047,
    syncDamage: _0x429bb7,
    showTab: _0xe01aee,
    showSaved: _0x49954e,
    presetCanvases: _0x234ef4.canvases,
    poseCanvases: _0x48ffe4.canvases,
    get tab() {
      return _0x5f0954;
    },
    get item() {
      return _0x3c05b7;
    }
  };
}
function Y0(_0x5702a4, _0x33681d) {
  _0x5702a4.textContent = "";
  let _0x4435be = m("p", {
    class: "pane-hint"
  });
  let _0xde759a = dt("scene", st.map(_0xe1aa52 => [_0xe1aa52, ct[_0xe1aa52].label]));
  let _0x4893f6 = {};
  st.forEach((_0x1db91c, _0x123ab2) => {
    _0x4893f6[_0x1db91c] = _0xde759a.canvases[_0x123ab2];
  });
  let _0x14270b = Ut("自选底色");
  let _0x2c43e1 = W("backdrop", Gt.map(_0x49076e => [_0x49076e, "", {
    class: "swatch",
    style: "--c:" + Ae[_0x49076e].bottom,
    "aria-label": Ae[_0x49076e].label,
    title: Ae[_0x49076e].label
  }]), "swatches");
  _0x2c43e1.append(_0x14270b);
  let _0x30f87f = ee("底色", _0x2c43e1);
  let _0x219f6b = W("light", $t.map(_0x26083c => [_0x26083c, It[_0x26083c].label]));
  let _0x395b6a = ee("光线", _0x219f6b);
  _0x5702a4.append(_0xde759a.box, _0x30f87f, _0x395b6a, _0x4435be);
  let _0x2c3f90 = {
    studio: "影棚：干净的纸背景，底色可以换，适合拍照。",
    bath: "浴室：「细雨」在这里是头顶的花洒，湿地砖会映出腿的倒影。",
    street: "夜雨街头：这里一直下着雨，霓虹的光勾在丝袜上，也映在路面上。",
    pool: "泳池边：太阳底下，水面的波光会晃到腿上。"
  };
  function _0x22fcdd() {
    let _0x512440 = _0x33681d.sceneName();
    let _0x510f68 = _0x33681d.backdropName();
    for (let _0x311195 of _0xde759a.box.children) {
      _0x311195.classList.toggle("on", _0x311195.dataset.v === _0x512440);
    }
    for (let _0x1d2503 of _0x2c43e1.querySelectorAll("button")) {
      _0x1d2503.classList.toggle("on", _0x1d2503.dataset.v === _0x510f68);
    }
    _0x14270b.classList.toggle("on", !Ae[_0x510f68]);
    if (!Ae[_0x510f68]) {
      _0x14270b.style.setProperty("--c", _0x510f68);
    }
    for (let _0x4ad166 of _0x219f6b.children) {
      let _0x72284 = _0x4ad166.dataset.v === _0x33681d.lightName();
      _0x4ad166.classList.toggle("on", _0x72284);
      _0x4ad166.setAttribute("aria-pressed", String(_0x72284));
    }
    _0x395b6a.hidden = _0x30f87f.hidden = _0x512440 !== "studio";
    _0x4435be.textContent = _0x2c3f90[_0x512440] || "";
  }
  _0x5702a4.addEventListener("click", _0x47f32f => {
    let _0x211d74 = _0x47f32f.target.closest("button");
    let _0x55cc56 = _0x211d74 && _0x211d74.closest("[data-key]");
    if (_0x55cc56) {
      if (_0x55cc56.dataset.key === "scene") {
        _0x33681d.scene(_0x211d74.dataset.v);
      } else if (_0x55cc56.dataset.key === "light") {
        _0x33681d.light(_0x211d74.dataset.v);
      } else {
        _0x33681d.backdrop(_0x211d74.dataset.v);
      }
      _0x22fcdd();
    }
  });
  _0x14270b.querySelector("input").addEventListener("input", _0x1238b9 => {
    _0x33681d.backdrop(_0x1238b9.target.value);
    _0x22fcdd();
  });
  _0x22fcdd();
  return {
    sync: _0x22fcdd,
    canvases: _0x4893f6
  };
}
export { G as a, y as b, Z as c, R as d, ut as e, b0 as f, m0 as g, g0 as h, ye as i, gt as j, v0 as k, w0 as l, x0 as m, Xt as n, Qt as o, y0 as p, je as q, zt as r, Ye as s, Pt as t, Me as u, Lt as v, Et as w, Je as x, Ct as y, Ve as z, At as A, Pe as B, Rt as C, rt as D, o0 as E, a0 as F, n0 as G, it as H, T0 as I, S0 as J, z0 as K, Fe as L, Dt as M, le as N, E0 as O, se as P, Mt as Q, Ke as R, qt as S, C0 as T, ge as U, Ft as V, A0 as W, R0 as X, B0 as Y, O0 as Z, s0 as _, D0 as $, h0 as aa, d0 as ba, st as ca, ct as da, It as ea, Gt as fa, Ae as ga, q0 as ha, f0 as ia, F0 as ja, ht as ka, Ht as la, I0 as ma, p0 as na, u0 as oa, Wt as pa, j0 as qa, Y0 as ra };