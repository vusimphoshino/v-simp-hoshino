/* ==========================================================================
   Vũ Simp Hoshino — Liquid Glass × Blue Archive Interactive Motion Engine
   Pure Vanilla ES6 (Works via file:// AND http://localhost with zero deps)
   ========================================================================== */
(function () {
  "use strict";

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const WHEEL_DATA = [
    {
      id: "family",
      step: 1,
      name: "Gia đình",
      pct: 60,
      col: "#0284C7",
      track: "#E0F2FE",
      status: "Khá",
      badgeCls: "status-tag--mid",
      tagNote: "Mảnh 01 / 08",
      note: "Điểm tựa tinh thần ổn định — cần dành thêm thời gian kết nối.",
      explain: "Gia đình là điểm tựa tinh thần ổn định giúp em yên tâm học tập. Cần sắp xếp thêm thời gian trò chuyện và chia sẻ cùng người thân mỗi tuần.",
      tip: "Định hướng: Dành trọn bữa cơm cuối tuần & kết nối đều đặn.",
    },
    {
      id: "health",
      step: 2,
      name: "Sức khỏe",
      pct: 80,
      col: "#0D9488",
      track: "#CCFBF1",
      status: "Tốt",
      badgeCls: "status-tag--good",
      tagNote: "Mảnh 02 / 08",
      note: "Thể chất tốt — duy trì ngủ sớm trước 23h00.",
      explain: "Nền tảng thể chất đang ở mức tốt, đủ năng lượng cho lịch học và hoạt động dày. Chỉ cần bỏ thói quen thức khuya để giữ phong độ bền lâu.",
      tip: "Định hướng: Ngủ trước 23h00, rèn sức khỏe ≥ 30 phút/ngày.",
    },
    {
      id: "study",
      step: 3,
      name: "Học tập",
      pct: 70,
      col: "#00AEEF",
      track: "#E0F2FE",
      status: "Tốt",
      badgeCls: "status-tag--good",
      tagNote: "Mảnh 03 / 08",
      note: "Đang tăng tốc — mục tiêu Toán ≥ 7.0 & GPA ≥ 8.5.",
      explain: "Tiếp thu nhanh nhờ tính hay mò mẫm và đang tăng tốc rõ rệt sau KNM 101. Trọng tâm năm nay là đạt ít nhất 7 điểm Toán và nắm chắc nền tảng.",
      tip: "Định hướng: Không để bài tập sang ngày hôm sau (học 2h/ngày).",
    },
    {
      id: "money",
      step: 4,
      name: "Tiền bạc",
      pct: 85,
      col: "#F59E0B",
      track: "#FEF3C7",
      status: "Tốt • Cao nhất",
      badgeCls: "status-tag--good",
      tagNote: "Mảnh 04 / 08",
      note: "Điểm mạnh nổi bật: làm chủ dòng tiền & kiếm tiền.",
      explain: "Điểm mạnh nổi bật nhất: chủ động kiếm tiền và biết làm chủ dòng tiền từ sớm. Đây là đòn bẩy vững chắc cho mục tiêu mở doanh nghiệp sau 5 năm.",
      tip: "Định hướng: Tăng thu +10–15%/tháng & trích tiết kiệm ≥ 20–25%.",
    },
    {
      id: "friends",
      step: 5,
      name: "Bạn bè",
      pct: 75,
      col: "#3B82F6",
      track: "#DBEAFE",
      status: "Tốt",
      badgeCls: "status-tag--good",
      tagNote: "Mảnh 05 / 08",
      note: "Hướng ngoại, cởi mở — mở rộng hợp tác học tập.",
      explain: "Tính cách hướng ngoại, cởi mở nên dễ xây dựng các mối quan hệ vui vẻ và gắn kết. Tự tin hơn sau KNM 101 giúp em dẫn dắt và học nhóm tốt hơn.",
      tip: "Định hướng: Chủ động giao lưu, học nhóm & kết nối đàn anh/mentor.",
    },
    {
      id: "social",
      step: 6,
      name: "Đóng góp xã hội",
      lines: ["Đóng góp", "xã hội"],
      pct: 45,
      col: "#6366F1",
      track: "#E0E7FF",
      status: "Cần tăng",
      badgeCls: "status-tag--low",
      tagNote: "Mảnh 06 / 08",
      note: "Cần tăng thêm hoạt động cộng đồng & CLB.",
      explain: "Hiện em tập trung chủ yếu vào học tập và kiếm tiền nên hoạt động cộng đồng còn ít. Đây là mảng có nhiều dư địa để mở rộng trải nghiệm thực tế.",
      tip: "Định hướng: Tham gia hoạt động CLB & dự án cộng đồng tại FPT Poly.",
    },
    {
      id: "philosophy",
      step: 7,
      name: "Triết lý sống",
      lines: ["Triết lý", "sống"],
      pct: 35,
      col: "#EC4899",
      track: "#FCE7F3",
      status: "Cần tăng • Ưu tiên #1",
      badgeCls: "status-tag--low",
      tagNote: "Mảnh 07 / 08",
      note: "Ưu tiên rèn tư duy dài hạn & khắc phục tính lười.",
      explain: "Mức điểm thấp nhất hiện tại — cần lắng lại để định hình giá trị sống và nguyên tắc kỷ luật bền vững, khắc phục dứt điểm sự trì hoãn.",
      tip: "Định hướng: Dành 30 phút Chủ nhật tổng kết & rèn tư duy dài hạn.",
    },
    {
      id: "love",
      step: 8,
      name: "Tình yêu",
      pct: 50,
      col: "#F472B6",
      track: "#FCE7F3",
      status: "Khá",
      badgeCls: "status-tag--mid",
      tagNote: "Mảnh 08 / 08",
      note: "Cân bằng hài hòa cùng mục tiêu phát triển bản thân.",
      explain: "Đang ở trạng thái cân bằng, nhẹ nhàng và không làm xao nhãng việc học. Ưu tiên xây dựng nền tảng bản thân vững vàng trước khi tiến xa hơn.",
      tip: "Định hướng: Giữ năng lượng tích cực, cân bằng học tập & cảm xúc.",
    },
  ];

  // =========================================================================
  // 1. Living Liquid Glass Canvas (Bubbles, Sparkles, Pointer Glow & Fireworks)
  // =========================================================================
  let triggerCelebration = function () {};
  let triggerSoftSparkle = function () {};

  function initLiquidCanvas() {
    const canvas = document.getElementById("liquid-canvas");
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    const isFinePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const pointer = { x: -9999, y: -9999, gx: -9999, gy: -9999, active: false };
    const bubbles = [];
    const sparkles = [];
    const ripples = [];
    const bursts = [];

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    const bubbleCount = w < 640 ? 12 : 22;
    const palette = [
      "rgba(56, 189, 248,",
      "rgba(0, 174, 239,",
      "rgba(244, 114, 182,",
      "rgba(167, 139, 250,",
    ];

    for (let i = 0; i < bubbleCount; i++) {
      bubbles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 9 + Math.random() * 20,
        vx: (Math.random() - 0.5) * 0.32,
        vy: -0.22 - Math.random() * 0.38,
        wobble: Math.random() * Math.PI * 2,
        tint: palette[i % palette.length],
        alpha: 0.04 + Math.random() * 0.06,
      });
    }

    const sparkleCount = w < 640 ? 18 : 34;
    const sparkleCols = ["#38BDF8", "#F472B6", "#FFFFFF", "#FBBF24"];
    for (let i = 0; i < sparkleCount; i++) {
      sparkles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        size: 3 + Math.random() * 5.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.018 + Math.random() * 0.025,
        vy: -0.1 - Math.random() * 0.25,
        col: sparkleCols[i % sparkleCols.length],
      });
    }

    window.addEventListener("pointermove", (e) => {
      if (!pointer.active) {
        pointer.gx = e.clientX;
        pointer.gy = e.clientY;
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    }, { passive: true });

    window.addEventListener("pointerdown", (e) => {
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        r: 6,
        maxR: 95,
        alpha: 0.48,
      });
    }, { passive: true });

    triggerCelebration = function (originX, originY, count) {
      const cx = originX !== undefined ? originX : w / 2;
      const cy = originY !== undefined ? originY : h * 0.55;
      const total = count || 68;
      const cols = ["#00AEEF", "#38BDF8", "#F472B6", "#EC4899", "#FBBF24", "#FFFFFF", "#14B8A6"];
      for (let i = 0; i < total; i++) {
        const angle = (Math.PI * 2 * i) / total + (Math.random() - 0.5) * 0.25;
        const speed = 2.8 + Math.random() * 7.8;
        bursts.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.2,
          size: 3.5 + Math.random() * 5.5,
          col: cols[i % cols.length],
          alpha: 1,
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 0.2,
          isStar: i % 2 === 0,
        });
      }
      ripples.push({ x: cx, y: cy, r: 10, maxR: 200, alpha: 0.58 });
    };

    triggerSoftSparkle = function (originX, originY) {
      const cx = originX !== undefined ? originX : w / 2;
      const cy = originY !== undefined ? originY : h * 0.45;
      const cols = ["#38BDF8", "#F472B6", "#FBBF24", "#FFFFFF"];
      for (let i = 0; i < 16; i++) {
        const angle = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.3;
        const speed = 1.6 + Math.random() * 3.8;
        bursts.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.1,
          size: 3.2 + Math.random() * 4.5,
          col: cols[i % cols.length],
          alpha: 0.88,
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 0.16,
          isStar: true,
        });
      }
    };

    function drawFourPointStar(x, y, r, color, alpha, rot) {
      ctx.save();
      ctx.translate(x, y);
      if (rot) ctx.rotate(rot);
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = color;
      ctx.beginPath();
      const ir = r * 0.3;
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? r : ir;
        const a = (i * Math.PI) / 4;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    let canvasRaf = 0;

    function tick() {
      if (document.hidden) {
        canvasRaf = 0;
        return;
      }
      ctx.clearRect(0, 0, w, h);

      // Gentle pointer liquid glow halo on desktop
      if (isFinePointer && pointer.active) {
        pointer.gx += (pointer.x - pointer.gx) * 0.16;
        pointer.gy += (pointer.y - pointer.gy) * 0.16;
        const grad = ctx.createRadialGradient(pointer.gx, pointer.gy, 0, pointer.gx, pointer.gy, 130);
        grad.addColorStop(0, "rgba(56, 189, 248, 0.085)");
        grad.addColorStop(0.5, "rgba(244, 114, 182, 0.045)");
        grad.addColorStop(1, "rgba(56, 189, 248, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.gx, pointer.gy, 130, 0, Math.PI * 2);
        ctx.fill();
      }

      // Floating Liquid Glass Water Bubbles
      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];
        b.wobble += 0.018;
        b.x += b.vx + Math.sin(b.wobble) * 0.25;
        b.y += b.vy;

        if (pointer.active) {
          const dx = b.x - pointer.x;
          const dy = b.y - pointer.y;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < 14000 && dist2 > 1) {
            const dist = Math.sqrt(dist2);
            const push = ((118 - dist) / 118) * 1.4;
            b.x += (dx / dist) * push;
            b.y += (dy / dist) * push;
          }
        }

        if (b.y < -b.r * 2) {
          b.y = h + b.r * 2;
          b.x = Math.random() * w;
        }
        if (b.x < -b.r * 2) b.x = w + b.r;
        if (b.x > w + b.r * 2) b.x = -b.r;

        // Translucent orb + glass rim + specular highlight crescent
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = `${b.tint}${b.alpha})`;
        ctx.fill();
        ctx.lineWidth = 1.1;
        ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * 0.72, Math.PI * 1.08, Math.PI * 1.62);
        ctx.lineWidth = Math.max(1.2, b.r * 0.09);
        ctx.lineCap = "round";
        ctx.strokeStyle = "rgba(255, 255, 255, 0.38)";
        ctx.stroke();
      }

      // Twinkling 4-point sparkles
      for (let i = 0; i < sparkles.length; i++) {
        const s = sparkles[i];
        s.phase += s.speed;
        s.y += s.vy;
        if (s.y < -12) {
          s.y = h + 12;
          s.x = Math.random() * w;
        }
        const alpha = 0.22 + 0.55 * (0.5 + 0.5 * Math.sin(s.phase));
        drawFourPointStar(s.x, s.y, s.size, s.col, alpha, s.phase * 0.25);
      }

      // Pointer click liquid ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 4.2;
        rp.alpha *= 0.94;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = `rgba(56, 189, 248, ${rp.alpha})`;
        ctx.stroke();
        if (rp.r >= rp.maxR || rp.alpha <= 0.02) {
          ripples.splice(i, 1);
        }
      }

      // Celebration firework bursts
      for (let i = bursts.length - 1; i >= 0; i--) {
        const p = bursts[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.16;
        p.vx *= 0.985;
        p.rot += p.vrot;
        p.alpha -= 0.014;
        if (p.alpha <= 0) {
          bursts.splice(i, 1);
          continue;
        }
        if (p.isStar) {
          drawFourPointStar(p.x, p.y, p.size, p.col, p.alpha, p.rot);
        } else {
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.col;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      canvasRaf = requestAnimationFrame(tick);
    }

    canvasRaf = requestAnimationFrame(tick);

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && !canvasRaf) {
        canvasRaf = requestAnimationFrame(tick);
      }
    });
  }

  // =========================================================================
  // 2. Scroll-Triggered Typewriter Engine, Count-Ups & Reveal Orchestrator
  // =========================================================================
  let replayScrollAnims = true;
  let animateWheelNow = function () {};
  let resetWheelBars = function () {};
  let updateWheelTourByScroll = function () {};
  let refreshCachedMetrics = function () {};

  function initTypewriter() {
    const twEls = Array.from(document.querySelectorAll("[data-typewriter]"));
    if (!twEls.length || prefersReducedMotion) return;

    // First pass: capture original copy & reserve minimum rendered height without thrashing
    const heights = twEls.map((el) => {
      const text = (el.dataset.twText || el.textContent || "").replace(/\s+/g, " ").trim();
      el.dataset.twText = text;
      el.dataset.twToken = "0";
      el.dataset.twDone = "0";
      return Math.ceil(el.getBoundingClientRect().height);
    });

    twEls.forEach((el, idx) => {
      if (heights[idx] > 0) {
        el.style.minHeight = `${heights[idx]}px`;
      }
      el.textContent = "";
    });

    window.addEventListener(
      "resize",
      () => {
        twEls.forEach((el) => {
          if (el.dataset.twDone === "1") {
            el.style.minHeight = "";
          }
        });
      },
      { passive: true }
    );
  }

  function typeElement(el) {
    if (prefersReducedMotion) return;
    const text = el.dataset.twText;
    if (!text) return;

    const speed = Math.max(12, parseInt(el.dataset.twSpeed || "26", 10));
    const startDelay = Math.max(0, parseInt(el.dataset.twDelay || "0", 10));
    const token = String(parseInt(el.dataset.twToken || "0", 10) + 1);
    el.dataset.twToken = token;
    el.dataset.twDone = "0";

    el.textContent = "";
    const textNode = document.createTextNode("");
    const cursor = document.createElement("span");
    cursor.className = "type-cursor";
    cursor.setAttribute("aria-hidden", "true");
    el.appendChild(textNode);
    el.appendChild(cursor);

    const chars = Array.from(text);
    let idx = 0;

    function step() {
      if (el.dataset.twToken !== token) return;
      idx += 1;
      textNode.nodeValue = chars.slice(0, idx).join("");
      if (idx < chars.length) {
        setTimeout(step, speed);
      } else {
        el.dataset.twDone = "1";
        setTimeout(() => {
          if (el.dataset.twToken !== token) return;
          cursor.classList.add("is-done");
          setTimeout(() => {
            if (el.dataset.twToken !== token) return;
            el.textContent = text;
            el.style.minHeight = "";
          }, 280);
        }, 420);
      }
    }

    if (startDelay > 0) {
      setTimeout(() => {
        if (el.dataset.twToken === token) step();
      }, startDelay);
    } else {
      step();
    }
  }

  function runTypewriterForContainer(container) {
    if (prefersReducedMotion) return;
    const targets = [];
    if (container.hasAttribute("data-typewriter")) targets.push(container);
    container.querySelectorAll("[data-typewriter]").forEach((t) => targets.push(t));
    targets.forEach((t) => typeElement(t));
  }

  function resetTypewriterForContainer(container) {
    if (prefersReducedMotion) return;
    const targets = [];
    if (container.hasAttribute("data-typewriter")) targets.push(container);
    container.querySelectorAll("[data-typewriter]").forEach((t) => targets.push(t));
    targets.forEach((el) => {
      const nextToken = String(parseInt(el.dataset.twToken || "0", 10) + 1);
      el.dataset.twToken = nextToken;
      el.dataset.twDone = "0";
      el.textContent = "";
    });
  }

  function animateCounter(el) {
    const target = parseFloat(el.dataset.count || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const duration = 560;
    const start = performance.now();

    function frame(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = (target * eased).toFixed(decimals);
      el.textContent = `${prefix}${val}${suffix}`;
      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
      }
    }

    requestAnimationFrame(frame);
  }

  function revealElement(el) {
    const wasVisible = el.classList.contains("is-visible");
    el.classList.add("is-visible");
    if (!wasVisible) {
      el.querySelectorAll("[data-count]").forEach(animateCounter);
      runTypewriterForContainer(el);
      if (el.id === "wheel-stage-panel") {
        animateWheelNow();
      } else if (el.id === "vision-hero-panel") {
        const rect = el.getBoundingClientRect();
        triggerSoftSparkle(rect.left + rect.width * 0.72, rect.top + rect.height * 0.35);
      } else if (el.id === "closing-hero-card") {
        const rect = el.getBoundingClientRect();
        triggerSoftSparkle(rect.left + rect.width * 0.2, rect.top + rect.height * 0.35);
        setTimeout(() => triggerSoftSparkle(rect.left + rect.width * 0.8, rect.top + rect.height * 0.35), 180);
      }
    }
  }

  function initScrollReveal() {
    const els = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!els.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      els.forEach(revealElement);
      return;
    }

    function revealVisibleInViewport() {
      const vh = window.innerHeight || 900;
      els.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96 && rect.bottom > 8) {
          revealElement(el);
        }
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const vh = window.innerHeight || 900;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
          } else if (replayScrollAnims && !entry.target.closest("#hero")) {
            // Re-prime sections that scroll off the bottom so scrolling back down replays cleanly
            if (entry.boundingClientRect.top > vh * 0.96) {
              entry.target.classList.remove("is-visible");
              entry.target.classList.remove("wheel-pop");
              resetTypewriterForContainer(entry.target);
            }
          }
        });
      },
      {
        threshold: 0.06,
        rootMargin: "0px 0px -20px 0px",
      }
    );

    els.forEach((el) => observer.observe(el));

    // Guarantee visible elements appear cleanly on initial load, after resize, and during scroll
    requestAnimationFrame(revealVisibleInViewport);
    window.addEventListener("resize", () => requestAnimationFrame(revealVisibleInViewport), { passive: true });
    let scrollCheckTimer = 0;
    window.addEventListener(
      "scroll",
      () => {
        if (scrollCheckTimer) clearTimeout(scrollCheckTimer);
        scrollCheckTimer = setTimeout(revealVisibleInViewport, 90);
      },
      { passive: true }
    );

    const replayBtn = document.getElementById("replay-toggle-btn");
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        replayScrollAnims = !replayScrollAnims;
        replayBtn.classList.toggle("is-on", replayScrollAnims);
        replayBtn.setAttribute("aria-pressed", String(replayScrollAnims));
        const label = replayBtn.querySelector(".btn-label");
        if (label) {
          label.textContent = replayScrollAnims ? "Lặp cuộn: BẬT" : "Lặp cuộn: TẮT";
        }
        if (!replayScrollAnims) {
          els.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < (window.innerHeight || 900)) {
              revealElement(el);
            }
          });
        }
      });
    }
  }

  // =========================================================================
  // 3. 5-Stage SVG Wheel of Life + Sticky Scroll Spotlight Zoom Tour
  // =========================================================================
  function initWheelOfLife() {
    const svg = document.getElementById("wheel-svg");
    const barsWrap = document.getElementById("wheel-bars-list");
    const stagePanel = document.getElementById("wheel-stage-panel");
    const replayWheelBtn = document.getElementById("wheel-replay-btn");
    const spotlightCard = document.getElementById("wheel-spotlight-card");
    const stepPillsWrap = document.getElementById("wheel-step-pills");
    const prevStepBtn = document.getElementById("wheel-prev-btn");
    const nextStepBtn = document.getElementById("wheel-next-btn");
    const runway = document.getElementById("wheel-scroll-runway");
    if (!svg || !barsWrap) return;

    const svgNS = "http://www.w3.org/2000/svg";
    const cx = 320;
    const cy = 320;
    const maxR = 205;
    const hubR = 40;
    const rimRadius = maxR + 6;
    const rimCirc = 2 * Math.PI * rimRadius;
    const spokeLen = maxR + 2 - hubR;

    let currentTourStep = 0; // 0: Tổng quan, 1..8: từng mảnh, 9: Tổng kết
    let hoverPreviewId = null;

    function polarToCartesian(r, deg) {
      const rad = (deg * Math.PI) / 180;
      return {
        x: cx + r * Math.cos(rad),
        y: cy + r * Math.sin(rad),
      };
    }

    function describeSector(rInner, rOuter, a0, a1) {
      if (rOuter <= rInner + 0.5) return "";
      const p1 = polarToCartesian(rOuter, a0);
      const p2 = polarToCartesian(rOuter, a1);
      const p3 = polarToCartesian(rInner, a1);
      const p4 = polarToCartesian(rInner, a0);
      return [
        `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
        `A ${rOuter} ${rOuter} 0 0 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
        `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
        `A ${rInner} ${rInner} 0 0 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
        "Z",
      ].join(" ");
    }

    // ClipPath & Camera Transform Group so disc, petals, labels & hub avatar zoom/pan together seamlessly
    const defs = document.createElementNS(svgNS, "defs");
    const hubClip = document.createElementNS(svgNS, "clipPath");
    hubClip.setAttribute("id", "wheel-hub-clip");
    const clipCircle = document.createElementNS(svgNS, "circle");
    clipCircle.setAttribute("cx", cx);
    clipCircle.setAttribute("cy", cy);
    clipCircle.setAttribute("r", hubR - 2);
    hubClip.appendChild(clipCircle);
    defs.appendChild(hubClip);
    svg.appendChild(defs);

    const cameraGroup = document.createElementNS(svgNS, "g");
    cameraGroup.setAttribute("id", "wheel-camera-group");
    svg.appendChild(cameraGroup);

    // Outer white frosted backing disc + animated 360° rim draw
    const outerBg = document.createElementNS(svgNS, "circle");
    outerBg.setAttribute("cx", cx);
    outerBg.setAttribute("cy", cy);
    outerBg.setAttribute("r", rimRadius);
    outerBg.setAttribute("fill", "rgba(255,255,255,0.84)");
    outerBg.setAttribute("stroke", "none");
    outerBg.style.opacity = prefersReducedMotion ? "1" : "0";
    cameraGroup.appendChild(outerBg);

    const outerRim = document.createElementNS(svgNS, "circle");
    outerRim.setAttribute("cx", cx);
    outerRim.setAttribute("cy", cy);
    outerRim.setAttribute("r", rimRadius);
    outerRim.setAttribute("fill", "none");
    outerRim.setAttribute("stroke", "rgba(186,230,253,0.98)");
    outerRim.setAttribute("stroke-width", "3.2");
    outerRim.setAttribute("stroke-dasharray", rimCirc.toFixed(2));
    outerRim.setAttribute("stroke-dashoffset", prefersReducedMotion ? "0" : rimCirc.toFixed(2));
    outerRim.setAttribute("transform", `rotate(-90 ${cx} ${cy})`);
    cameraGroup.appendChild(outerRim);

    const sliceNodes = [];

    // Background tracks + interactive sectors + delayed labels
    WHEEL_DATA.forEach((item, idx) => {
      const a0 = -90 + idx * 45;
      const a1 = a0 + 45;
      const midDeg = a0 + 22.5;
      const rad = (midDeg * Math.PI) / 180;
      const cosA = Math.cos(rad);
      const sinA = Math.sin(rad);

      const g = document.createElementNS(svgNS, "g");
      g.classList.add("wheel-slice-sector");
      g.dataset.sliceId = item.id;

      const trackPath = document.createElementNS(svgNS, "path");
      trackPath.setAttribute("d", prefersReducedMotion ? describeSector(hubR, maxR, a0, a1) : "");
      trackPath.setAttribute("fill", item.track);
      trackPath.setAttribute("opacity", "0.88");
      g.appendChild(trackPath);

      const valuePath = document.createElementNS(svgNS, "path");
      valuePath.setAttribute("fill", item.col);
      valuePath.setAttribute("opacity", "0.95");
      valuePath.setAttribute(
        "d",
        prefersReducedMotion ? describeSector(hubR, hubR + (maxR - hubR) * (item.pct / 100), a0, a1) : ""
      );
      g.appendChild(valuePath);

      const labelGroup = document.createElementNS(svgNS, "g");
      labelGroup.style.opacity = prefersReducedMotion ? "1" : "0";

      // Percentage badge inside filled slice (>=70%) or crisp outer capsule (<70%)
      const insideSector = item.pct >= 70;
      const pctR = insideSector
        ? hubR + (maxR - hubR) * (item.pct * 0.56 / 100)
        : hubR + (maxR - hubR) * 0.76;
      const pt = polarToCartesian(pctR, midDeg);
      if (!insideSector) {
        const pillBg = document.createElementNS(svgNS, "rect");
        pillBg.setAttribute("x", (pt.x - 23).toFixed(1));
        pillBg.setAttribute("y", (pt.y - 12.5).toFixed(1));
        pillBg.setAttribute("width", "46");
        pillBg.setAttribute("height", "25");
        pillBg.setAttribute("rx", "12.5");
        pillBg.setAttribute("fill", "rgba(255,255,255,0.97)");
        pillBg.setAttribute("stroke", item.col);
        pillBg.setAttribute("stroke-width", "1.8");
        labelGroup.appendChild(pillBg);
      }

      const pctText = document.createElementNS(svgNS, "text");
      pctText.setAttribute("x", pt.x.toFixed(1));
      pctText.setAttribute("y", (pt.y + 4.5).toFixed(1));
      pctText.setAttribute("text-anchor", "middle");
      pctText.setAttribute("font-size", "13.5");
      pctText.setAttribute("font-weight", "800");
      pctText.setAttribute("fill", insideSector ? "#FFFFFF" : item.col);
      pctText.textContent = `${item.pct}%`;
      labelGroup.appendChild(pctText);

      // Outer label positioned cleanly around the wheel perimeter
      const labelPos = polarToCartesian(maxR + 30, midDeg);
      const anchor = cosA > 0.25 ? "start" : cosA < -0.25 ? "end" : "middle";

      const labelText = document.createElementNS(svgNS, "text");
      labelText.setAttribute("x", labelPos.x.toFixed(1));
      labelText.setAttribute("y", (labelPos.y + (item.lines ? -4 : 4)).toFixed(1));
      labelText.setAttribute("text-anchor", anchor);
      labelText.setAttribute("font-size", "14");
      labelText.setAttribute("font-weight", "800");
      labelText.setAttribute("fill", "currentColor");
      if (item.lines && item.lines.length > 1) {
        item.lines.forEach((ln, li) => {
          const ts = document.createElementNS(svgNS, "tspan");
          ts.setAttribute("x", labelPos.x.toFixed(1));
          ts.setAttribute("dy", li === 0 ? "0" : "17");
          ts.textContent = ln;
          labelText.appendChild(ts);
        });
      } else {
        labelText.textContent = item.name;
      }
      labelGroup.appendChild(labelText);
      g.appendChild(labelGroup);

      g.addEventListener("mouseenter", () => {
        hoverPreviewId = item.id;
        renderWheelFocusState(item.step, true);
      });
      g.addEventListener("mouseleave", () => {
        hoverPreviewId = null;
        renderWheelFocusState(currentTourStep, false);
      });
      g.addEventListener("click", () => navigateToWheelStep(item.step));

      cameraGroup.appendChild(g);
      sliceNodes.push({ item, g, trackPath, valuePath, labelGroup, a0, a1, cosA, sinA });
    });

    // Subtle concentric grid rings + spoke dividers
    const ringNodes = [];
    [25, 50, 75].forEach((ringPct) => {
      const rr = hubR + (maxR - hubR) * (ringPct / 100);
      const ring = document.createElementNS(svgNS, "circle");
      ring.setAttribute("cx", cx);
      ring.setAttribute("cy", cy);
      ring.setAttribute("r", rr.toFixed(1));
      ring.setAttribute("fill", "none");
      ring.setAttribute("stroke", "rgba(255,255,255,0.52)");
      ring.setAttribute("stroke-width", "1.1");
      ring.setAttribute("pointer-events", "none");
      ring.style.opacity = prefersReducedMotion ? "1" : "0";
      cameraGroup.appendChild(ring);
      ringNodes.push(ring);
    });

    const spokeNodes = [];
    for (let i = 0; i < 8; i++) {
      const pOuter = polarToCartesian(maxR + 2, -90 + i * 45);
      const pInner = polarToCartesian(hubR, -90 + i * 45);
      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", pInner.x.toFixed(1));
      line.setAttribute("y1", pInner.y.toFixed(1));
      line.setAttribute("x2", pOuter.x.toFixed(1));
      line.setAttribute("y2", pOuter.y.toFixed(1));
      line.setAttribute("stroke", "#FFFFFF");
      line.setAttribute("stroke-width", "2.6");
      line.setAttribute("stroke-dasharray", spokeLen.toFixed(2));
      line.setAttribute("stroke-dashoffset", prefersReducedMotion ? "0" : spokeLen.toFixed(2));
      line.setAttribute("pointer-events", "none");
      cameraGroup.appendChild(line);
      spokeNodes.push(line);
    }

    // Center hub ring + locked Hoshino heart avatar inside cameraGroup
    const hubCircle = document.createElementNS(svgNS, "circle");
    hubCircle.setAttribute("cx", cx);
    hubCircle.setAttribute("cy", cy);
    hubCircle.setAttribute("r", hubR);
    hubCircle.setAttribute("fill", "rgba(255,255,255,0.96)");
    hubCircle.setAttribute("stroke", "#F472B6");
    hubCircle.setAttribute("stroke-width", "4");
    hubCircle.setAttribute("pointer-events", "none");
    cameraGroup.appendChild(hubCircle);

    const hubImg = document.createElementNS(svgNS, "image");
    hubImg.setAttribute("id", "wheel-hub-avatar");
    hubImg.setAttribute("href", "assets/av_heart.png");
    hubImg.setAttribute("x", cx - (hubR - 2));
    hubImg.setAttribute("y", cy - (hubR - 2));
    hubImg.setAttribute("width", (hubR - 2) * 2);
    hubImg.setAttribute("height", (hubR - 2) * 2);
    hubImg.setAttribute("clip-path", "url(#wheel-hub-clip)");
    hubImg.setAttribute("pointer-events", "none");
    cameraGroup.appendChild(hubImg);

    // Build Tour Step Pills (Tổng quan + 1..8)
    const stepPillMap = new Map();
    if (stepPillsWrap) {
      const overviewBtn = document.createElement("button");
      overviewBtn.type = "button";
      overviewBtn.className = "wheel-step-pill is-active";
      overviewBtn.textContent = "Tổng quan";
      overviewBtn.addEventListener("click", () => navigateToWheelStep(0));
      stepPillsWrap.appendChild(overviewBtn);
      stepPillMap.set(0, overviewBtn);

      WHEEL_DATA.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "wheel-step-pill";
        btn.textContent = String(item.step);
        btn.title = `${item.step}. ${item.name} (${item.pct}%)`;
        btn.addEventListener("click", () => navigateToWheelStep(item.step));
        stepPillsWrap.appendChild(btn);
        stepPillMap.set(item.step, btn);
      });
    }

    // Build synced right-side 2x4 compact bars
    const sorted = [...WHEEL_DATA].sort((a, b) => b.pct - a.pct);
    const barRowMap = new Map();

    sorted.forEach((item, idx) => {
      const row = document.createElement("div");
      row.className = "wheel-bar-row cascade-item";
      row.style.setProperty("--ci", String(idx));
      row.dataset.sliceId = item.id;

      let statusLabel = "Tốt";
      let statusCls = "status-tag--good";
      if (item.pct < 50) {
        statusLabel = "Cần tăng";
        statusCls = "status-tag--low";
      } else if (item.pct < 70) {
        statusLabel = "Khá";
        statusCls = "status-tag--mid";
      }

      row.innerHTML = `
        <span class="wheel-dot" style="background:${item.col}"></span>
        <span class="wheel-row-name">${item.name}</span>
        <span class="wheel-row-pct" style="color:${item.col}">${item.pct}%</span>
        <span class="status-tag ${statusCls}">${statusLabel}</span>
        <div class="anim-bar-track">
          <div class="anim-bar-fill" style="--target-w:${item.pct}%;--bar-delay:${220 + idx * 70}ms;background:${item.col}"></div>
        </div>
      `;

      row.addEventListener("mouseenter", () => {
        hoverPreviewId = item.id;
        renderWheelFocusState(item.step, true);
      });
      row.addEventListener("mouseleave", () => {
        hoverPreviewId = null;
        renderWheelFocusState(currentTourStep, false);
      });
      row.addEventListener("click", () => navigateToWheelStep(item.step));

      barsWrap.appendChild(row);
      barRowMap.set(item.id, row);
    });

    resetWheelBars = function () {
      const kpiCard = document.getElementById("wheel-kpi-card");
      if (!kpiCard) return;
      kpiCard.classList.remove("is-visible");
      void kpiCard.offsetWidth;
      kpiCard.classList.add("is-visible");
      kpiCard.querySelectorAll("[data-count]").forEach(animateCounter);
    };

    let lastRenderedStep = -1;

    function updateSpotlightCard(stepIndex, isPreview) {
      if (!spotlightCard) return;
      const shouldAnimate = !isPreview && lastRenderedStep !== stepIndex;
      if (!isPreview) lastRenderedStep = stepIndex;

      if (stepIndex >= 1 && stepIndex <= 8) {
        const item = WHEEL_DATA[stepIndex - 1];
        spotlightCard.style.borderColor = item.col;
        spotlightCard.innerHTML = `
          <div class="spotlight-top-row">
            <span class="lg-pill" style="border-color:${item.col};color:${item.col}">● ${item.tagNote.toUpperCase()}</span>
            <span class="status-tag ${item.badgeCls}" style="font-size:0.74rem;padding:4px 10px;">${item.status}</span>
          </div>
          <div class="spotlight-title-row">
            <h3 class="spotlight-title" style="color:${item.col}">${item.name}</h3>
            <span class="spotlight-score" style="color:${item.col}">${item.pct}%</span>
          </div>
          <div class="anim-bar-track" style="height:8px;">
            <div class="anim-bar-fill is-bar-visible" style="--target-w:${item.pct}%;transform:scaleX(1);background:${item.col};transition:none"></div>
          </div>
          <p class="spotlight-desc">${item.explain}</p>
          <div class="spotlight-action-tip">${item.tip}</div>
        `;
      } else if (stepIndex === 9) {
        spotlightCard.style.borderColor = "var(--teal)";
        spotlightCard.innerHTML = `
          <div class="spotlight-top-row">
            <span class="lg-pill lg-pill--teal">✓ HOÀN TẤT 8 / 8 MẢNH</span>
            <span class="status-tag status-tag--good" style="font-size:0.74rem;padding:4px 10px;">Mục tiêu ≥ 75%</span>
          </div>
          <div class="spotlight-title-row">
            <h3 class="spotlight-title" style="color:var(--teal)">Tổng Kết Bánh Xe Cuộc Đời</h3>
            <span class="spotlight-score" style="color:var(--ocean)">62.5%</span>
          </div>
          <div class="anim-bar-track" style="height:8px;">
            <div class="anim-bar-fill is-bar-visible" style="--target-w:62.5%;transform:scaleX(1);background:linear-gradient(90deg,var(--cyan),var(--teal));transition:none"></div>
          </div>
          <p class="spotlight-desc">Đã đi qua đủ 8 mảnh cuộc đời: nền tảng tài chính (85%) &amp; sức khỏe (80%) rất tốt; cần dồn lực cho Triết lý sống (35%) và Đóng góp xã hội (45%).</p>
          <div class="spotlight-action-tip">Lộ trình tiếp theo: Cuộn xuống Phần 2 để xem mục tiêu bứt phá 3 năm!</div>
        `;
      } else {
        spotlightCard.style.borderColor = "rgba(56, 189, 248, 0.36)";
        spotlightCard.innerHTML = `
          <div class="spotlight-top-row">
            <span class="lg-pill">CHẾ ĐỘ SOI TỪNG MẢNH • 8 LĨNH VỰC</span>
            <span class="status-tag status-tag--mid" style="font-size:0.74rem;padding:4px 10px;">Tổng quan</span>
          </div>
          <div class="spotlight-title-row">
            <h3 class="spotlight-title">Khám Phá Bánh Xe Cuộc Đời</h3>
            <span class="spotlight-score" style="color:var(--ocean)">8 mảnh</span>
          </div>
          <div class="anim-bar-track" style="height:8px;">
            <div class="anim-bar-fill is-bar-visible" style="--target-w:100%;transform:scaleX(1);background:linear-gradient(90deg,var(--cyan),var(--pink));transition:none"></div>
          </div>
          <p class="spotlight-desc">Khi anh lướt tiếp xuống, biểu đồ sẽ tự động phóng to và giải thích ngắn gọn lần lượt từ mảnh 1 (Gia đình) đến mảnh 8 (Tình yêu).</p>
          <div class="spotlight-action-tip">Mẹo: Cuộn chậm để soi từng mảnh, hoặc bấm thẳng số 1–8 / nút Tiếp →</div>
        `;
      }

      if (shouldAnimate && !prefersReducedMotion) {
        spotlightCard.classList.remove("is-swapping");
        void spotlightCard.offsetWidth;
        spotlightCard.classList.add("is-swapping");
      }
    }

    function renderWheelFocusState(stepIndex, isPreview) {
      const focusedSlice = stepIndex >= 1 && stepIndex <= 8 ? WHEEL_DATA[stepIndex - 1] : null;
      const focusedId = focusedSlice ? focusedSlice.id : null;

      sliceNodes.forEach(({ item, g, cosA, sinA }) => {
        if (!focusedId) {
          g.classList.remove("is-dimmed", "is-highlighted");
          g.style.transform = "";
        } else if (item.id === focusedId) {
          const pop = 14;
          g.classList.add("is-highlighted");
          g.classList.remove("is-dimmed");
          g.style.transform = `translate(${(cosA * pop).toFixed(1)}px, ${(sinA * pop).toFixed(1)}px) scale(1.03)`;
        } else {
          g.classList.add("is-dimmed");
          g.classList.remove("is-highlighted");
          g.style.transform = "";
        }
      });

      // Zoom & pan SVG camera smoothly toward the focused slice
      if (focusedSlice) {
        const node = sliceNodes[focusedSlice.step - 1];
        const scale = isPreview ? 1.12 : 1.18;
        const pan = isPreview ? 22 : 34;
        const tx = (-node.cosA * pan).toFixed(1);
        const ty = (-node.sinA * pan).toFixed(1);
        cameraGroup.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
      } else {
        cameraGroup.style.transform = "translate(0px, 0px) scale(1)";
      }

      barRowMap.forEach((row, key) => {
        row.classList.toggle("is-active", key === focusedId);
      });

      if (!isPreview) {
        stepPillMap.forEach((btn, key) => {
          const activeMatch = stepIndex === 9 ? key === 0 : key === stepIndex;
          btn.classList.toggle("is-active", activeMatch);
        });
        if (prevStepBtn) prevStepBtn.disabled = stepIndex <= 0;
        if (nextStepBtn) nextStepBtn.disabled = stepIndex >= 9;
      }

      updateSpotlightCard(stepIndex, isPreview);
    }

    let cachedRunwayTop = 0;
    let cachedRunwayScrollable = 0;
    let stickyModeEnabled = false;

    function updateRunwayMetrics() {
      if (!runway) return;
      stickyModeEnabled = window.innerWidth > 960;
      if (stickyModeEnabled) {
        let top = 0;
        let el = runway;
        while (el) {
          top += el.offsetTop || 0;
          el = el.offsetParent;
        }
        cachedRunwayTop = top - 72; // align top edge to sticky top offset (72px)
        cachedRunwayScrollable = Math.max(1, runway.offsetHeight - (window.innerHeight - 72));
      } else {
        cachedRunwayTop = 0;
        cachedRunwayScrollable = 0;
      }
    }

    updateWheelTourByScroll = function (scrollY, vh) {
      if (window.innerWidth <= 960 || !stickyModeEnabled || cachedRunwayScrollable < 120) return;
      if (hoverPreviewId) return;

      const raw = scrollY - cachedRunwayTop;
      const p = Math.max(0, Math.min(1, raw / cachedRunwayScrollable));

      let nextStep = 0;
      if (p < 0.09) {
        nextStep = 0;
      } else if (p < 0.91) {
        nextStep = 1 + Math.min(7, Math.floor(((p - 0.09) / 0.82) * 8));
      } else {
        nextStep = 9;
      }

      if (nextStep !== currentTourStep) {
        currentTourStep = nextStep;
        renderWheelFocusState(currentTourStep, false);
      }
    };

    function navigateToWheelStep(targetStep) {
      const clamped = Math.max(0, Math.min(9, targetStep));
      hoverPreviewId = null;

      if (stickyModeEnabled && cachedRunwayScrollable > 120) {
        let pTarget = 0.02;
        if (clamped >= 1 && clamped <= 8) {
          pTarget = 0.09 + ((clamped - 0.5) / 8) * 0.82;
        } else if (clamped >= 9) {
          pTarget = 0.95;
        }
        const destY = Math.round(cachedRunwayTop + pTarget * cachedRunwayScrollable);
        currentTourStep = clamped;
        renderWheelFocusState(clamped, false);
        window.scrollTo({
          top: destY,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      } else {
        currentTourStep = clamped;
        renderWheelFocusState(clamped, false);
      }
    }

    if (prevStepBtn) {
      prevStepBtn.addEventListener("click", () => navigateToWheelStep(currentTourStep - 1));
    }
    if (nextStepBtn) {
      nextStepBtn.addEventListener("click", () => navigateToWheelStep(currentTourStep + 1));
    }

    // 5-Stage Piece-by-Piece Assembly Choreography
    let rafId = 0;
    animateWheelNow = function () {
      if (prefersReducedMotion) return;
      if (rafId) cancelAnimationFrame(rafId);

      if (stagePanel) {
        stagePanel.classList.remove("wheel-pop");
        void stagePanel.offsetWidth;
        stagePanel.classList.add("wheel-pop");
      }

      const start = performance.now();

      function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
      }

      function step(now) {
        const elapsed = now - start;
        let allDone = true;

        // Stage 1 (0..420ms): Outer disc + 360° glass rim draw
        const tDisc = Math.min(1, elapsed / 300);
        outerBg.style.opacity = easeOutCubic(tDisc).toFixed(3);
        const tRim = Math.min(1, elapsed / 420);
        outerRim.setAttribute("stroke-dashoffset", (rimCirc * (1 - easeOutCubic(tRim))).toFixed(2));
        if (tRim < 1) allDone = false;

        // Stage 2 (100..540ms): Spokes shoot out + Concentric rings fade in sequentially
        spokeNodes.forEach((line, idx) => {
          const tSpoke = Math.max(0, Math.min(1, (elapsed - (100 + idx * 38)) / 230));
          line.setAttribute("stroke-dashoffset", (spokeLen * (1 - easeOutCubic(tSpoke))).toFixed(2));
          if (tSpoke < 1) allDone = false;
        });
        ringNodes.forEach((ring, idx) => {
          const tRing = Math.max(0, Math.min(1, (elapsed - (200 + idx * 80)) / 240));
          ring.style.opacity = easeOutCubic(tRing).toFixed(3);
          if (tRing < 1) allDone = false;
        });

        // Stage 3, 4 & 5: Track petals -> Value sectors -> Pill badges & labels clockwise
        sliceNodes.forEach(({ item, trackPath, valuePath, labelGroup, a0, a1 }, idx) => {
          const tTrack = Math.max(0, Math.min(1, (elapsed - (220 + idx * 50)) / 240));
          const curTrackR = hubR + (maxR - hubR) * easeOutCubic(tTrack);
          trackPath.setAttribute("d", describeSector(hubR, curTrackR, a0, a1));

          const tVal = Math.max(0, Math.min(1, (elapsed - (420 + idx * 75)) / 380));
          const curValR = hubR + (maxR - hubR) * (item.pct / 100) * easeOutCubic(tVal);
          valuePath.setAttribute("d", describeSector(hubR, curValR, a0, a1));

          const tLbl = Math.max(0, Math.min(1, (elapsed - (660 + idx * 75)) / 240));
          labelGroup.style.opacity = easeOutCubic(tLbl).toFixed(3);

          if (tTrack < 1 || tVal < 1 || tLbl < 1) allDone = false;
        });

        if (!allDone) {
          rafId = requestAnimationFrame(step);
        }
      }

      rafId = requestAnimationFrame(step);
    };

    if (replayWheelBtn) {
      replayWheelBtn.addEventListener("click", () => {
        const rect = svg.getBoundingClientRect();
        triggerSoftSparkle(rect.left + rect.width / 2, rect.top + rect.height / 2);
        animateWheelNow();
        resetWheelBars();
      });
    }

    // Hook cached runway metrics into global layout refresh
    const prevRefresh = refreshCachedMetrics;
    refreshCachedMetrics = function () {
      prevRefresh();
      updateRunwayMetrics();
    };
    updateRunwayMetrics();
    renderWheelFocusState(0, false);
  }

  // =========================================================================
  // 4. Zero-Reflow Scroll Progress, Nav Active State, Parallax & Runway Sync
  // =========================================================================
  function initScrollAndNavFX() {
    const progressBar = document.querySelector(".scroll-progress-bar");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const dotItems = Array.from(document.querySelectorAll(".dot-item"));
    const sections = Array.from(document.querySelectorAll("section[data-section]"));
    const topNav = document.querySelector(".top-nav");
    const dotRail = document.querySelector(".dot-rail");
    const parallaxEls = Array.from(document.querySelectorAll("[data-parallax]"));
    const spinEls = Array.from(document.querySelectorAll("[data-scroll-spin]"));

    let activeIndex = 0;
    let maxScroll = 1;
    let vh = window.innerHeight || 900;
    let cachedSections = [];
    let cachedParallax = [];

    function measureDocTop(el) {
      let top = 0;
      let cur = el;
      while (cur) {
        top += cur.offsetTop || 0;
        cur = cur.offsetParent;
      }
      return top;
    }

    function measureLayout() {
      vh = window.innerHeight || 900;
      maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      cachedSections = sections.map((sec) => ({
        el: sec,
        top: measureDocTop(sec),
        id: sec.id,
        chapter: sec.dataset.chapter || sec.id,
        isDark: sec.dataset.surface === "dark",
      }));
      cachedParallax = parallaxEls.map((el) => {
        const parent = el.parentElement;
        return {
          el,
          speed: parseFloat(el.dataset.parallax || "0.14"),
          top: parent ? measureDocTop(parent) : 0,
          height: parent ? parent.offsetHeight : 0,
        };
      });
    }

    const baseRefresh = refreshCachedMetrics;
    refreshCachedMetrics = function () {
      baseRefresh();
      measureLayout();
    };

    function goToSection(idx) {
      const clamped = Math.max(0, Math.min(sections.length - 1, idx));
      sections[clamped].scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }

    dotItems.forEach((dot, idx) => {
      dot.addEventListener("click", () => goToSection(idx));
    });

    const prevBtn = document.getElementById("rail-prev");
    const nextBtn = document.getElementById("rail-next");
    if (prevBtn) prevBtn.addEventListener("click", () => goToSection(activeIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => goToSection(activeIndex + 1));

    let ticking = false;

    function updateOnScroll() {
      ticking = false;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const ratio = Math.max(0, Math.min(1, scrollY / maxScroll));

      if (progressBar) {
        progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      // Active section lookup from cached document offsets (zero reflow!)
      const probeDocY = scrollY + vh * 0.42;
      let currentMeta = cachedSections[0];
      for (let i = 0; i < cachedSections.length; i++) {
        if (cachedSections[i].top <= probeDocY) {
          currentMeta = cachedSections[i];
          activeIndex = i;
        }
      }

      const currentId = currentMeta ? currentMeta.id : "hero";
      const chapter = currentMeta ? currentMeta.chapter : "hero";

      dotItems.forEach((dot, idx) => {
        dot.classList.toggle("is-active", idx === activeIndex);
      });

      navLinks.forEach((link) => {
        const target = (link.getAttribute("href") || "").replace("#", "");
        link.classList.toggle("is-active", target === chapter || target === currentId);
      });

      const isDarkBackdrop = currentMeta && currentMeta.isDark;
      if (topNav) topNav.classList.toggle("is-over-dark", Boolean(isDarkBackdrop));
      if (dotRail) dotRail.classList.toggle("is-over-dark", Boolean(isDarkBackdrop));

      // Sticky Scroll-Driven Wheel Spotlight Tour sync
      updateWheelTourByScroll(scrollY, vh);

      if (!prefersReducedMotion) {
        for (let i = 0; i < cachedParallax.length; i++) {
          const item = cachedParallax[i];
          const topInView = item.top - scrollY;
          if (topInView + item.height > -120 && topInView < vh + 120) {
            const offset = (topInView + item.height / 2 - vh / 2) * item.speed;
            item.el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.06)`;
          }
        }

        for (let i = 0; i < spinEls.length; i++) {
          const deg = (scrollY * 0.08) % 360;
          spinEls[i].style.transform = `rotate(${deg.toFixed(1)}deg)`;
        }
      }
    }

    let resizeTimer = 0;
    window.addEventListener("resize", () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        refreshCachedMetrics();
        updateOnScroll();
      }, 120);
    }, { passive: true });

    window.addEventListener("load", () => {
      refreshCachedMetrics();
      updateOnScroll();
    });

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateOnScroll);
        }
      },
      { passive: true }
    );

    refreshCachedMetrics();
    updateOnScroll();
  }

  // =========================================================================
  // 5. Pointer Specular Refraction + Smooth 3D Liquid Card Tilt
  // =========================================================================
  function initGlassPointerFX() {
    if (prefersReducedMotion) return;
    const canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;

    const cards = Array.from(document.querySelectorAll(".lg-glass"));
    cards.forEach((card) => {
      const allowTilt = card.classList.contains("lg-tilt");

      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
        const py = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
        card.style.setProperty("--mx", `${px.toFixed(1)}%`);
        card.style.setProperty("--my", `${py.toFixed(1)}%`);

        if (allowTilt && card.classList.contains("is-visible")) {
          const ry = ((px - 50) / 50) * 4.2;
          const rx = ((50 - py) / 50) * 3.6;
          card.classList.add("is-tilting");
          card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
          card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
        }
      });

      card.addEventListener("pointerleave", () => {
        card.classList.remove("is-tilting");
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  // =========================================================================
  // 6. Theme Switcher, Habit Commitment Check-off, Lightbox & Fireworks
  // =========================================================================
  function initInteractiveControls() {
    // Theme toggle (Pearlescent Day vs Abydos Deep Ocean Night)
    const themeBtn = document.getElementById("theme-toggle-btn");
    const rootHtml = document.documentElement;

    function applyTheme(theme) {
      rootHtml.setAttribute("data-theme", theme);
      if (themeBtn) {
        const isDark = theme === "dark";
        themeBtn.classList.toggle("is-on", isDark);
        themeBtn.setAttribute("aria-pressed", String(isDark));
        const lbl = themeBtn.querySelector(".btn-label");
        if (lbl) lbl.textContent = isDark ? "Nền Sáng Glass" : "Đêm Abydos";
      }
      try {
        localStorage.setItem("vu_hoshino_theme", theme);
      } catch (e) {
        // Ignore storage limits under sandboxed file:// URLs
      }
    }

    try {
      const saved = localStorage.getItem("vu_hoshino_theme");
      if (saved === "dark" || saved === "light") applyTheme(saved);
    } catch (e) {}

    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const current = rootHtml.getAttribute("data-theme") === "dark" ? "dark" : "light";
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }

    // Habit interactive checklist counter
    const habitTiles = Array.from(document.querySelectorAll(".habit-item-tile"));
    const habitCounter = document.getElementById("habit-commit-count");
    function updateHabitCount() {
      const checked = habitTiles.filter((t) => t.classList.contains("is-checked")).length;
      if (habitCounter) {
        habitCounter.textContent = `${checked} / ${habitTiles.length} thói quen đã đánh dấu cam kết`;
      }
    }

    habitTiles.forEach((tile) => {
      tile.addEventListener("click", (e) => {
        tile.classList.toggle("is-checked");
        updateHabitCount();
        if (tile.classList.contains("is-checked")) {
          triggerCelebration(e.clientX, e.clientY);
        }
      });
    });
    updateHabitCount();

    // Photo Lightbox Modal
    const modal = document.getElementById("photo-lightbox");
    const modalImg = document.getElementById("lightbox-img");
    const modalCaption = document.getElementById("lightbox-caption");
    const modalClose = document.getElementById("lightbox-close");

    function openLightbox(src, caption) {
      if (!modal || !modalImg) return;
      modalImg.src = src;
      if (modalCaption) modalCaption.textContent = caption || "";
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
    }

    function closeLightbox() {
      if (!modal) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
    }

    document.querySelectorAll("[data-lightbox-src]").forEach((el) => {
      el.addEventListener("click", () => {
        openLightbox(el.dataset.lightboxSrc, el.dataset.lightboxCaption || "");
      });
    });

    if (modalClose) modalClose.addEventListener("click", closeLightbox);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeLightbox();
      });
    }
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });

    // Closing celebration fireworks button
    const burstBtn = document.getElementById("celebrate-btn");
    if (burstBtn) {
      burstBtn.addEventListener("click", (e) => {
        const rect = burstBtn.getBoundingClientRect();
        triggerCelebration(rect.left + rect.width / 2, rect.top);
        setTimeout(() => triggerCelebration(window.innerWidth * 0.25, window.innerHeight * 0.35), 180);
        setTimeout(() => triggerCelebration(window.innerWidth * 0.75, window.innerHeight * 0.35), 340);
      });
    }
  }

  // Boot everything cleanly once DOM is parsed
  document.addEventListener("DOMContentLoaded", () => {
    initLiquidCanvas();
    initTypewriter();
    initWheelOfLife();
    initScrollReveal();
    initScrollAndNavFX();
    initGlassPointerFX();
    initInteractiveControls();
  });
})();
