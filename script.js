(() => {
  "use strict";

  /* =========================================================
     CHAPTER, JOURNEY & MUSIC DATA
     ========================================================= */
  const CHAPTERS = [
    {
      label: "CHƯƠNG I · VẠN CỔ CHÍ TÔN",
      sub: "Chí Tôn Điện — Thiên Tử Tôn Giả Giáng Thế"
    },
    {
      label: "CHƯƠNG II · NGHỊCH THIÊN ĐẠO LỘ",
      sub: "Từ Phàm Thai Tuyệt Linh Đến Đỉnh Phong Thiên Địa"
    },
    {
      label: "CHƯƠNG III · THIÊN ĐỊA BẢNG",
      sub: "An Nam Thiên Quốc — Độc Chiếm Ngôi Vị Số Một"
    },
    {
      label: "CHƯƠNG IV · CHÍ TÔN ĐẠO VẬN",
      sub: "Ấn Ký Bất Diệt Của Đỉnh Cấp Cường Giả"
    }
  ];

  const JOURNEY_STAGES = [
    {
      phase: "Giai Đoạn I · Phàm Thai",
      power: "Linh Khí Môi Trường: 0%",
      title: "Tuyệt Linh Chi Địa — Cậu Bé Không Linh Khí",
      body:
        "Sinh trưởng tại một mảnh đất nhỏ bé bị thiên đạo lãng quên, xung quanh hoàn toàn không có lấy một tia linh khí. Khi thế nhân cho rằng phàm thai nơi tuyệt địa vĩnh viễn không thể bước vào tiên đồ, cậu bé ấy vẫn ngước nhìn tinh không, ấp ủ chí hướng nghịch chuyển càn khôn.",
      quote:
        "“Thiên địa không ban linh khí, ta tự rèn thân làm lò, lấy ý chí làm hỏa, mở ra con đường tu tiên độc nhất vô nhị.”",
      milestone: "Đột phá then chốt: Khai mở Đạo Tâm bất khuất"
    },
    {
      phase: "Giai Đoạn II · Luyện Thể & Trúc Cơ",
      power: "Ý Chí: Phá Xiềng Xích",
      title: "Nghịch Thiên Cải Mệnh — Tự Khai Tiên Đồ",
      body:
        "Giữa nơi cằn cỗi không người dẫn lối, tự mình ngộ ra pháp môn hấp thu tinh hoa nhật nguyệt, rèn đúc gân cốt vượt qua mọi cực hạn phàm nhân. Từng tầng gông cùm cảnh giới lần lượt vỡ vụn dưới bước chân kiên định.",
      quote:
        "“Số mệnh viết ta chỉ là phàm nhân? Vậy ta liền dùng một quyền này viết lại thiên mệnh!”",
      milestone: "Đột phá then chốt: Đoạn tuyệt phàm cốt, bước vào hàng ngũ thiên kiêu"
    },
    {
      phase: "Giai Đoạn III · Đăng Lâm Tuyệt Đỉnh",
      power: "Chiến Lực: Trấn Áp Nhất Quốc",
      title: "An Nam Thiên Quốc — Quét Ngang Quần Hùng",
      body:
        "Bước ra khỏi cố thổ nhỏ bé tiến vào trung tâm An Nam Thiên Quốc. Trải qua trăm trận huyết chiến cùng các thiên kiêu cổ tộc và thánh địa, danh hiệu Thiên Tử Tôn Giả vang dội cửu châu, chính thức khắc tên lên ngôi vị Top 1 Thiên Địa Bảng.",
      quote:
        "“Thiên kiêu vạn tộc tranh phong, duy chỉ có một đạo thân ảnh đứng trên đỉnh cao nhất của Thiên Địa Bảng.”",
      milestone: "Đột phá then chốt: Độc chiếm Top 1 Thiên Địa Bảng An Nam Thiên Quốc"
    },
    {
      phase: "Giai Đoạn IV · Vĩnh Hằng Chí Tôn",
      power: "Tu Vi: Vạn Cổ Chí Tôn",
      title: "Vạn Cổ Chí Tôn — Danh Hiệu Thiên Tử Tôn Giả",
      body:
        "Vượt thoát khỏi phàm trần và giới hạn tu luyện thông thường, bước vào cảnh giới tối thượng Vạn Cổ Chí Tôn. Nhất niệm động thiên địa biến sắc, hào quang hoàng kim vạn trượng bao phủ, mãi mãi là truyền thuyết bất diệt của An Nam Thiên Quốc.",
      quote:
        "“Từ nơi không một tia linh khí, nay một ánh mắt đủ khiến chư thiên thần phục.”",
      milestone: "Đỉnh phong tối thượng: Vạn Cổ Chí Tôn · Thiên Tử Tôn Giả"
    }
  ];

  const BGM_SRC = "assets/bgm.mp3";

  const TRANSITION_MODES = [
    { key: "auto", label: "✦ Luân Phiên" },
    { key: "shatter", label: "✦ Vỡ Vụn" },
    { key: "sword", label: "✦ Kiếm Trảm" },
    { key: "thunder", label: "✦ Thần Lôi" },
    { key: "vortex", label: "✦ Trận Pháp" }
  ];

  const TRANSITION_CYCLE = ["shatter", "sword", "thunder", "vortex"];

  const TRANSITION_META = {
    shatter: {
      badge: "✦ THIÊN ĐỊA VỠ VỤN · HƯ KHÔNG TOÁI LIỆT ✦",
      duration: 1320,
      swapAt: 0.36
    },
    sword: {
      badge: "✦ KIẾM TRẢM CÀN KHÔN · NHẤT KIẾM PHÁ HƯ ✦",
      duration: 1220,
      swapAt: 0.4
    },
    thunder: {
      badge: "✦ CỬU THIÊN THẦN LÔI · LÔI KIẾP GIÁNG THẾ ✦",
      duration: 1250,
      swapAt: 0.44
    },
    vortex: {
      badge: "✦ BÁT QUÁI ĐỘ HƯ TRẬN · TRUYỀN TỐNG HƯ KHÔNG ✦",
      duration: 1260,
      swapAt: 0.45
    }
  };

  /* =========================================================
     DOM REFERENCES
     ========================================================= */
  const introCurtain = document.getElementById("intro-curtain");
  const enterRealmBtn = document.getElementById("enter-realm-btn");

  const stageEl = document.getElementById("stage");
  const transitionEl = document.getElementById("scene-transition");
  const transCanvas = document.getElementById("transition-canvas");
  const transCtx = transCanvas.getContext("2d");
  const transBadgeEl = document.getElementById("trans-technique-badge");
  const transLabelEl = document.getElementById("trans-chapter-label");
  const transSubEl = document.getElementById("trans-chapter-sub");

  const scenes = Array.from(document.querySelectorAll(".scene"));
  const dockTabs = Array.from(document.querySelectorAll(".dock-tab"));
  const prevBtn = document.getElementById("prev-scene-btn");
  const nextBtn = document.getElementById("next-scene-btn");
  const transitionModeBtn = document.getElementById("transition-mode-btn");
  const hudModeBtnMobile = document.getElementById("hud-mode-btn-mobile");

  const bgmAudio = document.getElementById("bgm-audio");
  const bgmToastEl = document.getElementById("bgm-toast");
  const heroBurstBtn = document.getElementById("hero-burst-btn");

  const auraStage = document.getElementById("aura-stage");
  const portraitTilt = document.getElementById("portrait-tilt");

  const stageNodes = Array.from(document.querySelectorAll(".stage-node"));
  const detailCard = document.getElementById("journey-detail-card");
  const detailPhase = document.getElementById("detail-phase");
  const detailPower = document.getElementById("detail-power");
  const detailTitle = document.getElementById("detail-title");
  const detailBody = document.getElementById("detail-body");
  const detailQuote = document.getElementById("detail-quote");
  const detailMilestone = document.getElementById("detail-milestone");

  let currentScene = 0;
  let isTransitioning = false;
  let titleHideTimer = null;
  let audioCtx = null;

  let currentModeIndex = 0; // "auto" -> starts with "shatter" (Thiên Địa Vỡ Vụn)
  let autoCycleIndex = 0;

  let bgmFadeRaf = null;
  let toastTimer = null;

  function isMobileViewport() {
    return window.matchMedia("(max-width: 768px)").matches;
  }

  function isCoarsePointer() {
    return window.matchMedia("(pointer: coarse)").matches;
  }

  /* =========================================================
     TOAST NOTIFICATION
     ========================================================= */
  function showToast(message) {
    if (!bgmToastEl) return;
    bgmToastEl.textContent = message;
    bgmToastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      bgmToastEl.classList.remove("is-visible");
    }, 2800);
  }

  /* =========================================================
     BACKGROUND MUSIC PLAYER
     ========================================================= */
  function fadeBgmVolume(targetVol, durationMs = 900) {
    if (!bgmAudio) return;
    if (bgmFadeRaf) window.cancelAnimationFrame(bgmFadeRaf);
    const startVol = bgmAudio.volume;
    const startTime = performance.now();

    function step(now) {
      const p = Math.min(1, (now - startTime) / durationMs);
      bgmAudio.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * p));
      if (p < 1) {
        bgmFadeRaf = window.requestAnimationFrame(step);
      }
    }
    bgmFadeRaf = window.requestAnimationFrame(step);
  }

  function startBgm() {
    if (!bgmAudio) return;
    if (!bgmAudio.getAttribute("src")) {
      bgmAudio.setAttribute("src", BGM_SRC);
    }

    bgmAudio.volume = 0.02;
    const playPromise = bgmAudio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          fadeBgmVolume(0.45, 1000);
        })
        .catch(() => {});
    }
  }

  /* =========================================================
     SYNTHESIZED XIANXIA WEB AUDIO SFX
     ========================================================= */
  function ensureAudio() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function createNoiseBuffer(ctx, durationSec) {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * durationSec);
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  function playChime(freqs = [523.25, 659.25, 783.99, 1046.5], duration = 0.9) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(f, now + idx * 0.055);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.045, now + idx * 0.055 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.055 + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.055);
      osc.stop(now + idx * 0.055 + duration + 0.05);
    });
  }

  function playSwordSlashSfx() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(1180, now + 0.24);
    osc.frequency.exponentialRampToValueAtTime(360, now + 0.72);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.065, now + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.74);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.76);

    // Bright sword ring
    playChime([1318.5, 1760], 0.55);
  }

  function playShatterSfx() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Sub-bass spatial impact thump
    const bass = ctx.createOscillator();
    const bassGain = ctx.createGain();
    bass.type = "triangle";
    bass.frequency.setValueAtTime(95, now + 0.22);
    bass.frequency.exponentialRampToValueAtTime(32, now + 0.78);
    bassGain.gain.setValueAtTime(0.0001, now);
    bassGain.gain.exponentialRampToValueAtTime(0.16, now + 0.25);
    bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
    bass.connect(bassGain);
    bassGain.connect(ctx.destination);
    bass.start(now);
    bass.stop(now + 0.88);

    // Filtered crackle noise
    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, 0.75);
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(2200, now + 0.2);
    filter.Q.value = 1.6;
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, now);
    nGain.gain.exponentialRampToValueAtTime(0.09, now + 0.3);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);
    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.75);

    // Cascading crystalline shard pings
    const shardFreqs = [1860, 2240, 2680, 3120, 2480, 3560];
    shardFreqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t0 = now + 0.28 + i * 0.045;
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.032, t0 + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.32);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.35);
    });
  }

  function playThunderSfx() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Rolling thunder rumble
    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, 1.0);
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1400, now + 0.15);
    filter.frequency.exponentialRampToValueAtTime(160, now + 0.95);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, now);
    nGain.gain.exponentialRampToValueAtTime(0.18, now + 0.26);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.0);
    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 1.02);

    // High-voltage lightning crackle
    const zap = ctx.createOscillator();
    const zGain = ctx.createGain();
    zap.type = "sawtooth";
    zap.frequency.setValueAtTime(920, now + 0.18);
    zap.frequency.exponentialRampToValueAtTime(140, now + 0.45);
    zGain.gain.setValueAtTime(0.0001, now + 0.16);
    zGain.gain.exponentialRampToValueAtTime(0.055, now + 0.22);
    zGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);
    zap.connect(zGain);
    zGain.connect(ctx.destination);
    zap.start(now + 0.16);
    zap.stop(now + 0.5);
  }

  function playVortexSfx() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.55);
    osc.frequency.exponentialRampToValueAtTime(260, now + 1.05);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.07, now + 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.08);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.1);

    window.setTimeout(() => playChime([523.25, 783.99, 1046.5, 1318.5], 0.75), 320);
  }

  /* =========================================================
     PROCEDURAL XIANXIA TRANSITION CANVAS ENGINE
     ========================================================= */
  let tWidth = 0;
  let tHeight = 0;
  let transRaf = null;

  function resizeTransitionCanvas() {
    const maxDpr = isMobileViewport() ? 1 : 2;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    tWidth = window.innerWidth;
    tHeight = window.innerHeight;
    transCanvas.width = Math.floor(tWidth * dpr);
    transCanvas.height = Math.floor(tHeight * dpr);
    transCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function buildShatterGeometry(w, h) {
    const cx = w * (0.48 + (Math.random() - 0.5) * 0.06);
    const cy = h * (0.48 + (Math.random() - 0.5) * 0.06);
    const maxR = Math.hypot(w, h) * 0.72;
    const mobile = isMobileViewport();
    const spokes = mobile ? 10 : 14;
    const rings = mobile ? [0.22, 0.56, 1.08] : [0.16, 0.42, 0.72, 1.08];

    // Perturbed angular spokes + ring intersections
    const angles = [];
    for (let s = 0; s < spokes; s++) {
      angles.push((Math.PI * 2 * s) / spokes + (Math.random() - 0.5) * 0.22);
    }

    const grid = rings.map((rFrac, rIdx) => {
      return angles.map((ang) => {
        const jitterR = rFrac * maxR * (0.86 + Math.random() * 0.28);
        const jitterA = ang + (rIdx > 0 ? (Math.random() - 0.5) * 0.14 : 0);
        return {
          x: cx + Math.cos(jitterA) * jitterR,
          y: cy + Math.sin(jitterA) * jitterR
        };
      });
    });

    const shards = [];
    const cracks = [];

    // Radial & ring crack paths
    for (let s = 0; s < spokes; s++) {
      const nextS = (s + 1) % spokes;

      // Inner triangular shard from center to ring 0
      const p0 = { x: cx, y: cy };
      const p1 = grid[0][s];
      const p2 = grid[0][nextS];
      shards.push(makeShard([p0, p1, p2], cx, cy));

      cracks.push([p0, ...grid.map((ring) => ring[s])]);

      // Ring quad shards
      for (let r = 0; r < rings.length - 1; r++) {
        const a = grid[r][s];
        const b = grid[r + 1][s];
        const c = grid[r + 1][nextS];
        const d = grid[r][nextS];
        shards.push(makeShard([a, b, c, d], cx, cy));
        cracks.push([a, d]);
      }
    }

    return { cx, cy, shards, cracks };
  }

  function makeShard(pts, originX, originY) {
    let sx = 0;
    let sy = 0;
    pts.forEach((p) => {
      sx += p.x;
      sy += p.y;
    });
    const scx = sx / pts.length;
    const scy = sy / pts.length;
    const dx = scx - originX;
    const dy = scy - originY;
    const dist = Math.hypot(dx, dy) || 1;
    const speed = 380 + Math.random() * 580;

    return {
      pts: pts.map((p) => ({ x: p.x - scx, y: p.y - scy })),
      cx: scx,
      cy: scy,
      vx: (dx / dist) * speed + (Math.random() - 0.5) * 140,
      vy: (dy / dist) * speed + (Math.random() - 0.5) * 140,
      vrot: (Math.random() - 0.5) * 3.8,
      tint: Math.random() > 0.45 ? "#0b0e18" : "#141016"
    };
  }

  function buildLightningBolts(w, h) {
    const bolts = [];
    for (let b = 0; b < 5; b++) {
      const startX = w * (0.14 + (b / 4) * 0.72 + (Math.random() - 0.5) * 0.08);
      const pts = [{ x: startX, y: -10 }];
      const segments = 14;
      for (let i = 1; i <= segments; i++) {
        const py = (i / segments) * (h + 20);
        const px = pts[i - 1].x + (Math.random() - 0.5) * (w * 0.11);
        pts.push({ x: px, y: py });
      }
      bolts.push({
        pts,
        delay: b * 0.06,
        width: 2.2 + Math.random() * 2.4
      });
    }
    return bolts;
  }

  function buildVortexParticles(w, h) {
    const list = [];
    const maxR = Math.hypot(w, h) * 0.62;
    const count = isMobileViewport() ? 52 : 96;
    for (let i = 0; i < count; i++) {
      list.push({
        angle: Math.random() * Math.PI * 2,
        radius: 60 + Math.random() * maxR,
        speed: 2.8 + Math.random() * 3.4,
        size: 1.5 + Math.random() * 2.5
      });
    }
    return list;
  }

  function drawPolyline(ctx, pts) {
    if (!pts.length) return;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i].x, pts[i].y);
    }
  }

  function strokeGlow(ctx, strokeColor, lineWidth, glowColor, blurPx, mobile) {
    if (mobile) {
      const prevAlpha = ctx.globalAlpha;
      ctx.shadowBlur = 0;
      ctx.globalAlpha = prevAlpha * 0.34;
      ctx.strokeStyle = glowColor;
      ctx.lineWidth = lineWidth * 2.5;
      ctx.stroke();
      ctx.globalAlpha = prevAlpha;
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    } else {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = lineWidth;
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = blurPx;
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
  }

  function runCanvasTransition(type, onSwap, onComplete) {
    resizeTransitionCanvas();
    if (transRaf) window.cancelAnimationFrame(transRaf);

    const meta = TRANSITION_META[type] || TRANSITION_META.shatter;
    const duration = meta.duration;
    const swapAt = meta.swapAt;
    const startTime = performance.now();
    const mobile = isMobileViewport();
    let swapped = false;

    const shatterData = type === "shatter" ? buildShatterGeometry(tWidth, tHeight) : null;
    const boltsData = type === "thunder" ? buildLightningBolts(tWidth, tHeight) : null;
    const vortexData = type === "vortex" ? buildVortexParticles(tWidth, tHeight) : null;

    if (type === "shatter" || type === "thunder") {
      stageEl.classList.remove("is-shaking");
      void stageEl.offsetWidth;
      stageEl.classList.add("is-shaking");
    }

    function frame(now) {
      const elapsed = now - startTime;
      const p = Math.min(1, elapsed / duration);

      transCtx.clearRect(0, 0, tWidth, tHeight);

      if (!swapped && p >= swapAt) {
        swapped = true;
        onSwap();
      }

      if (type === "shatter") {
        renderShatterFrame(transCtx, tWidth, tHeight, p, swapAt, shatterData, mobile);
      } else if (type === "sword") {
        renderSwordFrame(transCtx, tWidth, tHeight, p, swapAt, mobile);
      } else if (type === "thunder") {
        renderThunderFrame(transCtx, tWidth, tHeight, p, swapAt, boltsData, mobile);
      } else if (type === "vortex") {
        renderVortexFrame(transCtx, tWidth, tHeight, p, swapAt, vortexData, mobile);
      }

      if (p < 1) {
        transRaf = window.requestAnimationFrame(frame);
      } else {
        transCtx.clearRect(0, 0, tWidth, tHeight);
        stageEl.classList.remove("is-shaking");
        onComplete();
      }
    }

    transRaf = window.requestAnimationFrame(frame);
  }

  function renderShatterFrame(ctx, w, h, p, swapAt, data, mobile) {
    if (p < swapAt) {
      const k = p / swapAt;
      // Dark void creeps in behind cracks
      ctx.fillStyle = `rgba(5, 7, 13, ${(0.88 * Math.pow(k, 0.8)).toFixed(3)})`;
      ctx.fillRect(0, 0, w, h);

      // Branching glowing golden-white fractures
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      data.cracks.forEach((poly, idx) => {
        const reveal = Math.max(0, Math.min(1, (k - (idx % 5) * 0.05) * 1.4));
        if (reveal <= 0) return;

        ctx.beginPath();
        ctx.moveTo(poly[0].x, poly[0].y);
        const totalSegs = poly.length - 1;
        const activeSegs = reveal * totalSegs;
        for (let i = 0; i < totalSegs; i++) {
          if (activeSegs >= i + 1) {
            ctx.lineTo(poly[i + 1].x, poly[i + 1].y);
          } else if (activeSegs > i) {
            const frac = activeSegs - i;
            ctx.lineTo(
              poly[i].x + (poly[i + 1].x - poly[i].x) * frac,
              poly[i].y + (poly[i + 1].y - poly[i].y) * frac
            );
          }
        }
        strokeGlow(ctx, `rgba(245, 197, 66, ${(0.55 + k * 0.45).toFixed(3)})`, 2.5 + k * 2.5, "#ffdf73", 16, mobile);

        ctx.strokeStyle = `rgba(255, 252, 232, ${(0.45 + k * 0.55).toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      });
      ctx.restore();
    } else {
      const k = (p - swapAt) / (1 - swapAt);
      const easeOut = 1 - Math.pow(1 - k, 2.2);

      // Flying polygonal shards revealing the new scene underneath
      data.shards.forEach((sh) => {
        const tx = sh.cx + sh.vx * easeOut * 0.72;
        const ty = sh.cy + sh.vy * easeOut * 0.72 + easeOut * easeOut * 160;
        const rot = sh.vrot * easeOut;
        const scale = Math.max(0.05, 1 - easeOut * 0.52);
        const alpha = Math.max(0, 1 - Math.pow(k, 1.35));

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(tx, ty);
        ctx.rotate(rot);
        ctx.scale(scale, scale);

        ctx.beginPath();
        ctx.moveTo(sh.pts[0].x, sh.pts[0].y);
        for (let i = 1; i < sh.pts.length; i++) {
          ctx.lineTo(sh.pts[i].x, sh.pts[i].y);
        }
        ctx.closePath();

        ctx.fillStyle = sh.tint;
        ctx.fill();
        strokeGlow(ctx, "#ffdf73", 2, "#f5c542", 14, mobile);
        ctx.restore();
      });
    }

    // Peak golden-white shatter flash right at swapAt
    const distFromSwap = Math.abs(p - swapAt);
    if (distFromSwap < 0.14) {
      const flashAlpha = (1 - distFromSwap / 0.14) * 0.78;
      ctx.fillStyle = `rgba(255, 245, 200, ${flashAlpha.toFixed(3)})`;
      ctx.fillRect(0, 0, w, h);
    }
  }

  function renderSwordFrame(ctx, w, h, p, swapAt, mobile) {
    if (p < swapAt) {
      const k = p / swapAt;
      ctx.fillStyle = `rgba(6, 7, 12, ${(0.92 * k).toFixed(3)})`;
      ctx.fillRect(0, 0, w, h);

      // 3 blazing diagonal sword-qi slashes
      const slashes = [
        { x1: -w * 0.1, y1: h * 0.85, x2: w * 1.1, y2: h * 0.12, delay: 0.05, color: "#ffdf73" },
        { x1: w * 1.1, y1: h * 0.8, x2: -w * 0.1, y2: h * 0.2, delay: 0.25, color: "#5eead4" },
        { x1: -w * 0.08, y1: h * 0.96, x2: w * 1.08, y2: h * 0.04, delay: 0.48, color: "#fff8cc" }
      ];
      slashes.forEach((s) => {
        const sk = Math.max(0, Math.min(1, (k - s.delay) * 2.2));
        if (sk <= 0) return;
        const ex = s.x1 + (s.x2 - s.x1) * sk;
        const ey = s.y1 + (s.y2 - s.y1) * sk;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(s.x1, s.y1);
        ctx.lineTo(ex, ey);
        strokeGlow(ctx, s.color, 6 * (1 - sk * 0.3), s.color, 24, mobile);
        ctx.restore();
      });
    } else {
      const k = (p - swapAt) / (1 - swapAt);
      const ease = 1 - Math.pow(1 - k, 2.5);
      const offset = ease * Math.max(w, h) * 0.65;
      const alpha = Math.max(0, 1 - k * 1.05);

      ctx.save();
      ctx.globalAlpha = alpha;

      // Top-left half slides up-left
      ctx.save();
      ctx.translate(-offset * 0.75, -offset * 0.55);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(w, 0);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fillStyle = "#080a10";
      ctx.fill();
      strokeGlow(ctx, "#ffdf73", 4, "#f5c542", 20, mobile);
      ctx.restore();

      // Bottom-right half slides down-right
      ctx.save();
      ctx.translate(offset * 0.75, offset * 0.55);
      ctx.beginPath();
      ctx.moveTo(w, 0);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fillStyle = "#080a10";
      ctx.fill();
      strokeGlow(ctx, "#ffdf73", 4, "#f5c542", 20, mobile);
      ctx.restore();

      ctx.restore();
    }

    const distFromSwap = Math.abs(p - swapAt);
    if (distFromSwap < 0.12) {
      const flashAlpha = (1 - distFromSwap / 0.12) * 0.7;
      ctx.fillStyle = `rgba(255, 248, 210, ${flashAlpha.toFixed(3)})`;
      ctx.fillRect(0, 0, w, h);
    }
  }

  function renderThunderFrame(ctx, w, h, p, swapAt, bolts, mobile) {
    const skyAlpha = p < swapAt ? (p / swapAt) * 0.88 : Math.max(0, (1 - (p - swapAt) / (1 - swapAt)) * 0.75);
    ctx.fillStyle = `rgba(5, 6, 12, ${skyAlpha.toFixed(3)})`;
    ctx.fillRect(0, 0, w, h);

    // Draw fractal lightning bolts
    bolts.forEach((bolt) => {
      const localP = (p - bolt.delay) * 1.4;
      if (localP <= 0 || localP > 0.95) return;
      const boltAlpha = localP < 0.5 ? 1 : Math.max(0, 1 - (localP - 0.5) * 2.2);

      ctx.save();
      ctx.globalAlpha = boltAlpha;
      drawPolyline(ctx, bolt.pts);
      strokeGlow(ctx, "#f5c542", bolt.width * 2.5, "#ffdf73", 26, mobile);

      drawPolyline(ctx, bolt.pts);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = bolt.width * 0.85;
      ctx.stroke();
      ctx.restore();
    });

    const distFromSwap = Math.abs(p - swapAt);
    if (distFromSwap < 0.15) {
      const flashAlpha = (1 - distFromSwap / 0.15) * 0.84;
      ctx.fillStyle = `rgba(255, 250, 224, ${flashAlpha.toFixed(3)})`;
      ctx.fillRect(0, 0, w, h);
    }
  }

  function renderVortexFrame(ctx, w, h, p, swapAt, particles, mobile) {
    const cx = w / 2;
    const cy = h / 2;

    const veilAlpha = p < swapAt ? (p / swapAt) * 0.9 : Math.max(0, (1 - (p - swapAt) / (1 - swapAt)) * 0.85);
    ctx.fillStyle = `rgba(5, 7, 13, ${veilAlpha.toFixed(3)})`;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    if (p < swapAt) {
      const k = p / swapAt;
      particles.forEach((pt) => {
        const curR = pt.radius * (1 - k * 0.92);
        const curA = pt.angle + k * pt.speed;
        const px = cx + Math.cos(curA) * curR;
        const py = cy + Math.sin(curA) * curR;
        ctx.beginPath();
        ctx.arc(px, py, pt.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 223, 115, ${(0.35 + k * 0.65).toFixed(3)})`;
        ctx.fill();
      });

      // Growing portal ring
      ctx.beginPath();
      ctx.arc(cx, cy, 24 + k * 95, 0, Math.PI * 2);
      strokeGlow(ctx, "#ffdf73", 3, "#f5c542", 24, mobile);
    } else {
      const k = (p - swapAt) / (1 - swapAt);
      const maxR = Math.hypot(w, h) * 0.68;
      const ringR = 40 + k * maxR;
      const alpha = Math.max(0, 1 - k);

      ctx.beginPath();
      ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
      strokeGlow(ctx, `rgba(255, 223, 115, ${alpha.toFixed(3)})`, 6 * alpha + 1, "#f5c542", 24, mobile);
    }
    ctx.restore();

    const distFromSwap = Math.abs(p - swapAt);
    if (distFromSwap < 0.13) {
      const flashAlpha = (1 - distFromSwap / 0.13) * 0.75;
      ctx.fillStyle = `rgba(255, 244, 198, ${flashAlpha.toFixed(3)})`;
      ctx.fillRect(0, 0, w, h);
    }
  }

  /* =========================================================
     GAME-STYLE SCENE TRANSITION CONTROLLER
     ========================================================= */
  function pickTransitionType() {
    const mode = TRANSITION_MODES[currentModeIndex];
    if (!mode || mode.key === "auto") {
      const chosen = TRANSITION_CYCLE[autoCycleIndex % TRANSITION_CYCLE.length];
      autoCycleIndex += 1;
      return chosen;
    }
    return mode.key;
  }

  function setActiveSceneInstant(index) {
    currentScene = index;
    scenes.forEach((sc, idx) => {
      sc.classList.toggle("active", idx === index);
    });
    if (scenes[index]) {
      scenes[index].scrollTop = 0;
    }
    if (index === 0) {
      window.requestAnimationFrame(updateAuraCache);
    }
    dockTabs.forEach((tab, idx) => {
      tab.classList.toggle("active", idx === index);
    });
  }

  function goToScene(targetIndex) {
    const normalized = (targetIndex + scenes.length) % scenes.length;
    if (isTransitioning || normalized === currentScene) return;

    isTransitioning = true;
    const fxType = pickTransitionType();
    const meta = TRANSITION_META[fxType] || TRANSITION_META.shatter;
    const chapter = CHAPTERS[normalized] || CHAPTERS[0];

    if (transBadgeEl) transBadgeEl.textContent = meta.badge;
    transLabelEl.textContent = chapter.label;
    transSubEl.textContent = chapter.sub;

    if (titleHideTimer) {
      window.clearTimeout(titleHideTimer);
      titleHideTimer = null;
    }

    transitionEl.classList.remove("is-playing", "is-blocking");
    void transitionEl.offsetWidth;
    transitionEl.classList.add("is-playing", "is-blocking");

    if (fxType === "shatter") playShatterSfx();
    else if (fxType === "sword") playSwordSlashSfx();
    else if (fxType === "thunder") playThunderSfx();
    else if (fxType === "vortex") playVortexSfx();

    runCanvasTransition(
      fxType,
      () => {
        setActiveSceneInstant(normalized);
      },
      () => {
        transitionEl.classList.remove("is-blocking");
        isTransitioning = false;
        triggerAuraBurst(window.innerWidth / 2, window.innerHeight / 2, 28);
      }
    );

    titleHideTimer = window.setTimeout(() => {
      transitionEl.classList.remove("is-playing", "is-blocking");
      titleHideTimer = null;
    }, 2480);
  }

  function cycleTransitionMode() {
    currentModeIndex = (currentModeIndex + 1) % TRANSITION_MODES.length;
    const mode = TRANSITION_MODES[currentModeIndex];
    if (transitionModeBtn) {
      transitionModeBtn.textContent = mode.label;
    }
    playChime([659.25, 987.77], 0.35);
    showToast(`Chế độ chuyển cảnh: ${mode.label.replace("✦ ", "")}`);
  }

  if (transitionModeBtn) {
    transitionModeBtn.addEventListener("click", cycleTransitionMode);
  }
  if (hudModeBtnMobile) {
    hudModeBtnMobile.addEventListener("click", cycleTransitionMode);
  }

  document.querySelectorAll("[data-goto]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-goto"));
      if (!Number.isNaN(idx)) {
        goToScene(idx);
      }
    });
  });

  prevBtn.addEventListener("click", () => goToScene(currentScene - 1));
  nextBtn.addEventListener("click", () => goToScene(currentScene + 1));

  window.addEventListener("keydown", (e) => {
    if (!introCurtain.classList.contains("is-open")) return;
    if (e.key === "ArrowRight") goToScene(currentScene + 1);
    if (e.key === "ArrowLeft") goToScene(currentScene - 1);
    if (["1", "2", "3", "4"].includes(e.key)) {
      goToScene(Number(e.key) - 1);
    }
  });

  /* Horizontal touch-swipe navigation */
  if (stageEl) {
    let swipeStartX = 0;
    let swipeStartY = 0;
    let swipeStartTime = 0;

    stageEl.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 1) return;
        swipeStartX = e.touches[0].clientX;
        swipeStartY = e.touches[0].clientY;
        swipeStartTime = performance.now();
      },
      { passive: true }
    );

    stageEl.addEventListener(
      "touchend",
      (e) => {
        if (!introCurtain.classList.contains("is-open") || isTransitioning) return;
        if (!e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - swipeStartX;
        const dy = e.changedTouches[0].clientY - swipeStartY;
        const elapsed = performance.now() - swipeStartTime;

        if (elapsed < 650 && Math.abs(dx) >= 56 && Math.abs(dx) > Math.abs(dy) * 1.6) {
          goToScene(dx < 0 ? currentScene + 1 : currentScene - 1);
        }
      },
      { passive: true }
    );
  }

  /* =========================================================
     OPENING INTRO GATE
     ========================================================= */
  enterRealmBtn.addEventListener("click", () => {
    playChime([392.0, 523.25, 659.25, 783.99, 1046.5], 1.2);
    introCurtain.classList.add("is-open");
    startBgm();
    window.setTimeout(() => {
      triggerAuraBurst(window.innerWidth * 0.35, window.innerHeight * 0.5, 48);
    }, 450);
  });

  /* =========================================================
     JOURNEY TIMELINE SELECTOR (SCENE 2)
     ========================================================= */
  function selectJourneyStage(stageIdx) {
    const data = JOURNEY_STAGES[stageIdx];
    if (!data) return;

    stageNodes.forEach((node, idx) => {
      const isSelected = idx === stageIdx;
      node.classList.toggle("active", isSelected);
      node.setAttribute("aria-selected", String(isSelected));
    });

    detailCard.classList.add("is-switching");
    playChime([523.25, 783.99], 0.45);

    window.setTimeout(() => {
      detailPhase.textContent = data.phase;
      detailPower.textContent = data.power;
      detailTitle.textContent = data.title;
      detailBody.textContent = data.body;
      detailQuote.textContent = data.quote;
      detailMilestone.textContent = data.milestone;
      detailCard.classList.remove("is-switching");
    }, 170);
  }

  stageNodes.forEach((node) => {
    node.addEventListener("click", () => {
      const idx = Number(node.getAttribute("data-stage"));
      selectJourneyStage(idx);
    });
  });

  /* =========================================================
     PORTRAIT 3D TILT & GOLDEN AURA SURGE
     ========================================================= */
  if (auraStage && portraitTilt) {
    if (!isCoarsePointer()) {
      auraStage.addEventListener("mousemove", (e) => {
        const rect = auraStage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        const rotY = nx * 14;
        const rotX = -ny * 14;
        portraitTilt.style.transform = `perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
      });

      auraStage.addEventListener("mouseleave", () => {
        portraitTilt.style.transform = "perspective(700px) rotateX(0deg) rotateY(0deg) scale(1)";
      });

      auraStage.addEventListener("dblclick", (e) => {
        triggerSupremeAura(e.clientX, e.clientY);
      });
    } else {
      auraStage.addEventListener("click", (e) => {
        triggerSupremeAura(e.clientX, e.clientY);
      });
    }
  }

  const dragonImgEl = document.getElementById("aura-dragon-img");
  let dragonSurgeTimer = null;

  function setDragonPlaybackRate(rate) {
    if (!dragonImgEl || typeof dragonImgEl.getAnimations !== "function") return;
    dragonImgEl.getAnimations().forEach((anim) => {
      try {
        anim.playbackRate = rate;
      } catch (_) {}
    });
  }

  function triggerSupremeAura(originX, originY) {
    if (auraStage) {
      auraStage.classList.add("aura-surge");
      setDragonPlaybackRate(3.8);
      window.clearTimeout(dragonSurgeTimer);
      dragonSurgeTimer = window.setTimeout(() => {
        auraStage.classList.remove("aura-surge");
        setDragonPlaybackRate(1);
      }, 1600);
    }
    playChime([440, 554.37, 659.25, 880, 1108.73], 1.15);

    let x = originX;
    let y = originY;
    if (x == null || y == null) {
      if (auraStage && currentScene === 0) {
        updateAuraCache();
        x = auraCache.cx;
        y = auraCache.cy;
      } else {
        x = window.innerWidth / 2;
        y = window.innerHeight / 2;
      }
    }
    triggerAuraBurst(x, y, 60);
  }

  if (heroBurstBtn) {
    heroBurstBtn.addEventListener("click", () => triggerSupremeAura());
  }

  /* =========================================================
     CANVAS 2D SPIRITUAL QI ENGINE (GOLDEN PARTICLES & RINGS)
     ========================================================= */
  const canvas = document.getElementById("qi-canvas");
  const ctx2d = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let qiRaf = null;
  let auraCache = { cx: 0, cy: 0, r: 0 };
  const ambientParticles = [];
  const burstParticles = [];
  const shockwaves = [];

  function updateAuraCache() {
    if (!auraStage) return;
    const rect = auraStage.getBoundingClientRect();
    if (rect.width > 0) {
      auraCache.cx = rect.left + rect.width * 0.5;
      auraCache.cy = rect.top + rect.height * 0.5;
      auraCache.r = rect.width * 0.52;
    }
  }

  function resizeCanvas() {
    const maxDpr = isMobileViewport() ? 1 : 2;
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    updateAuraCache();
  }

  function createAmbientParticle(randomY = false) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + Math.random() * 40,
      radius: 0.9 + Math.random() * 2.3,
      vy: -(0.35 + Math.random() * 0.75),
      vx: (Math.random() - 0.5) * 0.25,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.28 + Math.random() * 0.55
    };
  }

  function initParticles() {
    ambientParticles.length = 0;
    const count = isMobileViewport() ? 18 : Math.min(72, Math.max(36, Math.floor(width / 22)));
    for (let i = 0; i < count; i++) {
      ambientParticles.push(createAmbientParticle(true));
    }
  }

  function triggerAuraBurst(x, y, count = 48) {
    const finalCount = isMobileViewport() ? Math.max(12, Math.round(count * 0.5)) : count;
    shockwaves.push({
      x,
      y,
      radius: 16,
      maxRadius: Math.max(width, height) * 0.36,
      alpha: 0.85,
      lineWidth: 3.5
    });
    shockwaves.push({
      x,
      y,
      radius: 8,
      maxRadius: Math.max(width, height) * 0.22,
      alpha: 0.7,
      lineWidth: 2
    });

    for (let i = 0; i < finalCount; i++) {
      const angle = (Math.PI * 2 * i) / finalCount + (Math.random() - 0.5) * 0.25;
      const speed = 1.8 + Math.random() * 5.2;
      burstParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: 1.4 + Math.random() * 2.6,
        alpha: 1,
        decay: 0.015 + Math.random() * 0.016
      });
    }
  }

  let lastTrailTime = 0;
  window.addEventListener("mousemove", (e) => {
    if (isCoarsePointer()) return;
    const now = performance.now();
    if (now - lastTrailTime < 28) return;
    lastTrailTime = now;
    burstParticles.push({
      x: e.clientX + (Math.random() - 0.5) * 6,
      y: e.clientY + (Math.random() - 0.5) * 6,
      vx: (Math.random() - 0.5) * 0.6,
      vy: -0.4 - Math.random() * 0.7,
      radius: 1.2 + Math.random() * 1.6,
      alpha: 0.75,
      decay: 0.028
    });
  });

  if (scenes[0]) {
    scenes[0].addEventListener("scroll", updateAuraCache, { passive: true });
  }

  function emitDragonSparks(time) {
    if (currentScene !== 0 || auraCache.r <= 0) return;
    const isSurging = auraStage && auraStage.classList.contains("aura-surge");
    const spawnChance = isMobileViewport() ? (isSurging ? 0.45 : 0.16) : (isSurging ? 0.8 : 0.32);
    if (Math.random() >= spawnChance) return;

    // Match CSS 14s counter-clockwise orbit without reading DOM layout
    const rotRad = -((time / 14000) * Math.PI * 2);
    const baseAngle = Math.random() < 0.7 ? -2.35 : -0.95;
    const worldAngle = baseAngle + rotRad + (Math.random() - 0.5) * 0.25;
    burstParticles.push({
      x: auraCache.cx + Math.cos(worldAngle) * auraCache.r,
      y: auraCache.cy + Math.sin(worldAngle) * auraCache.r,
      vx: (Math.random() - 0.5) * 0.85,
      vy: -0.4 - Math.random() * 0.75,
      radius: 1.1 + Math.random() * 1.7,
      alpha: isSurging ? 0.92 : 0.68,
      decay: 0.024 + Math.random() * 0.018
    });
  }

  function renderQiFrame(time) {
    if (document.hidden) {
      qiRaf = null;
      return;
    }

    if (isTransitioning) {
      qiRaf = window.requestAnimationFrame(renderQiFrame);
      return;
    }

    ctx2d.clearRect(0, 0, width, height);

    // Rising ambient golden灵气
    for (let i = 0; i < ambientParticles.length; i++) {
      const p = ambientParticles[i];
      p.y += p.vy;
      p.x += p.vx + Math.sin(time * 0.0014 + p.phase) * 0.24;

      if (p.y < -20 || p.x < -20 || p.x > width + 20) {
        ambientParticles[i] = createAmbientParticle(false);
        continue;
      }

      const twinkle = 0.65 + 0.35 * Math.sin(time * 0.003 + p.phase);
      ctx2d.beginPath();
      ctx2d.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx2d.fillStyle = `rgba(255, 224, 120, ${(p.alpha * twinkle).toFixed(3)})`;
      ctx2d.fill();
    }

    // Expanding golden shockwave rings
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.radius += (sw.maxRadius - sw.radius) * 0.08 + 2.2;
      sw.alpha *= 0.94;
      if (sw.alpha <= 0.02 || sw.radius >= sw.maxRadius) {
        shockwaves.splice(i, 1);
        continue;
      }
      ctx2d.beginPath();
      ctx2d.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
      ctx2d.strokeStyle = `rgba(255, 223, 115, ${sw.alpha.toFixed(3)})`;
      ctx2d.lineWidth = sw.lineWidth;
      ctx2d.stroke();
    }

    // Burst sparks & mouse qi trails
    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const bp = burstParticles[i];
      bp.x += bp.vx;
      bp.y += bp.vy;
      bp.vx *= 0.97;
      bp.vy *= 0.97;
      bp.alpha -= bp.decay;
      if (bp.alpha <= 0.02) {
        burstParticles.splice(i, 1);
        continue;
      }
      ctx2d.beginPath();
      ctx2d.arc(bp.x, bp.y, bp.radius, 0, Math.PI * 2);
      ctx2d.fillStyle = `rgba(255, 236, 158, ${bp.alpha.toFixed(3)})`;
      ctx2d.fill();
    }

    emitDragonSparks(time);
    qiRaf = window.requestAnimationFrame(renderQiFrame);
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !qiRaf) {
      qiRaf = window.requestAnimationFrame(renderQiFrame);
    }
  });

  resizeCanvas();
  initParticles();
  window.addEventListener("resize", () => {
    resizeCanvas();
    initParticles();
    if (isTransitioning) resizeTransitionCanvas();
  });
  qiRaf = window.requestAnimationFrame(renderQiFrame);
})();
