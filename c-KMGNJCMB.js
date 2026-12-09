import "./c-Z6SMJ3PX.js";
var t = (_0x1313d7, _0xd142a6 = {}, _0x5cdaed = []) => {
  let _0x10e52c = document.createElement(_0x1313d7);
  for (let [_0x94232f, _0x523b21] of Object.entries(_0xd142a6)) {
    if (_0x523b21 != null && _0x523b21 !== false) {
      if (_0x94232f === "text") {
        _0x10e52c.textContent = _0x523b21;
      } else if (_0x94232f === "class") {
        _0x10e52c.className = _0x523b21;
      } else if (_0x94232f === "html") {
        _0x10e52c.innerHTML = _0x523b21;
      } else if (_0x94232f.startsWith("on")) {
        _0x10e52c.addEventListener(_0x94232f.slice(2), _0x523b21);
      } else {
        _0x10e52c.setAttribute(_0x94232f, _0x523b21 === true ? "" : _0x523b21);
      }
    }
  }
  for (let _0x2c272d of [].concat(_0x5cdaed)) {
    if (_0x2c272d != null && _0x2c272d !== false) {
      _0x10e52c.append(_0x2c272d);
    }
  }
  return _0x10e52c;
};
var C = (_0x469493, _0x4834d5 = "") => "<svg class=\"" + _0x4834d5 + "\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">" + _0x469493 + "</svg>";
var w = {
  close: C("<path d=\"M7 7l10 10M17 7L7 17\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>"),
  person: C("<circle cx=\"12\" cy=\"8.4\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"/><path d=\"M5.2 19.2c1.1-3.5 3.7-5.3 6.8-5.3s5.7 1.8 6.8 5.3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\"/>"),
  wish: C("<path d=\"M12 4.3l2.3 4.7 5.1.7-3.7 3.6.9 5.1L12 16l-4.6 2.4.9-5.1-3.7-3.6 5.1-.7z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/>"),
  eye: C("<path d=\"M2.8 12s3.4-6 9.2-6 9.2 6 9.2 6-3.4 6-9.2 6-9.2-6-9.2-6z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"12\" r=\"2.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"/>"),
  eyeOff: C("<path d=\"M2.8 12s3.4-6 9.2-6 9.2 6 9.2 6-3.4 6-9.2 6-9.2-6-9.2-6z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"12\" r=\"2.8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"/><path d=\"M4.6 4.6l14.8 14.8\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\"/>"),
  thumb: C("<path d=\"M7.6 10.6v8.6H5a1 1 0 0 1-1-1v-6.6a1 1 0 0 1 1-1zM7.6 10.6l3.2-5.8a1.7 1.7 0 0 1 3.1 1.3l-.8 3.4h5a2 2 0 0 1 2 2.3l-1 5.8a2 2 0 0 1-2 1.6H7.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/>")
};
var h = null;
async function v(_0x25ed74, _0x3d429b, _0x10f40d) {
  let _0x28cceb = new AbortController();
  let _0x2eb49c = setTimeout(() => _0x28cceb.abort(), 12000);
  try {
    let _0x409a62 = {
      method: _0x25ed74,
      credentials: "same-origin",
      signal: _0x28cceb.signal
    };
    if (_0x25ed74 === "POST") {
      _0x409a62.headers = {
        "Content-Type": "application/json"
      };
      _0x409a62.body = JSON.stringify(_0x10f40d || {});
    }
    let _0x10feb2 = await fetch(_0x3d429b, _0x409a62);
    let _0x533b8a = await _0x10feb2.json();
    return {
      status: _0x10feb2.status,
      data: _0x533b8a
    };
  } catch {
    return {
      status: 0,
      data: {}
    };
  } finally {
    clearTimeout(_0x2eb49c);
  }
}
var p = null;
var M = null;
function W() {
  p = t("div", {
    id: "mLayer",
    class: "m-layer",
    hidden: true
  });
  let _0x28343f = t("div", {
    class: "m-scrim",
    onclick: () => $()
  });
  M = t("section", {
    class: "m-sheet",
    role: "dialog",
    "aria-modal": "true"
  });
  p.append(_0x28343f, M);
  document.body.append(p);
  addEventListener("keydown", _0x3a5fd0 => {
    if (_0x3a5fd0.key === "Escape" && !p.hidden) {
      _0x3a5fd0.stopPropagation();
      $();
    }
  }, true);
}
function T(_0x1ca865, _0x1d4a20, _0xd5981e, {
  wide: _0x1e68ed = false
} = {}) {
  M.className = "m-sheet m-" + _0x1ca865 + (_0x1e68ed ? " m-wide" : "");
  M.setAttribute("aria-label", _0x1d4a20);
  M.replaceChildren(t("button", {
    class: "m-close",
    "aria-label": "关闭",
    html: w.close,
    onclick: () => $()
  }), ...[].concat(_0xd5981e));
  p.hidden = false;
  document.body.classList.add("m-sheet-open");
  requestAnimationFrame(() => p.classList.add("show"));
}
function $() {
  if (!!p && !p.hidden) {
    p.classList.remove("show");
    p.hidden = true;
    document.body.classList.remove("m-sheet-open");
  }
}
var L = (_0x4a80b3, _0x41c8f4, _0x5dae73 = "m-btn") => t("button", {
  class: _0x5dae73,
  type: "button",
  text: _0x4a80b3,
  onclick: _0x41c8f4
});
var q = (_0x2a3c9f, _0x293355, _0x370ed1 = null) => t("label", {
  class: "m-field"
}, [t("span", {
  class: "m-label",
  text: _0x2a3c9f
}), t("span", {
  class: "m-input"
}, [_0x293355, _0x370ed1])]);
function N(_0x14aa89) {
  let _0x13e92e = t("input", {
    type: "password",
    autocomplete: _0x14aa89,
    maxlength: "64",
    spellcheck: "false",
    autocapitalize: "off",
    required: true
  });
  let _0x5a2ba1 = t("button", {
    type: "button",
    class: "m-eye",
    "aria-label": "显示密码",
    "aria-pressed": "false",
    html: w.eye
  });
  _0x5a2ba1.onclick = () => {
    let _0x37535b = _0x13e92e.type === "password";
    _0x13e92e.type = _0x37535b ? "text" : "password";
    _0x5a2ba1.setAttribute("aria-pressed", String(_0x37535b));
    _0x5a2ba1.setAttribute("aria-label", _0x37535b ? "隐藏密码" : "显示密码");
    _0x5a2ba1.innerHTML = _0x37535b ? w.eyeOff : w.eye;
  };
  return {
    input: _0x13e92e,
    eye: _0x5a2ba1
  };
}
function H(_0x4f7552 = "register", _0x25791c = z) {
  let _0x6d11d6 = t("div", {
    class: "m-seg",
    role: "tablist"
  });
  let _0x559948 = t("input", {
    type: "text",
    autocomplete: "username",
    maxlength: "16",
    spellcheck: "false",
    autocapitalize: "off",
    required: true,
    placeholder: "2 到 16 个字"
  });
  let _0x38da93 = N(_0x4f7552 === "register" ? "new-password" : "current-password");
  let _0x286b1f = t("div", {
    class: "m-status",
    "aria-live": "polite"
  });
  let _0x302f52 = t("div", {
    class: "m-error",
    role: "alert"
  });
  let _0x1f2971 = t("p", {
    class: "m-note",
    text: "暂时没有找回密码的功能，请记好密码"
  });
  let _0x30a705 = t("button", {
    class: "m-btn primary",
    type: "submit"
  });
  let _0x1cb776 = t("form", {
    class: "m-form",
    novalidate: true
  }, [q("账号名", _0x559948), _0x286b1f, q("密码", _0x38da93.input, _0x38da93.eye), _0x1f2971, _0x302f52, t("div", {
    class: "m-actions"
  }, [_0x30a705])]);
  let _0x4c88bc = 0;
  let _0x4dfa6c = 0;
  let _0x55668e = _0x3bcc3e => {
    _0x286b1f.replaceChildren();
    _0x286b1f.className = "m-status";
    if (_0x3bcc3e) {
      if (_0x3bcc3e.free) {
        _0x286b1f.classList.add("ok");
        _0x286b1f.textContent = "这个名字可以用";
        return;
      }
      _0x286b1f.classList.add("bad");
      _0x286b1f.append(t("span", {
        text: _0x3bcc3e.msg || "这个名字不能用"
      }));
      if (_0x3bcc3e.suggest && _0x3bcc3e.suggest.length) {
        _0x286b1f.append(t("span", {
          class: "m-suggest"
        }, _0x3bcc3e.suggest.map(_0x4d4b45 => t("button", {
          type: "button",
          class: "m-chip",
          text: _0x4d4b45,
          onclick: () => {
            _0x559948.value = _0x4d4b45;
            _0x55668e({
              free: true
            });
            _0x38da93.input.focus();
          }
        }))));
      }
    }
  };
  _0x559948.addEventListener("input", () => {
    _0x302f52.textContent = "";
    if (_0x4f7552 !== "register") {
      return;
    }
    clearTimeout(_0x4dfa6c);
    let _0x494e97 = _0x559948.value.trim();
    let _0x2edde9 = ++_0x4c88bc;
    if ([..._0x494e97].length < 2) {
      _0x55668e(null);
      return;
    }
    _0x4dfa6c = setTimeout(async () => {
      let _0x14c6b7 = await v("GET", "/api/name?n=" + encodeURIComponent(_0x494e97));
      if (_0x2edde9 === _0x4c88bc && _0x14c6b7.status === 200) {
        _0x55668e(_0x14c6b7.data);
      }
    }, 350);
  });
  let _0x1d23dc = _0x4de003 => {
    _0x4f7552 = _0x4de003;
    for (let _0x44d7b8 of _0x6d11d6.children) {
      let _0x15f3e0 = _0x44d7b8.dataset.m === _0x4de003;
      _0x44d7b8.classList.toggle("on", _0x15f3e0);
      _0x44d7b8.setAttribute("aria-selected", String(_0x15f3e0));
    }
    _0x30a705.textContent = _0x4de003 === "register" ? "注册" : "登录";
    _0x1f2971.hidden = _0x4de003 !== "register";
    _0x286b1f.hidden = _0x4de003 !== "register";
    _0x38da93.input.autocomplete = _0x4de003 === "register" ? "new-password" : "current-password";
    _0x559948.placeholder = _0x4de003 === "register" ? "2 到 16 个字" : "";
    _0x55668e(null);
    _0x302f52.textContent = "";
    if (_0x4de003 === "register" && _0x559948.value.trim()) {
      _0x559948.dispatchEvent(new Event("input"));
    }
  };
  for (let [_0x546901, _0x5049c6] of [["register", "注册"], ["login", "登录"]]) {
    _0x6d11d6.append(t("button", {
      type: "button",
      role: "tab",
      "data-m": _0x546901,
      text: _0x5049c6,
      onclick: () => _0x1d23dc(_0x546901)
    }));
  }
  _0x1cb776.addEventListener("submit", async _0x342068 => {
    _0x342068.preventDefault();
    _0x302f52.textContent = "";
    if ([..._0x559948.value.trim()].length < 2) {
      _0x302f52.textContent = "请输入账号名";
      return;
    }
    if (_0x38da93.input.value.length < 6) {
      _0x302f52.textContent = "密码要 6 到 64 位";
      return;
    }
    _0x30a705.disabled = true;
    let _0x28d86a = await v("POST", _0x4f7552 === "register" ? "/api/register" : "/api/login", {
      name: _0x559948.value.trim(),
      password: _0x38da93.input.value
    });
    _0x30a705.disabled = false;
    if (_0x28d86a.status === 200 && _0x28d86a.data.user) {
      h = _0x28d86a.data.user;
      if (!p.hidden && _0x1cb776.isConnected) {
        _0x25791c();
      }
      return;
    }
    if (_0x28d86a.status === 409 && _0x28d86a.data.error === "taken") {
      _0x55668e({
        free: false,
        msg: _0x28d86a.data.msg,
        suggest: _0x28d86a.data.suggest
      });
      return;
    }
    _0x302f52.textContent = _0x28d86a.status === 0 ? "连不上服务器，请稍后再试" : _0x28d86a.data.msg || "没有成功，请再试一次";
  });
  T("auth", _0x4f7552 === "register" ? "注册" : "登录", [t("h2", {
    class: "m-title",
    text: "雨丝账号"
  }), _0x6d11d6, _0x1cb776]);
  _0x1d23dc(_0x4f7552);
  if (matchMedia("(pointer: fine)").matches) {
    _0x559948.focus();
  }
}
function z() {
  if (!h) {
    H("login", z);
    return;
  }
  T("account", "账号", [t("h2", {
    class: "m-title",
    text: h.name
  }), t("div", {
    class: "m-actions"
  }, [L("我的许愿", () => j("mine"), "m-btn primary"), L("修改密码", G), L("退出登录", async () => {
    if ((await v("POST", "/api/logout")).status === 200) {
      h = null;
      $();
    } else {
      B("暂时无法退出", "请稍后再试。");
    }
  }, "m-btn quiet")])]);
}
async function I(_0x37b056) {
  let _0x4ab1f4 = t("p", {
    class: "m-lead",
    role: "status",
    text: "正在加载…"
  });
  T("loading", "加载中", _0x4ab1f4);
  let _0x3b3ea3 = await v("POST", "/api/state");
  if (!p.hidden && !!_0x4ab1f4.isConnected) {
    if (_0x3b3ea3.status === 200) {
      h = _0x3b3ea3.data.user;
      _0x37b056();
    } else {
      B("暂时连不上社区", "稍后可以再试。");
    }
  }
}
function B(_0xe6c13e, _0x43dc18) {
  T("notice", _0xe6c13e, [t("h2", {
    class: "m-title",
    text: _0xe6c13e
  }), t("p", {
    class: "m-lead",
    text: _0x43dc18
  }), t("div", {
    class: "m-actions"
  }, [L("好", () => $(), "m-btn")])]);
}
function G() {
  let _0x539986 = N("current-password");
  let _0x4cbeb2 = N("new-password");
  let _0x295cf9 = t("div", {
    class: "m-error",
    role: "alert"
  });
  let _0x35f6b = t("button", {
    class: "m-btn primary",
    type: "submit",
    text: "保存"
  });
  let _0x1b9348 = t("form", {
    class: "m-form",
    novalidate: true
  }, [q("原来的密码", _0x539986.input, _0x539986.eye), q("新密码", _0x4cbeb2.input, _0x4cbeb2.eye), t("p", {
    class: "m-note",
    text: "改好以后，其他设备上的登录会退出"
  }), _0x295cf9, t("div", {
    class: "m-actions"
  }, [_0x35f6b, L("返回", () => z(), "m-btn quiet")])]);
  _0x1b9348.addEventListener("submit", async _0x2810f1 => {
    _0x2810f1.preventDefault();
    if (_0x4cbeb2.input.value.length < 6) {
      _0x295cf9.textContent = "新密码要 6 到 64 位";
      return;
    }
    _0x35f6b.disabled = true;
    let _0x4cc696 = await v("POST", "/api/password", {
      old: _0x539986.input.value,
      password: _0x4cbeb2.input.value
    });
    _0x35f6b.disabled = false;
    if (_0x4cc696.status === 200) {
      B("密码改好了", "下次登录用新密码。");
    } else {
      _0x295cf9.textContent = _0x4cc696.status === 0 ? "连不上服务器，请稍后再试" : _0x4cc696.data.msg || "没有成功，请再试一次";
    }
  });
  T("password", "修改密码", [t("h2", {
    class: "m-title",
    text: "修改密码"
  }), _0x1b9348]);
}
var F = {
  received: "已收到",
  planned: "计划中",
  done: "已实现"
};
var f = "hot";
function j(_0xc4049e = f) {
  f = _0xc4049e;
  let _0x2ffc38 = t("div", {
    class: "m-seg m-tabs3",
    role: "tablist"
  });
  let _0x164d82 = t("div", {
    class: "m-wishes",
    "aria-live": "polite"
  });
  let _0x4b7274 = t("button", {
    type: "button",
    class: "m-btn quiet m-more",
    text: "加载更多",
    hidden: true
  });
  let _0x409b74 = t("p", {
    class: "m-flash",
    "aria-live": "polite"
  });
  let _0x104257 = 0;
  let _0x21dfc5 = _0x19ccd6 => {
    _0x409b74.textContent = _0x19ccd6;
    _0x409b74.classList.add("on");
    clearTimeout(_0x104257);
    _0x104257 = setTimeout(() => _0x409b74.classList.remove("on"), 3200);
  };
  let _0x129f98 = 0;
  let _0x6452d = false;
  let _0x40cfde = _0x163923 => {
    let _0x4c2778 = new Date(_0x163923 + 28800000);
    return _0x4c2778.getUTCMonth() + 1 + "月" + _0x4c2778.getUTCDate() + "日";
  };
  let _0x5b88b0 = _0x58b390 => {
    let _0x4a3117 = t("button", {
      type: "button",
      class: "m-vote" + (_0x58b390.voted ? " on" : ""),
      "aria-pressed": String(!!_0x58b390.voted),
      "aria-label": "点赞，现在 " + _0x58b390.votes + " 个",
      disabled: _0x58b390.pending || undefined
    }, [t("span", {
      class: "m-vote-icon",
      html: w.thumb
    }), t("span", {
      class: "m-vote-n",
      text: String(_0x58b390.votes)
    })]);
    _0x4a3117.onclick = async () => {
      if (!h) {
        H("login", () => j(f));
        return;
      }
      _0x4a3117.disabled = true;
      let _0x2d699f = await v("POST", "/api/wishes/" + _0x58b390.id + "/vote");
      _0x4a3117.disabled = false;
      if (_0x2d699f.status === 200) {
        _0x58b390.voted = _0x2d699f.data.voted;
        _0x58b390.votes = _0x2d699f.data.votes;
        _0x4a3117.classList.toggle("on", _0x58b390.voted);
        _0x4a3117.setAttribute("aria-pressed", String(_0x58b390.voted));
        _0x4a3117.querySelector(".m-vote-n").textContent = String(_0x58b390.votes);
        _0x4a3117.setAttribute("aria-label", "点赞，现在 " + _0x58b390.votes + " 个");
      } else {
        _0x21dfc5(_0x2d699f.status === 0 ? "连不上服务器，请稍后再试" : _0x2d699f.data.msg || "没有成功，请再试一次");
      }
    };
    return _0x4a3117;
  };
  let _0x552d51 = _0x228e7b => t("article", {
    class: "m-wish" + (_0x228e7b.mine ? " mine" : "")
  }, [t("p", {
    class: "m-wish-text",
    text: _0x228e7b.text
  }), t("div", {
    class: "m-wish-meta"
  }, [t("span", {
    class: "m-wish-who",
    text: _0x228e7b.author + " · " + _0x40cfde(_0x228e7b.created)
  }), _0x228e7b.pending ? t("span", {
    class: "m-state-tag wait",
    text: "审核中"
  }) : _0x228e7b.status ? t("span", {
    class: "m-state-tag " + _0x228e7b.status,
    text: F[_0x228e7b.status]
  }) : null, _0x5b88b0(_0x228e7b)]), _0x228e7b.reply ? t("p", {
    class: "m-reply"
  }, [t("b", {
    text: "官方回复"
  }), t("span", {
    text: _0x228e7b.reply
  })]) : null]);
  async function _0x400467(_0x3d48b6) {
    if (_0x6452d) {
      return;
    }
    _0x6452d = true;
    if (_0x3d48b6) {
      _0x129f98 = 0;
      _0x164d82.replaceChildren(t("p", {
        class: "m-empty",
        text: "正在加载…"
      }));
    }
    let _0x1d40d9 = await v("GET", "/api/wishes?tab=" + f + "&offset=" + _0x129f98);
    _0x6452d = false;
    if (_0x3d48b6) {
      _0x164d82.replaceChildren();
    }
    if (_0x1d40d9.status !== 200) {
      _0x164d82.append(t("p", {
        class: "m-empty",
        text: _0x1d40d9.status === 0 ? "连不上服务器，请稍后再试" : "许愿池暂时打不开，请稍后再试"
      }));
      _0x4b7274.hidden = true;
      return;
    }
    let _0x3cff63 = _0x1d40d9.data.items || [];
    _0x129f98 += _0x3cff63.length;
    for (let _0x1c9825 of _0x3cff63) {
      _0x164d82.append(_0x552d51(_0x1c9825));
    }
    if (!_0x164d82.children.length) {
      _0x164d82.append(t("p", {
        class: "m-empty",
        text: f === "mine" ? h ? "你还没有许过愿" : "登录后能看到自己许的愿" : "还没有人许愿，来当第一个"
      }));
    }
    _0x4b7274.hidden = !_0x1d40d9.data.more;
    if (h) {
      _0x51f48a(_0x1d40d9.data.left);
    }
  }
  _0x4b7274.onclick = () => _0x400467(false);
  for (let [_0x25078d, _0x589838] of [["hot", "最热"], ["new", "最新"], ["mine", "我的"]]) {
    _0x2ffc38.append(t("button", {
      type: "button",
      role: "tab",
      "data-t": _0x25078d,
      text: _0x589838,
      class: _0x25078d === f ? "on" : "",
      "aria-selected": String(_0x25078d === f),
      onclick: () => {
        f = _0x25078d;
        for (let _0x198f3b of _0x2ffc38.children) {
          _0x198f3b.classList.toggle("on", _0x198f3b.dataset.t === _0x25078d);
          _0x198f3b.setAttribute("aria-selected", String(_0x198f3b.dataset.t === _0x25078d));
        }
        _0x400467(true);
      }
    }));
  }
  let _0x55df1f;
  let _0x51f48a = () => {};
  if (h) {
    let _0xc2ff1e = t("textarea", {
      class: "m-text",
      rows: "3",
      maxlength: "200",
      placeholder: "比如：想要一个坐着的姿势",
      "aria-label": "写下你的愿望"
    });
    let _0x38ac1c = t("span", {
      class: "m-count",
      text: "0/200"
    });
    let _0x3e64d5 = t("span", {
      class: "m-left"
    });
    let _0x5dc1a1 = t("div", {
      class: "m-error",
      role: "alert"
    });
    let _0x37fda6 = t("button", {
      type: "submit",
      class: "m-btn primary small",
      text: "许愿"
    });
    _0x51f48a = _0x257839 => {
      _0x3e64d5.textContent = _0x257839 > 0 ? "今天还能许 " + _0x257839 + " 个" : "今天的 3 个愿望许完了";
      _0x37fda6.disabled = !(_0x257839 > 0);
    };
    _0xc2ff1e.addEventListener("input", () => {
      _0x38ac1c.textContent = [..._0xc2ff1e.value].length + "/200";
      _0x5dc1a1.textContent = "";
    });
    _0x55df1f = t("form", {
      class: "m-compose",
      novalidate: true
    }, [_0xc2ff1e, t("div", {
      class: "m-compose-row"
    }, [_0x3e64d5, _0x38ac1c, _0x37fda6]), _0x5dc1a1]);
    _0x55df1f.addEventListener("submit", async _0x5413f1 => {
      _0x5413f1.preventDefault();
      let _0x3f9fec = _0xc2ff1e.value.trim();
      if ([..._0x3f9fec].length < 2) {
        _0x5dc1a1.textContent = "多写几个字吧";
        return;
      }
      _0x37fda6.disabled = true;
      let _0x4d1b2b = await v("POST", "/api/wishes", {
        text: _0x3f9fec
      });
      _0x37fda6.disabled = false;
      if (_0x4d1b2b.status !== 200) {
        _0x5dc1a1.textContent = _0x4d1b2b.status === 0 ? "连不上服务器，请稍后再试" : _0x4d1b2b.data.msg || "没有成功，请再试一次";
        if (_0x4d1b2b.data.error === "daily") {
          _0x51f48a(0);
        }
        return;
      }
      _0xc2ff1e.value = "";
      _0x38ac1c.textContent = "0/200";
      _0x51f48a(_0x4d1b2b.data.left);
      _0x21dfc5(_0x4d1b2b.data.item.pending ? "收到了，看过以后会放进许愿池" : "许好了，大家点赞多的会优先做");
      let _0x255923 = _0x4d1b2b.data.item.pending ? "mine" : "new";
      _0x2ffc38.querySelector("[data-t=" + _0x255923 + "]").click();
    });
  } else {
    _0x55df1f = t("div", {
      class: "m-compose signed-out"
    }, [t("span", {
      text: "登录后可以许愿和点赞"
    }), L("登录 / 注册", () => H("register", () => j(f)), "m-btn primary small")]);
  }
  T("wishes", "许愿池", [t("h2", {
    class: "m-title",
    text: "许愿池"
  }), t("p", {
    class: "m-lead",
    text: "想要什么款式、姿势或玩法，写在这里。点赞多的优先做。"
  }), _0x55df1f, _0x409b74, _0x2ffc38, _0x164d82, _0x4b7274], {
    wide: true
  });
  _0x400467(true);
}
function J() {
  let _0x1cecd9 = window.visualViewport;
  if (!_0x1cecd9) {
    return;
  }
  let _0x186484 = () => document.documentElement.style.setProperty("--m-kb", Math.max(0, innerHeight - _0x1cecd9.height - _0x1cecd9.offsetTop) + "px");
  _0x1cecd9.addEventListener("resize", _0x186484);
  _0x1cecd9.addEventListener("scroll", _0x186484);
}
function K() {
  document.head.append(t("link", {
    rel: "stylesheet",
    href: "community.css"
  }));
  W();
  document.body.append(t("div", {
    class: "m-bar"
  }, [t("button", {
    id: "wishBtn",
    class: "round",
    type: "button",
    "aria-label": "许愿池",
    html: w.wish,
    onclick: () => I(() => j())
  }), t("button", {
    id: "accountBtn",
    class: "round",
    type: "button",
    "aria-label": "账号",
    html: w.person,
    onclick: () => I(z)
  })]));
  J();
}
export { K as install };