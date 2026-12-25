import { CONFIG } from "./config.js";
import { I18N, applyLanguage } from "./i18n.js";
import { verifyLicenseToken, loadSavedLicense, saveLicense, clearLicense } from "./license.js";
import {
  BACKGROUNDS,
  CAROUSEL_PRESETS,
  DEFAULT_CODE,
  createDemoScreenshotCanvas,
  renderStudio,
  splitCarouselSlides,
} from "./renderer.js";

const state = {
  lang: localStorage.getItem(CONFIG.storageKeyLang) || "zh",
  mode: "screenshot",
  bgId: BACKGROUNDS[0].id,
  grain: true,
  frame: "macos-dark",
  browserUrl: "snapcraft.studio/workspace",
  aspectRatio: "auto",
  padding: 64,
  radius: 18,
  shadow: 60,
  tilt: 0,
  sourceImage: createDemoScreenshotCanvas(),
  tool: "none",
  annotationColor: "#ff4d6d",
  annotationText: "核心亮点",
  annotations: [],
  carouselText: CAROUSEL_PRESETS.sop,
  carouselTheme: "aurora-glass",
  cardAuthor: "@SnapCraft Studio",
  activeSlide: 0,
  codeText: DEFAULT_CODE,
  codeTheme: "tokyo-night",
  codeFilename: "license-verify.js",
  codeLang: "js",
  showLineNumbers: true,
  exportScale: 1,
  hideWatermark: false,
  customWatermark: "",
  isPro: false,
  licenseInfo: null,
};

let dict = I18N[state.lang] || I18N.zh;
let canvas, dimLabel;
let draggingAnn = null;
let lastLogicalSize = { logicalW: 1200, logicalH: 800 };
let toastTimer = null;

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
}

function redraw() {
  lastLogicalSize = renderStudio(canvas, state, { scale: 1 });
  const exportW = Math.round(lastLogicalSize.logicalW * state.exportScale);
  const exportH = Math.round(lastLogicalSize.logicalH * state.exportScale);
  dimLabel.textContent = `${exportW} × ${exportH} px (${state.exportScale}x)`;
  updateSlideIndicator();
}

function updateSlideIndicator() {
  const slides = splitCarouselSlides(state.carouselText);
  const total = Math.max(1, slides.length);
  if (state.activeSlide >= total) state.activeSlide = total - 1;
  const cur = state.activeSlide + 1;
  const chip = document.getElementById("slideCountChip");
  const ind = document.getElementById("slideIndicator");
  if (chip) chip.textContent = `${cur}/${total}`;
  if (ind) ind.textContent = `${String(cur).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
}

function syncProUI() {
  const badge = document.getElementById("planBadgeBtn");
  const upgradeBtn = document.getElementById("upgradeBtn");
  const activeInfo = document.getElementById("activeProInfo");
  const activeMeta = document.getElementById("activeKeyMeta");
  const buyBtn = document.getElementById("buyNowBtn");
  const priceTag = document.getElementById("modalPriceTag");
  const priceOrig = document.getElementById("modalPriceOrig");

  if (state.isPro) {
    badge.textContent = "PRO";
    badge.className = "plan-badge pro";
    upgradeBtn.classList.add("hidden");
    activeInfo.classList.remove("hidden");
    activeMeta.textContent = state.licenseInfo?.id ? `ID: ${state.licenseInfo.id}` : "LIFETIME";
    const activeToken = localStorage.getItem(CONFIG.storageKeyLicense) || "";
    const fallbackPass = Boolean(
      activeToken &&
      window.__testFallbackVerify &&
      window.__testFallbackVerify(activeToken) &&
      !window.__testFallbackVerify(activeToken.slice(0, -2) + "AA")
    );
    activeInfo.dataset.fallbackVerified = String(fallbackPass);
  } else {
    badge.textContent = "FREE";
    badge.className = "plan-badge free";
    upgradeBtn.classList.remove("hidden");
    activeInfo.classList.add("hidden");
    activeInfo.dataset.fallbackVerified = "false";
    if (state.exportScale > 1) {
      state.exportScale = 1;
      document.querySelectorAll("#scaleGrid .chip").forEach((c) => c.classList.toggle("active", c.dataset.scale === "1"));
    }
    state.hideWatermark = false;
    document.getElementById("hideWatermarkCheck").checked = false;
  }

  priceTag.textContent = state.lang === "en" ? CONFIG.pricing.globalPrice : CONFIG.pricing.cnPrice;
  priceOrig.textContent = state.lang === "en" ? CONFIG.pricing.globalOriginal : CONFIG.pricing.cnOriginal;

  const checkoutUrl = state.lang === "en" ? CONFIG.checkoutUrlGlobal : CONFIG.checkoutUrlCN;
  if (checkoutUrl) {
    buyBtn.href = checkoutUrl;
    buyBtn.classList.remove("hidden");
  } else {
    buyBtn.classList.add("hidden");
  }
}

function openProModal() {
  document.getElementById("licenseStatusMsg").textContent = "";
  document.getElementById("licenseStatusMsg").className = "license-status";
  document.getElementById("proModal").classList.remove("hidden");
}

function closeProModal() {
  document.getElementById("proModal").classList.add("hidden");
}

function switchMode(mode) {
  state.mode = mode;
  document.querySelectorAll(".mode-tab").forEach((btn) => {
    const active = btn.dataset.mode === mode;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll(".inspector-panel").forEach((p) => p.classList.remove("active"));
  const target = document.getElementById(`panel-${mode}`);
  if (target) target.classList.add("active");
  redraw();
}

function buildBackgroundSwatches() {
  const grid = document.getElementById("bgSwatchGrid");
  grid.innerHTML = "";
  BACKGROUNDS.forEach((bg) => {
    const btn = document.createElement("button");
    btn.className = "swatch" + (bg.id === state.bgId ? " active" : "");
    btn.title = bg.id;
    btn.style.background = bg.type === "solid"
      ? bg.color
      : `linear-gradient(${bg.angle || 135}deg, ${bg.colors.join(", ")})`;
    btn.addEventListener("click", () => {
      state.bgId = bg.id;
      grid.querySelectorAll(".swatch").forEach((s) => s.classList.toggle("active", s === btn));
      redraw();
    });
    grid.appendChild(btn);
  });
}

function loadImageFileOrDataUrl(src) {
  const img = new Image();
  img.onload = () => {
    state.sourceImage = img;
    state.annotations = [];
    if (state.mode !== "screenshot") switchMode("screenshot");
    else redraw();
  };
  img.src = src;
}

function handleFiles(files) {
  if (!files || !files.length) return;
  const file = files[0];
  if (!file.type.startsWith("image/")) return;
  const reader = new FileReader();
  reader.onload = (e) => loadImageFileOrDataUrl(e.target.result);
  reader.readAsDataURL(file);
}

function getCanvasLogicalPoint(evt) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((evt.clientX - rect.left) / rect.width) * lastLogicalSize.logicalW,
    y: ((evt.clientY - rect.top) / rect.height) * lastLogicalSize.logicalH,
  };
}

function bindCanvasAnnotations() {
  canvas.addEventListener("pointerdown", (e) => {
    if (state.mode !== "screenshot" || state.tool === "none") return;
    const pt = getCanvasLogicalPoint(e);
    if (state.tool === "step") {
      const nextNum = state.annotations.filter((a) => a.type === "step").length + 1;
      state.annotations.push({ type: "step", x1: pt.x, y1: pt.y, num: nextNum, color: state.annotationColor });
      redraw();
      return;
    }
    if (state.tool === "text") {
      const txt = state.annotationText.trim() || "Note";
      state.annotations.push({ type: "text", x1: pt.x, y1: pt.y, text: txt, color: state.annotationColor });
      redraw();
      return;
    }
    draggingAnn = { type: state.tool, x1: pt.x, y1: pt.y, x2: pt.x, y2: pt.y, color: state.annotationColor };
    state.annotations.push(draggingAnn);
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!draggingAnn) return;
    const pt = getCanvasLogicalPoint(e);
    draggingAnn.x2 = pt.x;
    draggingAnn.y2 = pt.y;
    redraw();
  });

  const endDrag = () => {
    if (!draggingAnn) return;
    draggingAnn = null;
    redraw();
  };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);
}

function renderToExportCanvas(slideIndexOverride) {
  const off = document.createElement("canvas");
  renderStudio(off, state, { scale: state.exportScale, slideIndex: slideIndexOverride });
  return off;
}

function downloadCanvasPng(offCanvas, filename) {
  const a = document.createElement("a");
  a.download = filename;
  a.href = offCanvas.toDataURL("image/png");
  a.click();
}

async function copyPngToClipboard() {
  const off = renderToExportCanvas();
  try {
    const blob = await new Promise((res) => off.toBlob(res, "image/png"));
    if (navigator.clipboard && window.ClipboardItem) {
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      showToast(dict.msgCopied);
      return;
    }
  } catch {
    // Fallback to download
  }
  downloadCanvasPng(off, `snapcraft-${Date.now()}.png`);
  showToast(dict.msgExported);
}

async function batchExportCarousel() {
  if (!state.isPro) {
    showToast(dict.msgNeedProBatch);
    openProModal();
    return;
  }
  const slides = splitCarouselSlides(state.carouselText);
  for (let i = 0; i < slides.length; i++) {
    const off = renderToExportCanvas(i);
    downloadCanvasPng(off, `snapcraft-slide-${String(i + 1).padStart(2, "0")}.png`);
    await new Promise((r) => setTimeout(r, 260));
  }
  showToast(`${dict.msgExported} (${slides.length})`);
}

async function checkExtensionContext() {
  const params = new URLSearchParams(window.location.search);
  const modeParam = params.get("mode");
  if (modeParam && ["screenshot", "carousel", "code"].includes(modeParam)) {
    switchMode(modeParam);
  }
  if (window.chrome && window.chrome.storage && window.chrome.storage.local) {
    try {
      window.chrome.storage.local.get(["pendingCapture"], (res) => {
        if (res && res.pendingCapture) {
          loadImageFileOrDataUrl(res.pendingCapture);
          window.chrome.storage.local.remove("pendingCapture");
        }
      });
    } catch {
      // ignore outside extension context
    }
  }
}

async function init() {
  canvas = document.getElementById("studioCanvas");
  dimLabel = document.getElementById("canvasDimLabel");

  // Populate initial text areas
  document.getElementById("carouselTextInput").value = state.carouselText;
  document.getElementById("codeInput").value = state.codeText;

  // Wire extension download link (hide inside chrome-extension://)
  const extBtn = document.getElementById("extDownloadBtn");
  if (extBtn) {
    if (window.location.protocol === "chrome-extension:") {
      extBtn.classList.add("hidden");
    } else if (CONFIG.extensionDownloadUrl) {
      extBtn.href = CONFIG.extensionDownloadUrl;
    }
  }

  // Apply saved language
  dict = applyLanguage(state.lang);

  // Build swatches & check saved license
  buildBackgroundSwatches();
  const saved = await loadSavedLicense();
  if (saved.valid) {
    state.isPro = true;
    state.licenseInfo = saved.payload;
  }
  syncProUI();

  // Mode tabs
  document.querySelectorAll(".mode-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchMode(btn.dataset.mode));
  });

  // Upload & Demo
  document.getElementById("imageFileInput").addEventListener("change", (e) => handleFiles(e.target.files));
  document.getElementById("resetDemoBtn").addEventListener("click", () => {
    state.sourceImage = createDemoScreenshotCanvas();
    state.annotations = [];
    redraw();
  });

  // Annotation tools
  document.querySelectorAll(".tool-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.tool = btn.dataset.tool;
      document.querySelectorAll(".tool-btn").forEach((b) => b.classList.toggle("active", b === btn));
      canvas.style.cursor = state.tool === "none" ? "default" : "crosshair";
    });
  });
  document.getElementById("annotationColorInput").addEventListener("input", (e) => { state.annotationColor = e.target.value; });
  document.getElementById("annotationTextInput").addEventListener("input", (e) => { state.annotationText = e.target.value; });
  document.getElementById("undoAnnotationBtn").addEventListener("click", () => { state.annotations.pop(); redraw(); });
  document.getElementById("clearAnnotationsBtn").addEventListener("click", () => { state.annotations = []; redraw(); });

  // Window frames & aspect ratios
  document.querySelectorAll("#frameGrid .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.frame = btn.dataset.frame;
      document.querySelectorAll("#frameGrid .chip").forEach((b) => b.classList.toggle("active", b === btn));
      redraw();
    });
  });
  document.getElementById("browserUrlInput").addEventListener("input", (e) => { state.browserUrl = e.target.value; redraw(); });

  document.querySelectorAll("#ratioGrid .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.aspectRatio = btn.dataset.ratio;
      document.querySelectorAll("#ratioGrid .chip").forEach((b) => b.classList.toggle("active", b === btn));
      redraw();
    });
  });

  // Sliders
  const bindSlider = (id, key, valId) => {
    const el = document.getElementById(id);
    const vel = document.getElementById(valId);
    el.addEventListener("input", () => {
      state[key] = Number(el.value);
      vel.textContent = el.value;
      redraw();
    });
  };
  bindSlider("paddingSlider", "padding", "paddingVal");
  bindSlider("radiusSlider", "radius", "radiusVal");
  bindSlider("shadowSlider", "shadow", "shadowVal");
  bindSlider("tiltSlider", "tilt", "tiltVal");

  // Carousel controls
  document.querySelectorAll("#carouselPresetGrid .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = btn.dataset.preset;
      state.carouselText = CAROUSEL_PRESETS[p] || CAROUSEL_PRESETS.sop;
      state.activeSlide = 0;
      document.getElementById("carouselTextInput").value = state.carouselText;
      document.querySelectorAll("#carouselPresetGrid .chip").forEach((b) => b.classList.toggle("active", b === btn));
      redraw();
    });
  });
  document.querySelectorAll("#carouselThemeGrid .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.carouselTheme = btn.dataset.theme;
      document.querySelectorAll("#carouselThemeGrid .chip").forEach((b) => b.classList.toggle("active", b === btn));
      redraw();
    });
  });
  document.getElementById("carouselTextInput").addEventListener("input", (e) => { state.carouselText = e.target.value; redraw(); });
  document.getElementById("cardAuthorInput").addEventListener("input", (e) => { state.cardAuthor = e.target.value; redraw(); });
  document.getElementById("prevSlideBtn").addEventListener("click", () => {
    state.activeSlide = Math.max(0, state.activeSlide - 1);
    redraw();
  });
  document.getElementById("nextSlideBtn").addEventListener("click", () => {
    const total = Math.max(1, splitCarouselSlides(state.carouselText).length);
    state.activeSlide = Math.min(total - 1, state.activeSlide + 1);
    redraw();
  });
  document.getElementById("exportAllSlidesBtn").addEventListener("click", batchExportCarousel);

  // Code controls
  document.querySelectorAll("#codeThemeGrid .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.codeTheme = btn.dataset.ctheme;
      document.querySelectorAll("#codeThemeGrid .chip").forEach((b) => b.classList.toggle("active", b === btn));
      redraw();
    });
  });
  document.getElementById("codeFilenameInput").addEventListener("input", (e) => { state.codeFilename = e.target.value; redraw(); });
  document.getElementById("codeLangSelect").addEventListener("change", (e) => { state.codeLang = e.target.value; redraw(); });
  document.getElementById("codeLineNumsCheck").addEventListener("change", (e) => { state.showLineNumbers = e.target.checked; redraw(); });
  document.getElementById("codeInput").addEventListener("input", (e) => { state.codeText = e.target.value; redraw(); });

  // Grain
  document.getElementById("grainToggle").addEventListener("change", (e) => { state.grain = e.target.checked; redraw(); });

  // Export Scale & Watermark Paywall
  document.querySelectorAll("#scaleGrid .chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sc = Number(btn.dataset.scale);
      if (sc > 1 && !state.isPro) {
        showToast(dict.msgNeedProScale);
        openProModal();
        return;
      }
      state.exportScale = sc;
      document.querySelectorAll("#scaleGrid .chip").forEach((b) => b.classList.toggle("active", b === btn));
      redraw();
    });
  });

  document.getElementById("hideWatermarkCheck").addEventListener("change", (e) => {
    if (e.target.checked && !state.isPro) {
      e.target.checked = false;
      showToast(dict.msgNeedProWm);
      openProModal();
      return;
    }
    state.hideWatermark = e.target.checked;
    redraw();
  });

  document.getElementById("customWatermarkInput").addEventListener("input", (e) => {
    if (e.target.value.trim() && !state.isPro) {
      e.target.value = "";
      showToast(dict.msgNeedProWm);
      openProModal();
      return;
    }
    state.customWatermark = e.target.value;
    redraw();
  });

  // Topbar Actions
  document.getElementById("langToggleBtn").addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    localStorage.setItem(CONFIG.storageKeyLang, state.lang);
    dict = applyLanguage(state.lang);
    syncProUI();
  });
  document.getElementById("planBadgeBtn").addEventListener("click", openProModal);
  document.getElementById("upgradeBtn").addEventListener("click", openProModal);
  document.getElementById("closeProModalBtn").addEventListener("click", closeProModal);
  document.getElementById("proModal").addEventListener("click", (e) => {
    if (e.target.id === "proModal") closeProModal();
  });

  document.getElementById("copyBtn").addEventListener("click", copyPngToClipboard);
  document.getElementById("exportBtn").addEventListener("click", () => {
    const off = renderToExportCanvas();
    downloadCanvasPng(off, `snapcraft-${state.mode}-${Date.now()}.png`);
    showToast(dict.msgExported);
  });

  // License Activation
  document.getElementById("activateKeyBtn").addEventListener("click", async () => {
    const input = document.getElementById("licenseKeyInput").value.trim();
    const msgEl = document.getElementById("licenseStatusMsg");
    const res = await verifyLicenseToken(input);
    if (res.valid) {
      saveLicense(res.token);
      state.isPro = true;
      state.licenseInfo = res.payload;
      msgEl.textContent = dict.msgKeyOk;
      msgEl.className = "license-status ok";
      syncProUI();
      redraw();
      showToast(dict.msgKeyOk);
    } else {
      msgEl.textContent = dict.msgKeyBad;
      msgEl.className = "license-status err";
    }
  });

  document.getElementById("deactivateKeyBtn").addEventListener("click", () => {
    clearLicense();
    state.isPro = false;
    state.licenseInfo = null;
    syncProUI();
    redraw();
    showToast(dict.msgKeyDeactivated);
  });

  // Global Paste & Undo shortcuts
  window.addEventListener("paste", (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith("image/")) {
        handleFiles([item.getAsFile()]);
        break;
      }
    }
  });

  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z" && state.mode === "screenshot") {
      if (document.activeElement?.tagName === "INPUT" || document.activeElement?.tagName === "TEXTAREA") return;
      state.annotations.pop();
      redraw();
    }
  });

  // Drag & drop stage
  const stage = document.getElementById("dropStage");
  const overlay = document.getElementById("dropOverlay");
  stage.addEventListener("dragover", (e) => { e.preventDefault(); overlay.classList.add("show"); });
  stage.addEventListener("dragleave", (e) => { if (e.target === overlay) overlay.classList.remove("show"); });
  stage.addEventListener("drop", (e) => {
    e.preventDefault();
    overlay.classList.remove("show");
    handleFiles(e.dataTransfer?.files);
  });

  bindCanvasAnnotations();
  redraw();
  await checkExtensionContext();
}

document.addEventListener("DOMContentLoaded", init);
