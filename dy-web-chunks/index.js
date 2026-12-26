(function (tt, dy) {
if (!dy) throw new Error('[dy] 请通过互动内容入口加载此模块');
return function () {
var __douyinInteractBridgeEnv = require("../dy-web-env.js").env;
(function (__douyinInteractBridgeWin, __douyinInteractBridgeLoadDetail) {
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// stdin.js
var import_chunk_TVZRCTI2 = require("./chunk-TVZRCTI2.js");
function createCloudProgress(snapshot2, restore) {
  const interval = 3e3;
  let loaded2 = false;
  let loading = false;
  let saving = false;
  let dirty = false;
  let nextRead = 0;
  let nextWrite = 0;
  let timer = null;
  let retryDelay = interval;
  let savedText = null;
  function schedule() {
    if (!loaded2 || !dirty || saving || timer !== null) return;
    timer = (0, __douyinInteractBridgeWin.setTimeout)(save, Math.max(0, nextWrite - __douyinInteractBridgeWin.performance.now()));
  }
  async function save() {
    timer = null;
    saving = true;
    try {
      const text = JSON.stringify(snapshot2());
      if (text !== savedText) {
        const result = await __douyinInteractBridgeWin.dy.saveArchive(text);
        if (!result.ok) throw new Error(result.message);
        savedText = text;
        nextWrite = __douyinInteractBridgeWin.performance.now() + interval;
      }
      dirty = JSON.stringify(snapshot2()) !== savedText;
      retryDelay = interval;
    } catch (error) {
      __douyinInteractBridgeWin.console.warn("[\u4E91\u5B58\u6863] \u4FDD\u5B58\u5931\u8D25\uFF0C\u5C06\u91CD\u8BD5", error);
      nextWrite = __douyinInteractBridgeWin.performance.now() + retryDelay;
      retryDelay = Math.min(6e4, retryDelay * 2);
    } finally {
      saving = false;
      schedule();
    }
  }
  async function start() {
    if (loaded2 || loading || __douyinInteractBridgeWin.performance.now() < nextRead) return;
    loading = true;
    try {
      const result = await __douyinInteractBridgeWin.dy.loadArchive();
      if (!result.ok) throw new Error(result.message);
      if (result.exist) {
        restore(JSON.parse(result.archive));
        savedText = result.archive;
      }
      loaded2 = true;
      schedule();
    } catch (error) {
      __douyinInteractBridgeWin.console.warn("[\u4E91\u5B58\u6863] \u6682\u65F6\u65E0\u6CD5\u6062\u590D\u8FDB\u5EA6", error);
    } finally {
      nextRead = __douyinInteractBridgeWin.performance.now() + interval;
      loading = false;
    }
  }
  function changed() {
    dirty = true;
    if (loaded2) schedule();
    else void start();
  }
  return { start, changed, get pending() {
    return !loaded2 && loading;
  } };
}
var fresh = () => JSON.parse(JSON.stringify(import_chunk_TVZRCTI2.DEFAULT_STATE));
function createStation(invalidate2) {
  const S = fresh(), art = {}, sounds = {};
  let silentTimer, brush = false;
  const s = {
    S,
    art,
    UI: import_chunk_TVZRCTI2.UI,
    painted: false,
    page: "home",
    face: 10,
    current: null,
    offset: 0,
    result: null,
    draw: null,
    balls: { reds: [], blue: null },
    revision: 0,
    get pending() {
      return cloud.pending;
    },
    start: () => cloud.start(),
    save: () => cloud.changed(),
    stop,
    loadArt,
    load,
    sound,
    hush,
    reset() {
      stop();
      Object.assign(S, fresh());
      s.page = "home";
      s.face = 10;
      s.current = null;
      s.result = null;
      s.offset = 0;
      s.balls = { reds: [], blue: null };
      s.draw = null;
      s.save();
    }
  };
  // 云存档有 500KB 上限：未刮完票的轨迹按整数坐标压缩、抽稀并设总点预算，防止玩久了存档越滚越大
  function compactStrokes(strokes, limit) {
    const out = [];
    let lx = null, ly = null, n = 0;
    for (let i = 0; i + 2 < strokes.length && n < limit; i += 3) {
      const link = strokes[i + 2] ? 1 : 0, x = Math.round(strokes[i]), y = Math.round(strokes[i + 1]);
      if (!link) lx = null;
      if (lx !== null && (x - lx) * (x - lx) + (y - ly) * (y - ly) < 9) continue;
      out.push(x, y, link);
      lx = x;
      ly = y;
      n++;
    }
    return out;
  }
  function compactSnapshot() {
    let max = 900, snap;
    for (let round = 0; round < 6; round++) {
      const open = {};
      for (const k of Object.keys(S.open || {})) {
        const q = S.open[k];
        if (!q || !Array.isArray(q.strokes)) continue;
        const cp = { ...q };
        cp.strokes = compactStrokes(q.strokes, max);
        open[k] = cp;
      }
      snap = Object.assign({}, S, { open });
      if (JSON.stringify(snap).length <= 460000 || max <= 120) break;
      max = Math.max(120, Math.floor(max * 0.55));
    }
    return snap;
  }
  const cloud = createCloudProgress(compactSnapshot, (rec) => {
    var _a;
    if (!rec || !Number.isSafeInteger(rec.coins) || rec.coins < 0 || !Array.isArray(rec.history) || !rec.open || !rec.seen) throw new Error("\u5B58\u6863\u683C\u5F0F\u4E0D\u5B8C\u6574");
    if (!Object.entries(rec.open).every(([id, q]) => import_chunk_TVZRCTI2.TICKETS.some((t) => t.id === id) && Array.isArray(q.strokes) && q.strokes.length % 3 === 0)) throw new Error("\u7968\u636E\u7B14\u753B\u635F\u574F");
    Object.assign(S, rec);
    s.face = ((_a = import_chunk_TVZRCTI2.TICKETS.find((t) => t.id === S.pack)) == null ? void 0 : _a.price) || 10;
    invalidate2();
  });
  function load(k) {
    if (art[k]) return art[k].image;
    const q = art[k] = { image: null }, im = new __douyinInteractBridgeWin.Image();
    im.onload = () => {
      im.onload = null;
      im.onerror = null;
      q.image = im;
      s.revision++;
      invalidate2();
    };
    im.onerror = (e) => {
      __douyinInteractBridgeWin.console.warn("\u539F\u7248\u8D44\u6E90\u52A0\u8F7D\u5931\u8D25", k, e);
      q.error = true;
      invalidate2();
    };
    im.src = k.startsWith("@") ? "assets/" + k.slice(1) : "assets/ui/" + k + (/-\d+$/.test(k) && !k.startsWith("result-ssq") ? ".jpg" : ".png");
    return null;
  }
  function loadArt() {
    for (const tile of import_chunk_TVZRCTI2.UI["home-10"].tiles) load(tile.key);
    load("nav-home");
    load("nav-collection");
    load("nav-mine");
    load("sound-home-on");
    load("sound-home-off");
    load("sound-play-on");
    load("sound-play-off");
    load("@fu-coin.png");
    load("@atlas4.png");
    load("button-gold");
    load("button-ghost");
  }
  function hush() {
    (0, __douyinInteractBridgeWin.clearTimeout)(silentTimer);
    if (brush) sounds.scratch_loop.stop();
    brush = false;
  }
  function stop() {
    hush();
    for (const a of Object.values(sounds)) if (!a.paused) a.stop();
  }
  function sound(name, strength = 1) {
    if (!S.sound || !S.volume || !__douyinInteractBridgeWin.dy.createInnerAudioContext) return;
    const loop = name === "scratch_loop";
    if (loop) {
      (0, __douyinInteractBridgeWin.clearTimeout)(silentTimer);
      silentTimer = (0, __douyinInteractBridgeWin.setTimeout)(hush, 110);
      if (brush) {
        sounds[name].volume = S.volume / 100 * Math.min(1, strength);
        return;
      }
    }
    if (!sounds[name]) {
      const a2 = __douyinInteractBridgeWin.dy.createInnerAudioContext();
      a2.onError((e) => __douyinInteractBridgeWin.console.warn("\u539F\u7248\u97F3\u6548\u64AD\u653E\u5931\u8D25", name, e));
      a2.loop = loop;
      a2.src = "assets/sfx/" + name + ".mp3";
      sounds[name] = a2;
    }
    const a = sounds[name];
    if (a.currentTime > 0) a.seek(0);
    a.volume = S.volume / 100 * Math.min(1, strength);
    a.play();
    if (loop) brush = true;
  }
  return s;
}
function createLayerCache() {
  const canvas2 = __douyinInteractBridgeWin.document.createElement("canvas");
  const ctx2 = canvas2.getContext("2d");
  let logicalW = 1;
  let logicalH = 1;
  let scaleX = 1;
  let scaleY = 1;
  let dirty = true;
  function resize2(nextW, nextH, dpr) {
    const w = Math.max(1, +nextW || 1);
    const h = Math.max(1, +nextH || 1);
    const ratio = Math.min(3, Math.max(1, +dpr || 1));
    const pxW = Math.max(1, Math.round(w * ratio));
    const pxH = Math.max(1, Math.round(h * ratio));
    if (w === logicalW && h === logicalH && canvas2.width === pxW && canvas2.height === pxH) return false;
    logicalW = w;
    logicalH = h;
    if (canvas2.width !== pxW) canvas2.width = pxW;
    if (canvas2.height !== pxH) canvas2.height = pxH;
    scaleX = pxW / w;
    scaleY = pxH / h;
    dirty = true;
    return true;
  }
  function invalidate2() {
    dirty = true;
  }
  function restore(screenCtx, bounds) {
    if (!screenCtx || canvas2.width <= 0 || canvas2.height <= 0) return;
    const left = bounds ? Math.max(0, Math.floor(bounds.left * scaleX)) : 0;
    const top = bounds ? Math.max(0, Math.floor(bounds.top * scaleY)) : 0;
    const right = bounds ? Math.min(canvas2.width, Math.ceil(bounds.right * scaleX)) : canvas2.width;
    const bottom = bounds ? Math.min(canvas2.height, Math.ceil(bounds.bottom * scaleY)) : canvas2.height;
    if (right <= left || bottom <= top) return;
    screenCtx.setTransform(1, 0, 0, 1, 0, 0);
    screenCtx.drawImage(canvas2, left, top, right - left, bottom - top, left, top, right - left, bottom - top);
  }
  function render2(screenCtx, drawBackground, drawDynamic, dirtyBounds) {
    if (!screenCtx || !ctx2) return;
    if (dirty) {
      ctx2.setTransform(scaleX, 0, 0, scaleY, 0, 0);
      if (typeof drawBackground === "function") drawBackground(ctx2, logicalW, logicalH);
      dirty = false;
      restore(screenCtx, null);
    } else if (dirtyBounds) {
      restore(screenCtx, dirtyBounds);
    } else {
      return;
    }
    if (typeof drawDynamic === "function") {
      screenCtx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
      drawDynamic(screenCtx, logicalW, logicalH);
    }
  }
  function dispose() {
    dirty = true;
    canvas2.width = 0;
    canvas2.height = 0;
  }
  return {
    canvas: canvas2,
    ctx: ctx2,
    get dirty() {
      return dirty;
    },
    get width() {
      return logicalW;
    },
    get height() {
      return logicalH;
    },
    get scaleX() {
      return scaleX;
    },
    get scaleY() {
      return scaleY;
    },
    resize: resize2,
    invalidate: invalidate2,
    restore,
    render: render2,
    dispose
  };
}
function pointerToCanvasUV(event, canvas2) {
  const rect = canvas2.getBoundingClientRect();
  if (rect.width > 0 && rect.height > 0 && Number.isFinite(event.clientX) && Number.isFinite(event.clientY)) {
    return { x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height };
  }
  return null;
}
function createScene() {
  let app2, s, v, press, film, print, time = 99, page = "home";
  function open(t) {
    if (!s.S.open[t.id] && s.S.coins < t.price) return;
    s.current = (0, import_chunk_TVZRCTI2.openTicket)(s.S, t);
    const a = import_chunk_TVZRCTI2.UI["play-" + t.id].extra.find((x) => x.id === "gameArea");
    s.current.w = Math.round(a.w);
    s.current.h = Math.round(a.h);
    film = (0, import_chunk_TVZRCTI2.foil)(s.current, app2.dpr);
    s.page = page = "play";
    time = 99;
    s.face = t.price;
    s.offset = 0;
    s.save();
  }
  return {
    mount(a) {
      app2 = a;
      s = a.store;
      v = (0, import_chunk_TVZRCTI2.createView)(a);
      page = s.page === "play" ? "play" : "home";
      if (s.current && page === "play") film = (0, import_chunk_TVZRCTI2.foil)(s.current, app2.dpr);
    },
    unmount() {
      press = null;
      s.stop();
    },
    cancelPress() {
      press = null;
    },
    onLayout() {
      press = null;
    },
    update(dt) {
      if (time < 1) {
        time += dt;
        return true;
      }
      return false;
    },
    render(c) {
      if (!v.begin(c, 0)) return;
      if (page === "play" && film) {
        print = v.play(s.current, film, time);
        if (!s.current.settled) v.text("\u70B9\u4E00\u4E0B\u522E\u5956\u533A\uFF0C\u63ED\u5F00\u4E00\u683C", 195, 722, 13, "#806f62");
      } else v.home(true);
    },
    onPointer(type, p) {
      const q = v.point(p);
      if (type === "pointerdown") press = q;
      if (type !== "pointerup" || !press) return;
      const a = press;
      press = null;
      if (Math.hypot(q.x - a.x, q.y - a.y) > 10) return;
      if (s.pending) return;
      const hit = v.hit(q);
      s.sound("click");
      if (page === "play" && !s.current.settled && print) {
        const r = print.area;
        if (q.x >= r.x && q.x <= r.x + r.w && q.y >= r.y && q.y <= r.y + r.h) {
          const target = (print.marks || []).find((z) => q.x >= z.x && q.x <= z.x + z.w && q.y >= z.y && q.y <= z.y + z.h) || { x: q.x - 16, y: q.y - 16, w: 32, h: 32 };
          for (let y = target.y + 5; y < target.y + target.h; y += 12) {
            film.reset();
            film.scratchAt(Math.max(0, target.x - r.x), y - r.y);
            film.scratchAt(Math.min(r.w - 1, target.x + target.w - r.x), y - r.y);
          }
          film.reset();
          if (film.pct >= 90) {
            // 进度达到 90% 自动全部刮开（与完整场景一致的规则）
            (0, import_chunk_TVZRCTI2.settle)(s.S, s.current);
            s.save();
            time = 0;
            s.sound(s.current.prize ? "coin" : "lose");
            app2.invalidate();
          } else {
            s.save();
            s.sound("swish_open");
            app2.invalidate();
          }
          return;
        }
      }
      const id = (hit == null ? void 0 : hit.action) || "";
      if (id.startsWith("ticket:")) open(import_chunk_TVZRCTI2.TICKETS.find((t) => t.id === id.slice(7)));
      else if (id.startsWith("face:")) s.face = +id.slice(5);
      else if (id === "reveal" && !s.current.settled) {
        (0, import_chunk_TVZRCTI2.settle)(s.S, s.current);
        s.save();
        time = 0;
        s.sound(s.current.prize ? "coin" : "lose");
      } else if (id === "again") open(s.current.t);
      else if (id === "switch") open((0, import_chunk_TVZRCTI2.nextTicket)(s.current.t));
      else if (id === "home") {
        s.page = page = "home";
        s.offset = 0;
      } else if (id === "daily" && s.S.lastDaily !== (0, import_chunk_TVZRCTI2.todayKey)()) {
        s.S.lastDaily = (0, import_chunk_TVZRCTI2.todayKey)();
        s.S.coins += 2e3;
        s.sound("coin");
        s.save();
      } else if (id === "relief" && s.S.coins < 2) {
        s.S.coins += 200;
        s.sound("coin");
        s.save();
      } else if (id === "sound") {
        s.S.sound = !s.S.sound;
        s.save();
        if (!s.S.sound) s.stop();
      }
      app2.invalidate();
    }
  };
}
var ready = __douyinInteractBridgeWin.dy.deferFeedReady();
var TITLE = "\u89E3\u538B\u5F69\u7968\u7AD9";
var W = 720;
var H = 1560;
var MIN_HIT = 88;
var FALLBACK = { left: 56, top: 196, right: W * 0.8, bottom: H * 0.75 };
var canvas = __douyinInteractBridgeWin.document.createElement("canvas");
__douyinInteractBridgeWin.document.body.appendChild(canvas);
var view = { dpr: 0, scale: 1, ox: 0, oy: 0 };
function pickDpr() {
  // 高分屏按真实设备像素比渲染（上限 3x），再按总像素预算兜底，避免 3x 屏只按 2x 绘制再被放大发糊
  const win = __douyinInteractBridgeWin.window;
  const raw = Math.max(1, Math.min(win.devicePixelRatio || 1, 3));
  const w = Math.max(1, win.innerWidth || 1), h = Math.max(1, win.innerHeight || 1);
  const budget = 4800000;
  return Math.max(1, Math.min(raw, Math.sqrt(budget / (w * h))));
}
function applyCanvasSize() {
  const nextDpr = pickDpr();
  const nextW = Math.max(1, Math.round(__douyinInteractBridgeWin.window.innerWidth * nextDpr));
  const nextH = Math.max(1, Math.round(__douyinInteractBridgeWin.window.innerHeight * nextDpr));
  if (view.dpr === nextDpr && canvas.width === nextW && canvas.height === nextH) return false;
  view.dpr = nextDpr;
  if (canvas.width !== nextW) canvas.width = nextW;
  if (canvas.height !== nextH) canvas.height = nextH;
  view.scale = Math.min(canvas.width / W, canvas.height / H);
  view.ox = (canvas.width - W * view.scale) / 2;
  view.oy = (canvas.height - H * view.scale) / 2;
  return true;
}
applyCanvasSize();
var ctx = canvas.getContext("2d");
var snapshot = __douyinInteractBridgeWin.dy.getSafeArea();
var box = layoutBox();
var font = "sans-serif";
function toDesign(x, y) {
  return { x: (x * view.dpr - view.ox) / view.scale, y: (y * view.dpr - view.oy) / view.scale };
}
function pointerToDesign(e) {
  const point = pointerToCanvasUV(e, canvas);
  if (!point) return null;
  return { x: (point.x * canvas.width - view.ox) / view.scale, y: (point.y * canvas.height - view.oy) / view.scale };
}
function designRect(rect) {
  const a = toDesign(rect.left, rect.top);
  const b = toDesign(rect.right, rect.bottom);
  return { left: a.x, top: a.y, right: b.x, bottom: b.y };
}
function usable(rect) {
  return rect.right - rect.left >= MIN_HIT * 2 && rect.bottom - rect.top >= MIN_HIT * 3;
}
function layoutBox() {
  if (!snapshot) return FALLBACK;
  const safe = designRect(snapshot.safeArea);
  let candidates = [{ left: Math.max(0, safe.left), top: Math.max(0, safe.top), right: Math.min(W, safe.right), bottom: Math.min(H, safe.bottom) }];
  snapshot.avoidAreas.forEach(function(raw) {
    const avoid = designRect(raw);
    candidates = candidates.flatMap(function(r) {
      const left = Math.max(r.left, avoid.left);
      const top = Math.max(r.top, avoid.top);
      const right = Math.min(r.right, avoid.right);
      const bottom = Math.min(r.bottom, avoid.bottom);
      if (left >= right || top >= bottom) return [r];
      return [
        { left: r.left, top: r.top, right: left, bottom: r.bottom },
        { left: right, top: r.top, right: r.right, bottom: r.bottom },
        { left: r.left, top: r.top, right: r.right, bottom: top },
        { left: r.left, top: bottom, right: r.right, bottom: r.bottom }
      ];
    }).filter(usable);
  });
  return candidates.reduce(function(best, r) {
    return !best || (r.right - r.left) * (r.bottom - r.top) > (best.right - best.left) * (best.bottom - best.top) ? r : best;
  }, null);
}
var store = createStation(invalidate);
var lastVibrateAt = 0;
var app = {
  title: TITLE,
  W,
  H,
  canvas,
  store,
  createLayerCache,
  get dpr() {
    return view.dpr || 1;
  },
  get font() {
    return font;
  },
  // box 是当前能放按钮和文字的矩形（设计坐标），放不下时为 null
  get box() {
    return box;
  },
  invalidate,
  applyDesignTransform(target) {
    target.setTransform(view.scale, 0, 0, view.scale, view.ox, view.oy);
  },
  vibrate() {
    if (typeof __douyinInteractBridgeWin.dy.vibrateShort !== "function") return;
    const now = __douyinInteractBridgeWin.performance.now();
    if (now - lastVibrateAt < 70) return;
    lastVibrateAt = now;
    __douyinInteractBridgeWin.dy.vibrateShort({});
  }
};
function loadDetailModule() {
  return __douyinInteractBridgeLoadDetail(function() {
    return Promise.resolve().then(() => __toESM(require("../detail/dy-web-chunks/detail-LYNJQPY6.js")));
  });
}
var loaded = { feed: createScene };
var active = null;
var activeName = "";
var wanted = "";
var switching = null;
var loadFailed = false;
var readyCalled = false;
var detailPreloaded = false;
var paused = true;
var last = 0;
var frameId = null;
function prefetchDetailIfFeed() {
  if (detailPreloaded || paused || activeName !== "feed" || wanted !== "feed") return;
  detailPreloaded = true;
  loadDetailModule().catch(function(err) {
    detailPreloaded = false;
    __douyinInteractBridgeWin.console.warn("[scene] \u8BE6\u60C5\u5206\u5305\u9884\u52A0\u8F7D\u5931\u8D25", err);
  });
}
function render() {
  if (paused) return;
  if (active) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    active.render(ctx);
  } else {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "#101218";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  if (wanted !== "detail" || activeName === wanted || !box) return;
  app.applyDesignTransform(ctx);
  ctx.fillStyle = "#101218";
  ctx.fillRect(box.left, box.bottom - MIN_HIT, box.right - box.left, MIN_HIT);
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "28px " + font;
  ctx.fillText(loadFailed ? "\u8BE6\u60C5\u52A0\u8F7D\u5931\u8D25\uFF0C\u70B9\u6B64\u91CD\u8BD5" : "\u6B63\u5728\u52A0\u8F7D\u8BE6\u60C5\u2026", (box.left + box.right) / 2, box.bottom - MIN_HIT / 2);
}
function markReady() {
  if (!store.painted || readyCalled || paused || !active || activeName !== wanted || !box) return;
  readyCalled = true;
  ready();
  (0, __douyinInteractBridgeWin.setTimeout)(function() {
    void store.start();
    prefetchDetailIfFeed();
    loadFont().catch(function(err) {
      __douyinInteractBridgeWin.console.warn("[font] \u4E2D\u6587\u5B57\u4F53\u52A0\u8F7D\u5931\u8D25", err);
    });
  }, 0);
}
function switchScene(name) {
  var _a;
  if (name !== wanted) {
    (_a = active == null ? void 0 : active.cancelPress) == null ? void 0 : _a.call(active);
    loadFailed = false;
    invalidate();
  }
  wanted = name;
  if (switching || name === activeName || loadFailed) return;
  if (loaded[name]) {
    if (active) active.unmount();
    active = loaded[name]();
    activeName = name;
    active.mount(app);
    render();
    markReady();
    invalidate();
    return;
  }
  switching = loadDetailModule().then(async function(mod) {
    if (mod.prepareScene) await mod.prepareScene();
    return mod.createScene;
  }).then(function(createScene2) {
    loaded[name] = createScene2;
  }).catch(function(err) {
    __douyinInteractBridgeWin.console.warn("[scene] \u52A0\u8F7D\u5931\u8D25", name, err);
    if (wanted === name) {
      loadFailed = true;
      invalidate();
    }
  }).then(function() {
    switching = null;
    switchScene(wanted);
  });
}
function relayout(sizeChanged) {
  const nextBox = layoutBox();
  const sameBox = nextBox === box || nextBox && box && nextBox.left === box.left && nextBox.top === box.top && nextBox.right === box.right && nextBox.bottom === box.bottom;
  if (!sizeChanged && sameBox) return;
  box = nextBox;
  if (active && typeof active.onLayout === "function") active.onLayout(sizeChanged);
  render();
  markReady();
}
function resize() {
  const sizeChanged = applyCanvasSize();
  snapshot = __douyinInteractBridgeWin.dy.getSafeArea();
  relayout(sizeChanged);
}
["pointerdown", "pointermove", "pointerup", "pointercancel"].forEach(function(type) {
  canvas.addEventListener(type, function(e) {
    const point = pointerToDesign(e);
    if (paused || !point) return;
    if (loadFailed && wanted === "detail" && box && type === "pointerup" && point.x >= box.left && point.x <= box.right && point.y >= box.bottom - MIN_HIT && point.y <= box.bottom) {
      loadFailed = false;
      switchScene(wanted);
      invalidate();
    } else if (active && activeName === wanted) {
      active.onPointer(type, point, e);
      if (type !== "pointermove") invalidate();
    }
  });
});
__douyinInteractBridgeWin.window.addEventListener("resize", resize);
__douyinInteractBridgeWin.dy.onSafeAreaChange(function(next) {
  snapshot = next;
  relayout(applyCanvasSize());
});
function invalidate() {
  scheduleFrame();
}
function scheduleFrame() {
  if (paused || frameId !== null) return;
  last = __douyinInteractBridgeWin.performance.now();
  frameId = (0, __douyinInteractBridgeWin.requestAnimationFrame)(frame);
}
function frame(now) {
  frameId = null;
  if (paused) return;
  const dt = Math.min(0.05, Math.max(0, (now - last) / 1e3));
  last = now;
  const animating = (active == null ? void 0 : active.update) && active.update(dt) !== false;
  render();
  markReady();
  if (animating && frameId === null) frameId = (0, __douyinInteractBridgeWin.requestAnimationFrame)(frame);
}
async function loadFont() {
  var _a, _b;
  const path = "fonts/NotoSansSC-Subset.ttf";
  let family = (_a = __douyinInteractBridgeWin.dy.loadFont) == null ? void 0 : _a.call(__douyinInteractBridgeWin.dy, path);
  if (!family && typeof __douyinInteractBridgeWin.FontFace === "function" && __douyinInteractBridgeWin.document.fonts) {
    const face = await new __douyinInteractBridgeWin.FontFace("GameFont", "url(" + path + ")").load();
    __douyinInteractBridgeWin.document.fonts.add(face);
    family = face.family;
  }
  store.fonts = {};
  for (const name of ["regular", "bold", "heavy", "mono"]) {
    const f = (_b = __douyinInteractBridgeWin.dy.loadFont) == null ? void 0 : _b.call(__douyinInteractBridgeWin.dy, "fonts/" + name + ".ttf");
    if (f) store.fonts[name] = JSON.stringify(f) + ",sans-serif";
  }
  if (family) {
    font = JSON.stringify(family) + ", sans-serif";
    invalidate();
  }
}
store.loadArt();
if (typeof __douyinInteractBridgeWin.dy.setPreferredFramesPerSecond === "function") __douyinInteractBridgeWin.dy.setPreferredFramesPerSecond(60);
__douyinInteractBridgeWin.dy.onLifecycleChange(function(state) {
  var _a, _b;
  paused = !state.visible;
  if (paused) {
    store.stop();
    (_a = active == null ? void 0 : active.cancelPress) == null ? void 0 : _a.call(active);
    if (frameId !== null) (0, __douyinInteractBridgeWin.cancelAnimationFrame)(frameId);
    frameId = null;
    return;
  }
  if (state.type === "show") void store.start();
  switchScene((_b = state.scene) != null ? _b : "feed");
  if (readyCalled && state.type === "show") (0, __douyinInteractBridgeWin.setTimeout)(prefetchDetailIfFeed, 0);
  scheduleFrame();
});

}).call(this, __douyinInteractBridgeEnv.win, __douyinInteractBridgeEnv.loadDetail);

};
})(void 0, (typeof GameGlobal !== 'undefined' && GameGlobal || globalThis).dy).call(this);
