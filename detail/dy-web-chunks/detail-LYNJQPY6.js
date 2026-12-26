(function (tt, dy) {
if (!dy) throw new Error('[dy] 请通过互动内容入口加载此模块');
return function () {
var __douyinInteractBridgeEnv = require("../../dy-web-env.js").env;
(function (__douyinInteractBridgeWin, __douyinInteractBridgeLoadDetail) {
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// detail-LYNJQPY6.js
var detail_LYNJQPY6_exports = {};
__export(detail_LYNJQPY6_exports, {
  createScene: () => createScene
});
module.exports = __toCommonJS(detail_LYNJQPY6_exports);
var import_chunk_TVZRCTI2 = require("../../dy-web-chunks/chunk-TVZRCTI2.js");
function createScene() {
  let app, s, S, v, film, print, drag = null, press = null, slider = false, lastPoint = null, lastBuzz = 0, clock = 0, resultTime = 0, revealTime = 99, ticks = 0, notice = "", noticeTime = 0, particles = [], coins = [], dust = [], confirmReset = false, oldPage = "", ssqHit = 0, ssqDone = false, wheelOff = null;
  function say(msg) {
    notice = msg;
    noticeTime = 2.5;
    app.invalidate();
  }
  function cancel() {
    if (drag !== null) {
      film == null ? void 0 : film.reset();
      s == null ? void 0 : s.hush();
      s == null ? void 0 : s.save();
    }
    drag = null;
    press = null;
    slider = false;
    lastPoint = null;
  }
  function go(name) {
    cancel();
    s.page = name;
    s.offset = 0;
    s.result = null;
    notice = "";
    confirmReset = false;
    oldPage = "";
    app.invalidate();
  }
  function start(t) {
    if (!S.open[t.id] && S.coins < t.price) {
      say("\u8FD9\u5F20\u9700\u8981 " + t.price + " \u91D1\u5E01\uFF0C\u53EF\u6362\u9762\u503C\u6216\u9886\u53D6\u6BCF\u65E5\u7EA2\u5305");
      return;
    }
    cancel();
    s.sound("swish_close");
    s.current = (0, import_chunk_TVZRCTI2.openTicket)(S, t);
    s.face = t.price;
    const a = import_chunk_TVZRCTI2.UI["play-" + t.id].extra.find((z) => z.id === "gameArea");
    s.current.w = Math.round(a.w);
    s.current.h = Math.round(a.h);
    film = (0, import_chunk_TVZRCTI2.foil)(s.current, Math.min(3, app.dpr));
    go("play");
    revealTime = 99;
    resultTime = 0;
    print = null;
    ticks = 0;
    s.save();
  }
  function confetti(n, x = 195, y = 337.6) {
    for (let i = 0; i < n; i++) particles.push({ x, y, dx: (Math.random() - 0.5) * 327.6, dy: -371.36 + Math.random() * 489.52, w: 5 + Math.random() * 4, h: 8 + Math.random() * 7, age: 0, duration: 0.9 + Math.random() * 0.6, turn: (Math.random() - 0.5) * Math.PI * 8, color: ["#f3c860", "#ffd257", "#ff5a3c", "#e0213d", "#fff1c4", "#8fd0ff"][i % 6] });
  }
  function flights(n, daily = false) {
    for (let i = 0; i < n; i++) {
      const x = daily ? 283 : 195, y = daily ? 33 : 585, tx = s.page === "home" ? 31 : 253, ty = 31, duration = 0.555 + Math.random() * 0.15;
      const dx = daily ? Math.random() * 80 - 40 : Math.random() * 413.4 - 273;
      coins.push({ k: -((daily ? 0 : 0.125) + i * 0.034) / duration, duration, x, y, tx, ty, cx: Math.min(370, Math.max(20, (x + tx) * 0.5 + dx)), cy: daily ? y + 62 + Math.random() * 96 : y - (y - ty) * (0.45 + Math.random() * 0.43), turn: (Math.random() - 0.5) * 84 * Math.PI / 180 });
    }
  }
  function showResult() {
    const tk = s.current, tier = (0, import_chunk_TVZRCTI2.prizeTier)(tk.t, tk.prize);
    s.result = { ticket: tk };
    s.page = "result";
    s.offset = 0;
    resultTime = 0;
    s.load("result-" + tier);
    if (tk.prize) {
      s.sound(tier === "jack" || tier === "big" ? "bigwin" : tier === "small" ? "coin" : "win");
      const counts = { small: [8, 4], mid: [20, 8], big: [64, 16], jack: [84, 20] }[tier];
      confetti(counts[0]);
      flights(counts[1]);
      buzz();
    } else {
      s.sound("lose");
      buzz();
    }
  }
  function buzz() {
    if (S.vibe) app.vibrate();
  }
  function reveal() {
    if (!s.current || s.current.settled) return;
    cancel();
    (0, import_chunk_TVZRCTI2.settle)(S, s.current);
    s.save();
    revealTime = 0;
    ticks = 0;
    s.sound("swish_open");
    buzz();
    app.invalidate();
  }
  function action(id, x) {
    var _a, _b;
    if (s.pending) return say("\u6B63\u5728\u8BFB\u53D6\u4F60\u7684\u8FDB\u5EA6\uFF0C\u8BF7\u7A0D\u540E");
    if (s.page === "play" && ((_a = s.current) == null ? void 0 : _a.settled) && revealTime < finishAt()) return;
    if (s.page === "ssq" && s.draw && s.draw.shown < 7) return;
    s.sound("click");
    const [name, value] = id.split(":");
    if (name === "nav") {
      go(value);
      return;
    }
    if (name === "home") {
      go("home");
      return;
    }
    if (name === "face") {
      s.face = +value;
      app.invalidate();
      return;
    }
    if (name === "ticket") {
      start(import_chunk_TVZRCTI2.TICKETS.find((t) => t.id === value));
      return;
    }
    if (name === "collection") {
      const t = import_chunk_TVZRCTI2.TICKETS.find((t2) => t2.id === value);
      if ((_b = S.seen[t.id]) == null ? void 0 : _b.n) start(t);
      else {
        go("home");
        s.face = t.price;
        s.offset = 215;
        say("\u5DF2\u4E3A\u4F60\u9009\u4E2D " + t.price + " \u91D1\u5E01\u7968");
      }
      ;
      return;
    }
    if (name === "switch") {
      const before = s.current;
      start((0, import_chunk_TVZRCTI2.nextTicket)(before.t));
      if (s.current !== before && !before.settled) say("\u5DF2\u4FDD\u7559\u300C" + before.t.name + "\u300D\u7684\u522E\u5956\u8FDB\u5EA6");
      return;
    }
    if (name === "again") {
      start(s.current.t);
      return;
    }
    if (name === "reveal") {
      reveal();
      return;
    }
    if (name === "daily") {
      if (S.lastDaily === (0, import_chunk_TVZRCTI2.todayKey)()) return say("\u4ECA\u5929\u5DF2\u9886\u53D6\uFF0C\u660E\u5929\u518D\u6765");
      S.lastDaily = (0, import_chunk_TVZRCTI2.todayKey)();
      S.coins += 2e3;
      s.save();
      s.sound("coin");
      confetti(12, 280, 24);
      flights(9, true);
      say("\u6BCF\u65E5\u7EA2\u5305\u5DF2\u9886\u53D6\uFF0C+2,000 \u91D1\u5E01");
      return;
    }
    if (name === "relief") {
      if (S.coins < 2) {
        S.coins += 200;
        s.save();
        s.sound("coin");
        say("\u5DF2\u8865\u5145 200 \u91D1\u5E01");
      }
      return;
    }
    if (name === "sound") {
      S.sound = !S.sound;
      if (!S.sound) s.stop();
      else {
        if (!S.volume) S.volume = 65;
        s.sound("coin");
      }
      s.save();
      return;
    }
    if (name === "vibe") {
      S.vibe = !S.vibe;
      s.save();
      buzz();
      return;
    }
    if (name === "reset") {
      confirmReset = true;
      return;
    }
    if (name === "cancelReset") {
      confirmReset = false;
      return;
    }
    if (name === "confirmReset") {
      s.reset();
      go("home");
      say("\u5DF2\u6062\u590D\u521D\u59CB\u8FDB\u5EA6");
      return;
    }
    if (name === "ssq") {
      go("ssq");
      return;
    }
    if (s.draw && s.draw.shown < 7) return;
    if (name === "random") {
      s.balls = (0, import_chunk_TVZRCTI2.drawNumbers)();
      s.draw = null;
      return;
    }
    if (name === "ballsAgain") {
      go("ssq");
      s.draw = null;
      action("draw");
      return;
    }
    if (name === "red") {
      s.draw = null;
      const n = +value, b = s.balls;
      if (b.reds.includes(n)) b.reds = b.reds.filter((x2) => x2 !== n);
      else if (b.reds.length < 6) {
        b.reds.push(n);
        b.reds.sort((a, b2) => a - b2);
      } else say("\u6700\u591A\u9009\u62E9 6 \u4E2A\u7EA2\u7403");
      return;
    }
    if (name === "blue") {
      s.draw = null;
      s.balls.blue = s.balls.blue === +value ? null : +value;
      return;
    }
    if (name === "draw") {
      const b = s.balls;
      if (b.reds.length !== 6 || !b.blue) return say("\u8BF7\u9009\u62E9 6 \u4E2A\u7EA2\u7403\u548C 1 \u4E2A\u84DD\u7403");
      if (S.coins < 2) return say("\u91D1\u5E01\u4E0D\u8DB3\uFF0C\u8BF7\u56DE\u9996\u9875\u9886\u53D6\u8865\u7ED9");
      S.coins -= 2;
      const numbers = (0, import_chunk_TVZRCTI2.drawNumbers)(), out = (0, import_chunk_TVZRCTI2.settleBalls)(S, b, numbers);
      s.draw = { numbers, out, shown: 0, time: 0 };
      s.save();
      s.sound("swish_close");
      return;
    }
  }
  function finishAt() {
    var _a, _b;
    if (!((_a = s.current) == null ? void 0 : _a.settled)) return 99;
    const tk = s.current, wins = (tk.cells || tk.groups).filter((c) => c.win).length, wn = ((_b = tk.winNums) == null ? void 0 : _b.length) || 0, tier = (0, import_chunk_TVZRCTI2.prizeTier)(tk.t, tk.prize);
    return 0.32 + wn * 0.07 + 0.065 + wins * 0.115 + 0.06 + (tk.prize ? wins * 0.23 + ({ small: 0.85, mid: 1.15, big: 1.65, jack: 2.08 }[tier] || 1) : 0.31);
  }
  function render(ctx) {
    var _a;
    if (!v.begin(ctx, s.offset)) return;
    const page = s.page;
    if (page === "home") v.home();
    else if (page === "collection") v.collection();
    else if (page === "mine") v.mine();
    else if (page === "ssq") v.balls();
    else if (page === "result") v.result(s.current, resultTime, (_a = s.result) == null ? void 0 : _a.balls);
    else if (page === "play" && film) print = v.play(s.current, film, revealTime, s.current.settled);
    if (confirmReset) {
      v.rect(0, 0, 390, 844, "#fcf8f1");
      v.text("\u6E05\u7A7A\u8FDB\u5EA6\u91CD\u65B0\u5F00\u59CB", 195, 290, 22);
      v.text("\u6218\u7EE9\u3001\u7968\u67DC\u548C\u672A\u522E\u5B8C\u7684\u7968\u5C06\u88AB\u6E05\u7A7A", 195, 341, 14, "#806f62");
      v.text("\u91D1\u5E01\u6062\u590D\u5230 1,000", 195, 375, 16);
      for (const [x, label, id] of [[32, "\u53D6\u6D88", "cancelReset"], [205, "\u786E\u8BA4\u6E05\u7A7A", "confirmReset"]]) {
        v.image("button-gold", x, 435, 153, 50);
        v.text(label, x + 76, 460, 15, "#641c07");
        v.area({ x, y: 435 + s.offset, w: 153, h: 50 }, id);
      }
    }
    v.feedback(noticeTime > 0 ? notice : "");
    v.particles(particles, coins, dust);
  }
  function update(dt) {
    var _a, _b, _c;
    clock += dt;
    noticeTime = Math.max(0, noticeTime - dt);
    resultTime += dt;
    if (s.page === "play" && ((_a = s.current) == null ? void 0 : _a.settled) && revealTime < finishAt()) {
      revealTime += dt;
      const targets = ((_b = s.current.winNums) == null ? void 0 : _b.length) || 0, step = Math.max(0, Math.floor((revealTime - 0.32) / 0.07));
      if (step > ticks && ticks < targets + ((print == null ? void 0 : print.wins.length) || 0)) {
        ticks++;
        s.sound("tick");
      }
      if (revealTime >= finishAt()) showResult();
    }
    if (s.draw && s.draw.shown < 7) {
      const d = s.draw;
      d.time += dt;
      const n = d.shown, hit = n < 6 ? s.balls.reds.includes(d.numbers.reds[n]) : s.balls.blue === d.numbers.blue;
      if (d.time >= (hit ? 0.58 : n < 6 ? 0.23 : 0.42)) {
        d.time = 0;
        d.shown++;
        s.sound("tick");
        if (hit) {
          buzz();
          confetti(4, 195, 620);
        }
      }
      if (d.shown === 7) {
        s.result = { balls: true };
        s.page = "result";
        resultTime = 0;
        ssqHit = 0;
        ssqDone = false;
      }
    }
    if (s.page === "result" && s.result && s.result.balls && s.draw) {
      const tl = import_chunk_TVZRCTI2.ssqReveal(s);
      while (ssqHit < tl.hits.length && resultTime >= tl.t0 + ssqHit * tl.step) {
        ssqHit++;
        s.sound("tick");
        buzz();
      }
      if (!ssqDone && resultTime >= tl.cardAt) {
        ssqDone = true;
        const out = s.draw.out;
        if (out.prize) {
          s.sound(out.level <= 2 ? "bigwin" : "win");
          confetti(out.level <= 2 ? 64 : 16);
          flights(8);
          if (out.level <= 2) buzz();
        } else s.sound("lose");
      }
    }
    for (const p of dust) {
      const n = dt * 60;
      p.x += p.vx * n;
      p.y += p.vy * n;
      p.vy += 0.16 * n;
      p.vx *= Math.pow(0.985, n);
      p.life -= p.decay * n;
    }
    dust = dust.filter((p) => p.life > 0);
    for (const p of particles) p.age += dt;
    particles = particles.filter((p) => p.age < p.duration);
    for (const p of coins) p.k += dt / p.duration;
    coins = coins.filter((p) => p.k < 1);
    return noticeTime > 0 || dust.length > 0 || particles.length > 0 || coins.length > 0 || s.page === "play" && ((_c = s.current) == null ? void 0 : _c.settled) && revealTime < finishAt() || s.page === "result" && resultTime < (s.result && s.result.balls && s.draw ? import_chunk_TVZRCTI2.ssqReveal(s).cardAt + 1.6 : 0.75) || s.draw && s.draw.shown < 7;
  }
  function maxScroll() {
    if (s.page === "home") return import_chunk_TVZRCTI2.UI["home-" + s.face].h - 844;
    if (s.page === "collection") {
      // 底部固定导航高 62，滚到底时最后一行卡片要完整露在导航栏上方
      const cs = import_chunk_TVZRCTI2.UI.collection.controls;
      let bottom = 0;
      for (const z of cs) bottom = Math.max(bottom, z.y + z.h);
      return Math.max(0, bottom + 80 - 844);
    }
    if (s.page === "mine") return import_chunk_TVZRCTI2.UI.mine.h - 844 + Math.max(0, S.history.length * 45 - 58.8) + 62;
    if (s.page === "ssq") return Math.max(0, import_chunk_TVZRCTI2.UI.ssq.h - 844);
    return 0;
  }
  function pointer(type, point, e) {
    var _a, _b, _c, _d;
    if (e.isPrimary === false) return;
    const p = v.point(point);
    if (p.x < 0 || p.x > 390 || p.y < 0 || p.y > 844) {
      if (type === "pointerup" || type === "pointercancel") cancel();
      return;
    }
    if (type === "pointercancel") {
      cancel();
      return;
    }
    if (type === "pointerdown") {
      if (s.pending) {
        say("\u6B63\u5728\u8BFB\u53D6\u4F60\u7684\u8FDB\u5EA6\uFF0C\u8BF7\u7A0D\u540E");
        return;
      }
      press = { ...p, hit: v.hit(p), offset: s.offset, moved: false };
      if (s.page === "play" && !s.current.settled && print) {
        const a = print.area;
        if (p.x >= a.x && p.x <= a.x + a.w && p.y >= a.y && p.y <= a.y + a.h) {
          drag = (_a = e.pointerId) != null ? _a : 1;
          lastPoint = null;
        }
      }
      if (((_b = press.hit) == null ? void 0 : _b.action) === "volume") slider = true;
      (_d = (_c = app.canvas).setPointerCapture) == null ? void 0 : _d.call(_c, e.pointerId);
    }
    if (slider) {
      const z = import_chunk_TVZRCTI2.UI.mine.slots.find((z2) => z2.id === "volume");
      S.volume = Math.min(100, Math.max(0, Math.round(100 * (p.x - z.x) / z.w)));
      S.sound = S.volume > 0;
      if (type === "pointerup") {
        s.save();
        s.sound("coin");
        cancel();
      }
      app.invalidate();
      return;
    }
    if (drag !== null) {
      const a = print.area, x = (p.x - a.x) / a.w * s.current.w, y = (p.y - a.y) / a.h * s.current.h, inside = x >= 0 && y >= 0 && x < s.current.w && y < s.current.h;
      if (inside) {
        const added = film.scratchAt(x, y);
        if (added) {
          const dx = lastPoint ? Math.hypot(x - lastPoint.x, y - lastPoint.y) : 8, strength = Math.min(1, Math.sqrt(dx / 16)) * (0.35 + 0.65 * added);
          s.sound("scratch_loop", strength);
          if (added > 0.05) {
            for (let i = 0; i < Math.ceil(added * Math.min(5, dx * 0.5)); i++) {
              if (dust.length > 170) break;
              const angle = Math.random() * Math.PI * 2, speed = 0.6 + Math.random() * 2.6;
              dust.push({ x: p.x, y: p.y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 1.2, r: 1 + Math.random() * 2, life: 1, decay: 0.018 + Math.random() * 0.022, color: "rgba(206,214,226," });
            }
          }
          if (__douyinInteractBridgeWin.performance.now() - lastBuzz > 165) {
            lastBuzz = __douyinInteractBridgeWin.performance.now();
            buzz();
          }
          app.invalidate();
        }
        lastPoint = { x, y };
        // 刮开进度达到 90% 立即自动全部刮开（不用松手，也不再看单格是否刮净）
        if (film.pct >= 90) {
          reveal();
          return;
        }
      } else {
        film.reset();
        lastPoint = null;
      }
      if (type === "pointerup") {
        cancel();
        if (film.pct >= 90 || !film.left(print.fields)) reveal();
      }
      return;
    }
    if (!press) return;
    if (type === "pointermove" && Math.hypot(p.x - press.x, p.y - press.y) > 7 && maxScroll() > 0) {
      press.moved = true;
      s.offset = Math.max(0, Math.min(maxScroll(), press.offset + press.y - p.y));
      app.invalidate();
    }
    if (type === "pointerup") {
      const old = press, h = v.hit(p);
      press = null;
      if (!old.moved && old.hit && (h == null ? void 0 : h.action) === old.hit.action) {
        action(h.action, p.x);
        app.invalidate();
      }
    }
  }
  return { mount(a) {
    app = a;
    s = a.store;
    S = s.S;
    v = (0, import_chunk_TVZRCTI2.createView)(a);
    if (s.draw && s.draw.shown < 7) s.page = "ssq";
    if (s.page === "play" && s.current) {
      const r = import_chunk_TVZRCTI2.UI["play-" + s.current.t.id].extra.find((z) => z.id === "gameArea");
      s.current.w = Math.round(r.w);
      s.current.h = Math.round(r.h);
      film = (0, import_chunk_TVZRCTI2.foil)(s.current, a.dpr);
      if (s.current.settled) revealTime = 0;
    }
    // 桌面端鼠标滚轮滚动（首页 / 票柜 / 战绩等可滚动页面）
    if (a.canvas && typeof a.canvas.addEventListener === "function") {
      wheelOff = (e) => {
        const ms = maxScroll();
        if (ms <= 0) return;
        e.preventDefault();
        const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * 600 : e.deltaY;
        s.offset = Math.max(0, Math.min(ms, s.offset + dy));
        app.invalidate();
      };
      a.canvas.addEventListener("wheel", wheelOff, { passive: false });
    }
  }, unmount() {
    cancel();
    s.stop();
    if (wheelOff && app && app.canvas && typeof app.canvas.removeEventListener === "function") app.canvas.removeEventListener("wheel", wheelOff);
    wheelOff = null;
  }, cancelPress: cancel, onLayout: cancel, render, update, onPointer: pointer };
}

}).call(this, __douyinInteractBridgeEnv.win, __douyinInteractBridgeEnv.loadDetail);

};
})(void 0, (typeof GameGlobal !== 'undefined' && GameGlobal || globalThis).dy).call(this);
