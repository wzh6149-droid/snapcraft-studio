// High-DPI HTML5 Canvas rendering engine for SnapCraft Studio / 灵镜工坊

export const BACKGROUNDS = [
  { id: "aurora-indigo", type: "grad", colors: ["#4f46e5", "#9333ea", "#ec4899"], angle: 135 },
  { id: "sunset-peach", type: "grad", colors: ["#ff6b6b", "#ffa94d", "#ffd43b"], angle: 130 },
  { id: "ocean-cyan", type: "grad", colors: ["#0ea5e9", "#2563eb", "#4f46e5"], angle: 135 },
  { id: "emerald-mint", type: "grad", colors: ["#10b981", "#06b6d4", "#3b82f6"], angle: 140 },
  { id: "obsidian-glow", type: "grad", colors: ["#0f172a", "#1e1b4b", "#312e81"], angle: 145 },
  { id: "rose-velvet", type: "grad", colors: ["#f43f5e", "#ec4899", "#8b5cf6"], angle: 130 },
  { id: "cyber-lime", type: "grad", colors: ["#111827", "#064e3b", "#10b981"], angle: 140 },
  { id: "warm-sand", type: "grad", colors: ["#fdf2f8", "#fce7f3", "#e0e7ff"], angle: 135 },
  { id: "lavender-mist", type: "grad", colors: ["#c4b5fd", "#fbcfe8", "#fed7aa"], angle: 125 },
  { id: "steel-dark", type: "grad", colors: ["#1f2937", "#111827", "#030712"], angle: 150 },
  { id: "amber-dusk", type: "grad", colors: ["#7c2d12", "#c2410c", "#f59e0b"], angle: 135 },
  { id: "sky-frost", type: "grad", colors: ["#e0f2fe", "#dbeafe", "#ede9fe"], angle: 135 },
  { id: "deep-teal", type: "grad", colors: ["#042f2e", "#115e59", "#0f766e"], angle: 140 },
  { id: "berry-noir", type: "grad", colors: ["#1e1026", "#4c1d95", "#be185d"], angle: 135 },
  { id: "clean-white", type: "solid", color: "#f8fafc" },
  { id: "pure-dark", type: "solid", color: "#0b0d12" },
];

export const CAROUSEL_PRESETS = {
  sop: `# 3步把截图做成高赞爆款
## 别再直接发干巴巴的原图了

- 痛点：普通截图信息杂乱、没有重点，读者 1 秒划走
- 解法：**统一视觉包装 + 高对比步骤标注**
- 工具：灵镜工坊 SnapCraft（100% 本地零上传）

> 好的视觉包装，能让同一份内容转化率提升 2-3 倍

---

## 第一步：打磨光影与外壳
- 拖拽或 Ctrl+V 一键粘贴原始截图
- 选择 **macOS 暗黑 / 浏览器 / 手机壳** 外框
- 搭配极光渐变背景与 60% 立体阴影
- 用 **马赛克工具** 一键遮挡敏感数据或隐私

---

## 第二步：把干货拆成多图卡片
- 标题控制在 **12 字以内**，直击痛点或数字
- 每张卡片不超过 4 条要点，留白比文字更重要
- 使用 \`---\` 分隔符，一次写完 4-6 张轮播图
- PRO 版支持 **一键批量导出全部高清 PNG**

---

## 第三步：打造你的专属视觉资产
- 统一导出 **3:4 小红书黄金比例**
- 在右下角挂上你的 **@个人账号水印**
- 每天 5 分钟出图，沉淀可复用的内容模板

**收藏这份 SOP，下次发帖直接套用 →**`,

  launch: `# SnapCraft Studio v1.0
## 浏览器里的全能视觉出图工坊

- **截图美化**：6 种窗口外壳 + 16 款高级渐变 + 隐私打码
- **社媒卡片**：Markdown 一键生成小红书/X 多图轮播
- **代码海报**：多语言语法高亮，发技术推文更有质感

> 零上传 · 零服务器 · 打开即用

---

## 为什么创作者都在用？
- **隐私安全**：所有图片处理 100% 在本地浏览器完成
- **极速工作流**：Ctrl+V 粘贴 → 自动美化 → 复制 PNG
- **一次买断**：告别每月几十块的订阅焦虑`,

  tips: `# 新手发图文必看：5个避坑清单
## 做好这些细节，完播率立涨

- ❌ **直接发长截图**：手机端字体小到看不清
- ✅ 改成 **3:4 分页卡片**，每页只讲一个重点
- ❌ **背景五颜六色**：视觉疲劳，显廉价
- ✅ 固定使用 1-2 套高级渐变或备忘录风格

---

## 提高私信与转化的 3 个秘诀
- 封面左上角用 **醒目色块** 标注核心收益
- 关键数字加粗：**0成本 / 5分钟 / 3倍效率**
- 尾页给出清晰行动指令：**点赞收藏 + 评论区领取模板**`,
};

export const DEFAULT_CODE = `// Offline ECDSA P-256 license verification (0 server cost!)
export async function verifyLicense(token, publicJwk) {
  const [prefix, payloadB64, sigB64] = token.trim().split(".");
  if (prefix !== "SC1" || !payloadB64 || !sigB64) {
    return { valid: false };
  }

  const key = await crypto.subtle.importKey(
    "jwk",
    publicJwk,
    { name: "ECDSA", namedCurve: "P-256" },
    false,
    ["verify"]
  );

  const ok = await crypto.subtle.verify(
    { name: "ECDSA", hash: "SHA-256" },
    key,
    base64UrlDecode(sigB64),
    new TextEncoder().encode(\`SC1.\${payloadB64}\`)
  );

  return { valid: ok, payload: ok ? decodeJson(payloadB64) : null };
}`;

const CODE_THEMES = {
  "tokyo-night": {
    bg: "#1a1b26", header: "#16161e", text: "#c0caf5", muted: "#565f89",
    kw: "#bb9af7", str: "#9ece6a", num: "#ff9e64", fn: "#7aa2f7", op: "#7dcfff",
  },
  dracula: {
    bg: "#282a36", header: "#21222c", text: "#f8f8f2", muted: "#6272a4",
    kw: "#ff79c6", str: "#f1fa8c", num: "#bd93f9", fn: "#50fa7b", op: "#8be9fd",
  },
  "github-dark": {
    bg: "#0d1117", header: "#161b22", text: "#c9d1d9", muted: "#8b949e",
    kw: "#ff7b72", str: "#a5d6ff", num: "#79c0ff", fn: "#d2a8ff", op: "#79c0ff",
  },
  "one-light": {
    bg: "#fafafa", header: "#eaeaec", text: "#383a42", muted: "#a0a1a7",
    kw: "#a626a4", str: "#50a14f", num: "#986801", fn: "#4078f2", op: "#0184bc",
  },
};

const CAROUSEL_THEMES = {
  "aurora-glass": {
    cardBg: "rgba(255,255,255,0.88)", border: "rgba(255,255,255,0.7)",
    title: "#0f172a", sub: "#475569", body: "#1e293b", accent: "#6366f1",
    quoteBg: "rgba(99,102,241,0.10)", quoteText: "#312e81", footer: "#64748b",
  },
  "apple-notes": {
    cardBg: "#fefcf6", border: "rgba(180,160,120,0.28)",
    title: "#1c1917", sub: "#78716c", body: "#292524", accent: "#d97706",
    quoteBg: "rgba(217,119,6,0.10)", quoteText: "#92400e", footer: "#a8a29e",
  },
  "swiss-grid": {
    cardBg: "#ffffff", border: "#0f172a",
    title: "#09090b", sub: "#52525b", body: "#18181b", accent: "#ef4444",
    quoteBg: "#f4f4f5", quoteText: "#09090b", footer: "#71717a",
  },
  "bold-impact": {
    cardBg: "#111827", border: "rgba(251,191,36,0.45)",
    title: "#fbbf24", sub: "#e5e7eb", body: "#f9fafb", accent: "#fbbf24",
    quoteBg: "rgba(251,191,36,0.14)", quoteText: "#fde68a", footer: "#9ca3af",
  },
  "cyber-dark": {
    cardBg: "rgba(13,17,28,0.92)", border: "rgba(56,189,248,0.35)",
    title: "#f8fafc", sub: "#38bdf8", body: "#cbd5e1", accent: "#ec4899",
    quoteBg: "rgba(236,72,153,0.14)", quoteText: "#fbcfe8", footer: "#64748b",
  },
  "warm-editorial": {
    cardBg: "#f8f1e7", border: "rgba(120,80,50,0.2)",
    title: "#3b2314", sub: "#7c5c43", body: "#432818", accent: "#b45309",
    quoteBg: "rgba(180,83,9,0.09)", quoteText: "#78350f", footer: "#8c6d53",
  },
};

function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

let cachedGrainCanvas = null;
function getGrainPattern(ctx) {
  if (!cachedGrainCanvas) {
    cachedGrainCanvas = document.createElement("canvas");
    cachedGrainCanvas.width = 160;
    cachedGrainCanvas.height = 160;
    const gctx = cachedGrainCanvas.getContext("2d");
    const img = gctx.createImageData(160, 160);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() > 0.5 ? 255 : 0;
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = Math.floor(Math.random() * 14);
    }
    gctx.putImageData(img, 0, 0);
  }
  return ctx.createPattern(cachedGrainCanvas, "repeat");
}

function drawBackground(ctx, w, h, bgId, useGrain) {
  const bg = BACKGROUNDS.find((b) => b.id === bgId) || BACKGROUNDS[0];
  if (bg.type === "solid") {
    ctx.fillStyle = bg.color;
    ctx.fillRect(0, 0, w, h);
  } else {
    const ang = ((bg.angle || 135) * Math.PI) / 180;
    const cx = w / 2, cy = h / 2;
    const diag = Math.hypot(w, h) / 2;
    const dx = Math.cos(ang) * diag, dy = Math.sin(ang) * diag;
    const grad = ctx.createLinearGradient(cx - dx, cy - dy, cx + dx, cy + dy);
    bg.colors.forEach((c, i) => grad.addColorStop(i / (bg.colors.length - 1), c));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle soft radial highlight for depth
    const rad = ctx.createRadialGradient(w * 0.2, h * 0.18, 0, w * 0.2, h * 0.18, w * 0.7);
    rad.addColorStop(0, "rgba(255,255,255,0.16)");
    rad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, w, h);
  }

  if (useGrain) {
    const pat = getGrainPattern(ctx);
    if (pat) {
      ctx.fillStyle = pat;
      ctx.fillRect(0, 0, w, h);
    }
  }
}

export function createDemoScreenshotCanvas() {
  const c = document.createElement("canvas");
  c.width = 960;
  c.height = 580;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#0f141e";
  ctx.fillRect(0, 0, c.width, c.height);

  // Subtle top bar
  ctx.fillStyle = "#141b27";
  ctx.fillRect(0, 0, c.width, 54);
  ctx.fillStyle = "rgba(255,255,255,0.06)";
  ctx.fillRect(0, 54, c.width, 1);

  ctx.fillStyle = "#f8fafc";
  ctx.font = "700 18px -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif";
  ctx.fillText("Revenue Analytics · 实时变现看板", 28, 34);

  // Status pill
  roundRectPath(ctx, 790, 14, 142, 26, 13);
  ctx.fillStyle = "rgba(16,185,129,0.18)";
  ctx.fill();
  ctx.fillStyle = "#34d399";
  ctx.font = "600 12px -apple-system, sans-serif";
  ctx.fillText("●  Live · Zero Server", 808, 31);

  // 3 KPI cards
  const kpis = [
    { label: "本月净收入 (MRR)", value: "¥ 24,680", delta: "+142%", color: "#34d399" },
    { label: "Pro 终身激活数", value: "1,240", delta: "+38%", color: "#60a5fa" },
    { label: "服务器固定成本", value: "¥ 0.00", delta: "100% Margin", color: "#fbbf24" },
  ];
  kpis.forEach((k, i) => {
    const x = 28 + i * 308;
    roundRectPath(ctx, x, 78, 288, 120, 14);
    ctx.fillStyle = "#171f2e";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.07)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = "#94a3b8";
    ctx.font = "500 13px -apple-system, 'Microsoft YaHei', sans-serif";
    ctx.fillText(k.label, x + 20, 110);

    ctx.fillStyle = "#f8fafc";
    ctx.font = "800 32px -apple-system, sans-serif";
    ctx.fillText(k.value, x + 20, 152);

    ctx.fillStyle = k.color;
    ctx.font = "600 12.5px -apple-system, sans-serif";
    ctx.fillText(k.delta, x + 20, 179);
  });

  // Main chart card
  roundRectPath(ctx, 28, 222, 904, 326, 16);
  ctx.fillStyle = "#171f2e";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.07)";
  ctx.stroke();

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "700 15px -apple-system, 'Microsoft YaHei', sans-serif";
  ctx.fillText("自然流量与卡密成交趋势 (30 天)", 52, 258);

  // Grid lines
  for (let i = 0; i < 4; i++) {
    const gy = 300 + i * 56;
    ctx.strokeStyle = "rgba(255,255,255,0.05)";
    ctx.beginPath();
    ctx.moveTo(52, gy);
    ctx.lineTo(906, gy);
    ctx.stroke();
  }

  // Area chart
  const pts = [0.22, 0.28, 0.25, 0.38, 0.42, 0.36, 0.54, 0.62, 0.58, 0.75, 0.84, 0.92];
  const x0 = 56, xSpan = 846, yBase = 502, yH = 200;

  ctx.beginPath();
  pts.forEach((p, i) => {
    const px = x0 + (i / (pts.length - 1)) * xSpan;
    const py = yBase - p * yH;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.strokeStyle = "#818cf8";
  ctx.lineWidth = 3.5;
  ctx.lineJoin = "round";
  ctx.stroke();

  ctx.lineTo(x0 + xSpan, yBase);
  ctx.lineTo(x0, yBase);
  ctx.closePath();
  const areaGrad = ctx.createLinearGradient(0, yBase - yH, 0, yBase);
  areaGrad.addColorStop(0, "rgba(99,102,241,0.36)");
  areaGrad.addColorStop(1, "rgba(99,102,241,0.0)");
  ctx.fillStyle = areaGrad;
  ctx.fill();

  // Dots
  pts.forEach((p, i) => {
    const px = x0 + (i / (pts.length - 1)) * xSpan;
    const py = yBase - p * yH;
    ctx.beginPath();
    ctx.arc(px, py, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.strokeStyle = "#6366f1";
    ctx.lineWidth = 2.5;
    ctx.stroke();
  });

  // Footer note
  ctx.fillStyle = "#64748b";
  ctx.font = "500 12px -apple-system, 'Microsoft YaHei', sans-serif";
  ctx.fillText("示例看板 · 可直接 Ctrl+V 粘贴任意截图，或点击左侧“上传截图”替换为真实图片", 52, 530);

  return c;
}

function drawWindowHeader(ctx, x, y, w, headerH, frame, radius, urlText) {
  if (frame === "none" || frame === "glass") return 0;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + headerH, radius);
  ctx.lineTo(x + w, y + headerH);
  ctx.lineTo(x, y + headerH);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();

  if (frame === "macos-light") ctx.fillStyle = "#f1f5f9";
  else if (frame === "phone") ctx.fillStyle = "#0b0d12";
  else ctx.fillStyle = "#1c202a";
  ctx.fill();

  if (frame === "phone") {
    // Dynamic island pill
    const pillW = Math.min(110, w * 0.28);
    roundRectPath(ctx, x + (w - pillW) / 2, y + 10, pillW, 18, 9);
    ctx.fillStyle = "#1e293b";
    ctx.fill();
    ctx.restore();
    return headerH;
  }

  // Traffic lights
  const dotY = y + headerH / 2;
  ["#ff5f56", "#ffbd2e", "#27c93f"].forEach((col, i) => {
    ctx.beginPath();
    ctx.arc(x + 20 + i * 20, dotY, 6, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
  });

  if (frame === "browser-url") {
    const barX = x + 90;
    const barW = Math.max(120, w - 120);
    roundRectPath(ctx, barX, y + 8, barW, headerH - 16, 7);
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    ctx.fill();
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "500 12.5px -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(urlText || "snapcraft.studio", barX + barW / 2, dotY);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
  }

  ctx.fillStyle = frame === "macos-light" ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.06)";
  ctx.fillRect(x, y + headerH - 1, w, 1);
  ctx.restore();
  return headerH;
}

function drawWatermark(ctx, w, h, state) {
  if (state.isPro && state.hideWatermark && !state.customWatermark.trim()) return;

  const text = (state.isPro && state.customWatermark.trim())
    ? state.customWatermark.trim()
    : "Made with SnapCraft Studio";

  ctx.save();
  ctx.font = "600 13px -apple-system, 'Microsoft YaHei', sans-serif";
  const tw = ctx.measureText(text).width;
  const padX = 12, boxH = 26;
  const bx = w - tw - padX * 2 - 18;
  const by = h - boxH - 14;

  roundRectPath(ctx, bx, by, tw + padX * 2, boxH, 13);
  ctx.fillStyle = "rgba(10,12,18,0.52)";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.16)";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.textBaseline = "middle";
  ctx.fillText(text, bx + padX, by + boxH / 2 + 0.5);
  ctx.restore();
}

function drawAnnotations(ctx, annotations, tempCanvas) {
  annotations.forEach((ann) => {
    ctx.save();
    const color = ann.color || "#ff4d6d";

    if (ann.type === "mosaic" && tempCanvas) {
      const rx = Math.min(ann.x1, ann.x2);
      const ry = Math.min(ann.y1, ann.y2);
      const rw = Math.abs(ann.x2 - ann.x1);
      const rh = Math.abs(ann.y2 - ann.y1);
      if (rw > 4 && rh > 4) {
        const block = 12;
        const sw = Math.max(1, Math.floor(rw / block));
        const sh = Math.max(1, Math.floor(rh / block));
        const mini = document.createElement("canvas");
        mini.width = sw;
        mini.height = sh;
        const mctx = mini.getContext("2d");
        mctx.drawImage(tempCanvas, rx, ry, rw, rh, 0, 0, sw, sh);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(mini, 0, 0, sw, sh, rx, ry, rw, rh);
        ctx.strokeStyle = "rgba(255,255,255,0.35)";
        ctx.lineWidth = 1;
        ctx.strokeRect(rx, ry, rw, rh);
      }
    } else if (ann.type === "box") {
      const rx = Math.min(ann.x1, ann.x2);
      const ry = Math.min(ann.y1, ann.y2);
      const rw = Math.abs(ann.x2 - ann.x1);
      const rh = Math.abs(ann.y2 - ann.y1);
      if (rw > 4 && rh > 4) {
        roundRectPath(ctx, rx, ry, rw, rh, 8);
        ctx.fillStyle = color + "22";
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = 4;
        ctx.stroke();
      }
    } else if (ann.type === "arrow") {
      const dx = ann.x2 - ann.x1;
      const dy = ann.y2 - ann.y1;
      const len = Math.hypot(dx, dy);
      if (len > 8) {
        const head = 18;
        const ang = Math.atan2(dy, dx);
        ctx.strokeStyle = color;
        ctx.fillStyle = color;
        ctx.lineWidth = 5;
        ctx.lineCap = "round";
        ctx.shadowColor = "rgba(0,0,0,0.45)";
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.moveTo(ann.x1, ann.y1);
        ctx.lineTo(ann.x2 - Math.cos(ang) * 10, ann.y2 - Math.sin(ang) * 10);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(ann.x2, ann.y2);
        ctx.lineTo(ann.x2 - head * Math.cos(ang - Math.PI / 6), ann.y2 - head * Math.sin(ang - Math.PI / 6));
        ctx.lineTo(ann.x2 - head * Math.cos(ang + Math.PI / 6), ann.y2 - head * Math.sin(ang + Math.PI / 6));
        ctx.closePath();
        ctx.fill();
      }
    } else if (ann.type === "step") {
      ctx.shadowColor = "rgba(0,0,0,0.45)";
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(ann.x1, ann.y1, 18, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#fff";
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#fff";
      ctx.font = "800 18px -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(ann.num || 1), ann.x1, ann.y1 + 1);
    } else if (ann.type === "text" && ann.text) {
      ctx.font = "700 16px -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif";
      const tw = ctx.measureText(ann.text).width;
      const px = 12, py = 7;
      ctx.shadowColor = "rgba(0,0,0,0.45)";
      ctx.shadowBlur = 12;
      roundRectPath(ctx, ann.x1 - tw / 2 - px, ann.y1 - 15 - py / 2, tw + px * 2, 30 + py, 10);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#fff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(ann.text, ann.x1, ann.y1);
    }
    ctx.restore();
  });
}

function getRatioDimensions(ratio, contentW, contentH, pad) {
  let w = contentW + pad * 2;
  let h = contentH + pad * 2;
  if (ratio === "auto") return { w: Math.round(w), h: Math.round(h) };

  const map = { "3:4": 0.75, "16:9": 16 / 9, "1:1": 1, "4:3": 4 / 3 };
  const target = map[ratio] || w / h;
  if (w / h > target) {
    h = w / target;
  } else {
    w = h * target;
  }
  return { w: Math.round(w), h: Math.round(h) };
}

function renderScreenshot(canvas, state, scale) {
  const img = state.sourceImage;
  const srcW = img.naturalWidth || img.width || 960;
  const srcH = img.naturalHeight || img.height || 580;

  // Normalize working width around ~960px for consistent UI proportions
  const maxWorkW = 1080;
  const fit = Math.min(1, maxWorkW / srcW);
  const drawW = Math.round(srcW * fit);
  const drawH = Math.round(srcH * fit);

  const headerH = (state.frame === "none" || state.frame === "glass") ? 0 : (state.frame === "phone" ? 38 : 38);
  const glassPad = state.frame === "glass" ? 12 : 0;
  const winW = drawW + glassPad * 2;
  const winH = drawH + headerH + glassPad * 2;

  const { w, h } = getRatioDimensions(state.aspectRatio, winW, winH, state.padding);
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);

  const ctx = canvas.getContext("2d");
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  drawBackground(ctx, w, h, state.bgId, state.grain);

  const wx = (w - winW) / 2;
  const wy = (h - winH) / 2;

  // Optional 3D subtle horizontal shear/skew effect
  ctx.save();
  if (state.tilt !== 0) {
    const cx = w / 2, cy = h / 2;
    ctx.translate(cx, cy);
    ctx.transform(1, state.tilt * 0.004, state.tilt * -0.0025, 1, 0, 0);
    ctx.translate(-cx, -cy);
  }

  // Multi-layer shadow
  if (state.shadow > 0) {
    ctx.save();
    ctx.shadowColor = `rgba(0,0,0,${0.18 + (state.shadow / 100) * 0.45})`;
    ctx.shadowBlur = (state.shadow / 100) * 78;
    ctx.shadowOffsetY = (state.shadow / 100) * 28;
    roundRectPath(ctx, wx, wy, winW, winH, state.radius);
    ctx.fillStyle = state.frame === "glass" ? "rgba(255,255,255,0.22)" : "#0f172a";
    ctx.fill();
    ctx.restore();
  }

  // Glass outer bevel frame
  if (state.frame === "glass") {
    roundRectPath(ctx, wx, wy, winW, winH, state.radius + 6);
    ctx.fillStyle = "rgba(255,255,255,0.22)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.48)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // Clip window contents
  ctx.save();
  roundRectPath(ctx, wx + glassPad, wy + glassPad, drawW, drawH + headerH, state.radius);
  ctx.clip();

  const innerX = wx + glassPad;
  const innerY = wy + glassPad;
  if (headerH > 0) {
    drawWindowHeader(ctx, innerX, innerY, drawW, headerH, state.frame, state.radius, state.browserUrl);
  }
  ctx.drawImage(img, innerX, innerY + headerH, drawW, drawH);
  ctx.restore();

  // Crisp subtle border around screenshot window
  roundRectPath(ctx, wx + glassPad, wy + glassPad, drawW, drawH + headerH, state.radius);
  ctx.strokeStyle = state.frame === "phone" ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.16)";
  ctx.lineWidth = state.frame === "phone" ? 5 : 1;
  ctx.stroke();

  ctx.restore();

  // Snapshot underlying pixels for mosaic redaction before annotations
  let mosaicSource = null;
  if (state.annotations.some((a) => a.type === "mosaic")) {
    mosaicSource = document.createElement("canvas");
    mosaicSource.width = w;
    mosaicSource.height = h;
    mosaicSource.getContext("2d").drawImage(canvas, 0, 0, canvas.width, canvas.height, 0, 0, w, h);
  }

  drawAnnotations(ctx, state.annotations, mosaicSource);
  drawWatermark(ctx, w, h, state);
  return { logicalW: w, logicalH: h };
}

// Wrap text supporting BOTH CJK character breaks and Latin word breaks
function wrapMixedText(ctx, text, maxWidth) {
  const lines = [];
  let line = "";
  const tokens = text.match(/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]|[^\u4e00-\u9fff\u3000-\u303f\uff00-\uffef\s]+|\s+/g) || [];
  for (const tok of tokens) {
    const test = line + tok;
    if (ctx.measureText(test).width > maxWidth && line.trim().length > 0) {
      lines.push(line.trimEnd());
      line = tok.trimStart();
    } else {
      line = test;
    }
  }
  if (line.trim().length > 0) lines.push(line.trimEnd());
  return lines.length ? lines : [""];
}

export function splitCarouselSlides(rawText) {
  return String(rawText || "")
    .split(/\n-{3,}\n/g)
    .map((s) => s.trim())
    .filter(Boolean);
}

function renderCarousel(canvas, state, scale, slideIndexOverride) {
  const slides = splitCarouselSlides(state.carouselText);
  const idx = Math.max(0, Math.min(slides.length - 1, slideIndexOverride ?? state.activeSlide));
  const slideMd = slides[idx] || "# Empty Slide";
  const theme = CAROUSEL_THEMES[state.carouselTheme] || CAROUSEL_THEMES["aurora-glass"];

  const w = 900, h = 1200; // Xiaohongshu 3:4 golden ratio
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);

  const ctx = canvas.getContext("2d");
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  drawBackground(ctx, w, h, state.bgId, state.grain);

  // Inner card surface
  const pad = 54;
  const cx = pad, cy = pad, cw = w - pad * 2, ch = h - pad * 2;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.3)";
  ctx.shadowBlur = 46;
  ctx.shadowOffsetY = 18;
  roundRectPath(ctx, cx, cy, cw, ch, 32);
  ctx.fillStyle = theme.cardBg;
  ctx.fill();
  ctx.restore();

  roundRectPath(ctx, cx, cy, cw, ch, 32);
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = state.carouselTheme === "swiss-grid" ? 3 : 1.5;
  ctx.stroke();

  // Top meta bar
  const tx = cx + 54;
  const maxTextW = cw - 108;
  let y = cy + 68;

  ctx.fillStyle = theme.accent;
  roundRectPath(ctx, tx, y - 16, 12, 26, 4);
  ctx.fill();

  ctx.fillStyle = theme.sub;
  ctx.font = "700 22px -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif";
  ctx.fillText(state.cardAuthor || "@SnapCraft Studio", tx + 24, y + 5);

  ctx.textAlign = "right";
  ctx.fillStyle = theme.accent;
  ctx.font = "800 26px ui-monospace, monospace";
  ctx.fillText(`${String(idx + 1).padStart(2, "0")} / ${String(Math.max(1, slides.length)).padStart(2, "0")}`, cx + cw - 54, y + 6);
  ctx.textAlign = "left";

  // Divider line
  y += 38;
  ctx.fillStyle = "rgba(125,125,125,0.2)";
  ctx.fillRect(tx, y, maxTextW, 1.5);
  y += 48;

  // Render markdown blocks
  const rawLines = slideMd.split("\n");
  for (const rawLine of rawLines) {
    const trimmed = rawLine.trim();
    if (!trimmed) { y += 18; continue; }

    if (trimmed.startsWith("# ")) {
      const txt = trimmed.slice(2).replace(/\*\*/g, "");
      ctx.fillStyle = theme.title;
      ctx.font = "900 58px -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif";
      const lines = wrapMixedText(ctx, txt, maxTextW);
      for (const l of lines) {
        ctx.fillText(l, tx, y + 48);
        y += 74;
      }
      y += 14;
    } else if (trimmed.startsWith("## ")) {
      const txt = trimmed.slice(3).replace(/\*\*/g, "");
      ctx.fillStyle = theme.accent;
      ctx.font = "800 38px -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif";
      const lines = wrapMixedText(ctx, txt, maxTextW);
      for (const l of lines) {
        ctx.fillText(l, tx, y + 32);
        y += 52;
      }
      y += 16;
    } else if (trimmed.startsWith("> ")) {
      const txt = trimmed.slice(2).replace(/\*\*/g, "");
      ctx.font = "700 28px -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif";
      const lines = wrapMixedText(ctx, txt, maxTextW - 44);
      const boxH = lines.length * 44 + 34;
      roundRectPath(ctx, tx, y, maxTextW, boxH, 16);
      ctx.fillStyle = theme.quoteBg;
      ctx.fill();
      ctx.fillStyle = theme.accent;
      ctx.fillRect(tx, y + 10, 6, boxH - 20);
      ctx.fillStyle = theme.quoteText;
      lines.forEach((l, li) => ctx.fillText(l, tx + 24, y + 44 + li * 44));
      y += boxH + 26;
    } else if (trimmed.startsWith("- ")) {
      const txt = trimmed.slice(2).replace(/\*\*/g, "").replace(/`/g, "");
      ctx.font = "600 30px -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif";
      const lines = wrapMixedText(ctx, txt, maxTextW - 36);
      ctx.fillStyle = theme.accent;
      ctx.beginPath();
      ctx.arc(tx + 10, y + 26, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = theme.body;
      lines.forEach((l, li) => {
        ctx.fillText(l, tx + 32, y + 36 + li * 48);
      });
      y += lines.length * 48 + 22;
    } else {
      const txt = trimmed.replace(/\*\*/g, "").replace(/`/g, "");
      ctx.fillStyle = theme.body;
      ctx.font = "700 30px -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif";
      const lines = wrapMixedText(ctx, txt, maxTextW);
      lines.forEach((l) => {
        ctx.fillText(l, tx, y + 34);
        y += 48;
      });
      y += 14;
    }

    if (y > cy + ch - 110) break;
  }

  // Bottom progress bar
  const footY = cy + ch - 60;
  ctx.fillStyle = theme.footer;
  ctx.font = "600 20px -apple-system, 'PingFang SC', 'Microsoft YaHei', sans-serif";
  ctx.fillText(idx < slides.length - 1 ? "左滑看下一页 →" : "点赞 · 收藏 · 持续更新", tx, footY);

  const dotsCount = Math.max(1, slides.length);
  for (let i = 0; i < dotsCount; i++) {
    const active = i === idx;
    const dw = active ? 28 : 10;
    const dx = cx + cw - 54 - (dotsCount - i) * 20 - (active ? 14 : 0);
    roundRectPath(ctx, dx, footY - 12, dw, 10, 5);
    ctx.fillStyle = active ? theme.accent : "rgba(125,125,125,0.32)";
    ctx.fill();
  }

  drawWatermark(ctx, w, h, state);
  return { logicalW: w, logicalH: h };
}

function tokenizeLine(line, theme) {
  const tokens = [];
  const regex = /(\/\/.*|#.*)|("(?:\\.|[^"])*"|'(?:\\.|[^'])*'|`(?:\\.|[^`])*`)|\b(const|let|var|function|return|if|else|for|while|async|await|export|import|from|def|class|try|catch|true|false|null|undefined|SELECT|FROM|WHERE|INSERT|UPDATE)\b|\b(\d+(?:\.\d+)?)\b|([A-Za-z_]\w*)(?=\s*\()/g;
  let last = 0;
  let m;
  while ((m = regex.exec(line)) !== null) {
    if (m.index > last) tokens.push({ text: line.slice(last, m.index), color: theme.text });
    if (m[1]) tokens.push({ text: m[1], color: theme.muted });
    else if (m[2]) tokens.push({ text: m[2], color: theme.str });
    else if (m[3]) tokens.push({ text: m[3], color: theme.kw });
    else if (m[4]) tokens.push({ text: m[4], color: theme.num });
    else if (m[5]) tokens.push({ text: m[5], color: theme.fn });
    last = regex.lastIndex;
  }
  if (last < line.length) tokens.push({ text: line.slice(last), color: theme.text });
  return tokens;
}

function renderCode(canvas, state, scale) {
  const theme = CODE_THEMES[state.codeTheme] || CODE_THEMES["tokyo-night"];
  const lines = String(state.codeText || "").split("\n");
  const fontSize = 16;
  const lineH = 26;
  const headerH = 44;
  const codePadX = 28, codePadY = 22;

  const probe = canvas.getContext("2d");
  probe.font = `500 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
  let maxLineW = 480;
  lines.forEach((l) => {
    const mw = probe.measureText(l).width;
    if (mw > maxLineW) maxLineW = mw;
  });

  const numColW = state.showLineNumbers ? 44 : 0;
  const winW = Math.min(1080, Math.round(maxLineW + numColW + codePadX * 2 + 24));
  const winH = Math.round(headerH + codePadY * 2 + lines.length * lineH);
  const w = winW + 140;
  const h = winH + 140;

  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);

  const ctx = canvas.getContext("2d");
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  drawBackground(ctx, w, h, state.bgId, state.grain);

  const wx = 70, wy = 70;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.48)";
  ctx.shadowBlur = 54;
  ctx.shadowOffsetY = 22;
  roundRectPath(ctx, wx, wy, winW, winH, 16);
  ctx.fillStyle = theme.bg;
  ctx.fill();
  ctx.restore();

  ctx.save();
  roundRectPath(ctx, wx, wy, winW, winH, 16);
  ctx.clip();

  // Header
  ctx.fillStyle = theme.header;
  ctx.fillRect(wx, wy, winW, headerH);
  ["#ff5f56", "#ffbd2e", "#27c93f"].forEach((col, i) => {
    ctx.beginPath();
    ctx.arc(wx + 22 + i * 20, wy + headerH / 2, 6, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
  });

  ctx.fillStyle = theme.muted;
  ctx.font = "600 13px -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(state.codeFilename || "snippet.js", wx + winW / 2, wy + headerH / 2);
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  // Code lines
  ctx.font = `500 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
  lines.forEach((line, i) => {
    const ly = wy + headerH + codePadY + (i + 1) * lineH - 6;
    if (state.showLineNumbers) {
      ctx.fillStyle = theme.muted;
      ctx.textAlign = "right";
      ctx.fillText(String(i + 1), wx + codePadX + 24, ly);
      ctx.textAlign = "left";
    }
    let curX = wx + codePadX + numColW;
    for (const tok of tokenizeLine(line, theme)) {
      ctx.fillStyle = tok.color;
      ctx.fillText(tok.text, curX, ly);
      curX += ctx.measureText(tok.text).width;
    }
  });
  ctx.restore();

  roundRectPath(ctx, wx, wy, winW, winH, 16);
  ctx.strokeStyle = "rgba(255,255,255,0.14)";
  ctx.lineWidth = 1;
  ctx.stroke();

  drawWatermark(ctx, w, h, state);
  return { logicalW: w, logicalH: h };
}

export function renderStudio(canvas, state, options = {}) {
  const scale = options.scale || 1;
  if (state.mode === "carousel") {
    return renderCarousel(canvas, state, scale, options.slideIndex);
  }
  if (state.mode === "code") {
    return renderCode(canvas, state, scale);
  }
  return renderScreenshot(canvas, state, scale);
}
