/* =========================================================================
   INTERACTIVE 3D CANVAS CONTAINER SIMULATOR (60 FPS)
   ========================================================================= */
const Container3D = {
  canvas: null,
  ctx: null,
  yaw: -0.58,
  pitch: 0.36,
  targetYaw: -0.58,
  targetPitch: 0.36,
  autoRotate: true,
  dragging: false,
  lastX: 0,
  lastY: 0,
  highlightRowId: null,
  dropAnim: 1,

  init() {
    this.canvas = document.getElementById('container-3d-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    const resize = () => {
      const wrap = document.getElementById('canvas-3d-wrap');
      if (!wrap) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = wrap.clientWidth * dpr;
      this.canvas.height = wrap.clientHeight * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const start = (x, y) => {
      this.dragging = true;
      this.autoRotate = false;
      this.syncAutoBtn();
      this.lastX = x;
      this.lastY = y;
    };

    const move = (x, y) => {
      if (!this.dragging) return;
      this.targetYaw += (x - this.lastX) * 0.008;
      this.targetPitch = Math.max(0.08, Math.min(1.25, this.targetPitch + (y - this.lastY) * 0.007));
      this.lastX = x;
      this.lastY = y;
    };

    const end = () => {
      this.dragging = false;
    };

    this.canvas.addEventListener('mousedown', e => start(e.clientX, e.clientY));
    window.addEventListener('mousemove', e => move(e.clientX, e.clientY));
    window.addEventListener('mouseup', end);
    this.canvas.addEventListener('touchstart', e => {
      if (e.touches[0]) start(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    this.canvas.addEventListener('touchmove', e => {
      if (e.touches[0]) move(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    this.canvas.addEventListener('touchend', end);

    const loop = () => {
      if (this.autoRotate && !this.dragging) this.targetYaw += 0.004;
      this.yaw += (this.targetYaw - this.yaw) * 0.1;
      this.pitch += (this.targetPitch - this.pitch) * 0.1;
      if (this.dropAnim < 1) this.dropAnim = Math.min(1, this.dropAnim + 0.06);
      if (Store.state.activeStep === 4) this.draw();
      requestAnimationFrame(loop);
    };
    loop();
  },

  triggerDrop() {
    this.dropAnim = 0.2;
  },

  setView(v) {
    this.autoRotate = false;
    this.syncAutoBtn();
    if (v === 'iso') {
      this.targetYaw = -0.58;
      this.targetPitch = 0.36;
    } else if (v === 'side') {
      this.targetYaw = 0.02;
      this.targetPitch = 0.12;
    } else if (v === 'top') {
      this.targetYaw = -0.3;
      this.targetPitch = 1.2;
    }
  },

  toggleAuto() {
    this.autoRotate = !this.autoRotate;
    this.syncAutoBtn();
  },

  syncAutoBtn() {
    const b = document.getElementById('btn-auto-rotate');
    if (!b) return;
    b.className = this.autoRotate
      ? 'px-2.5 py-1 rounded-lg bg-[#f6a80e] text-[#0c234b] text-[11px] font-black shadow'
      : 'px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-[11px] font-extrabold border border-white/15';
  },

  project(x, y, z, w, h, scale) {
    const cy = Math.cos(this.yaw);
    const sy = Math.sin(this.yaw);
    const cp = Math.cos(this.pitch);
    const sp = Math.sin(this.pitch);
    const rx = x * cy - z * sy;
    const rz = x * sy + z * cy;
    const ry = y * cp - rz * sp;
    const rz2 = y * sp + rz * cp;
    const fov = 14 / (14 + rz2 * 0.45);
    return {
      x: w / 2 + rx * scale * fov,
      y: h * 0.56 - ry * scale * fov,
      z: rz2
    };
  },

  drawBox(ctx, cx, cy, cz, dx, dy, dz, color, alpha, w, h, scale, isDrum, isHL) {
    const hx = dx / 2;
    const hy = dy / 2;
    const hz = dz / 2;

    const pts = [
      [-hx, -hy, -hz], [hx, -hy, -hz], [hx, hy, -hz], [-hx, hy, -hz],
      [-hx, -hy, hz], [hx, -hy, hz], [hx, hy, hz], [-hx, hy, hz]
    ].map(p => this.project(cx + p[0], cy + p[1], cz + p[2], w, h, scale));

    const faces = [
      { idx: [4, 5, 6, 7], s: 1 },
      { idx: [0, 1, 2, 3], s: 0.72 },
      { idx: [0, 4, 7, 3], s: 0.85 },
      { idx: [1, 5, 6, 2], s: 0.78 },
      { idx: [3, 2, 6, 7], s: 1.15 }
    ];

    faces.sort((a, b) =>
      (b.idx.reduce((s, i) => s + pts[i].z, 0) / 4) -
      (a.idx.reduce((s, i) => s + pts[i].z, 0) / 4)
    );

    faces.forEach(f => {
      ctx.beginPath();
      ctx.moveTo(pts[f.idx[0]].x, pts[f.idx[0]].y);
      for (let i = 1; i < 4; i++) {
        ctx.lineTo(pts[f.idx[i]].x, pts[f.idx[i]].y);
      }
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.globalAlpha = Math.min(1, alpha * f.s);
      ctx.fill();
      ctx.strokeStyle = isHL ? '#ffffff' : 'rgba(12,35,75,0.35)';
      ctx.lineWidth = isHL ? 1.8 : 0.8;
      ctx.stroke();
    });

    if (isDrum) {
      const tc = this.project(cx, cy + hy + 0.02, cz, w, h, scale);
      ctx.beginPath();
      ctx.arc(tc.x, tc.y, Math.max(3, scale * dx * 0.3), 0, Math.PI * 2);
      ctx.fillStyle = '#0c234b';
      ctx.globalAlpha = 0.85;
      ctx.fill();
      ctx.strokeStyle = '#f6e57b';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    ctx.globalAlpha = 1;
  },

  draw() {
    const ctx = this.ctx;
    const wrap = document.getElementById('canvas-3d-wrap');
    if (!ctx || !wrap) return;

    const w = wrap.clientWidth;
    const h = wrap.clientHeight;
    ctx.clearRect(0, 0, w, h);

    const calc = Calc.containerSummary();
    const L = calc.spec.length;
    const W = calc.spec.width;
    const H = calc.spec.height;
    const scale = Math.min(w / (L + 3.2), h / (H + 2.8)) * 0.92;

    // Ground Grid
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let gx = -5; gx <= 5; gx++) {
      const p1 = this.project(gx, -H / 2 - 0.05, -3.5, w, h, scale);
      const p2 = this.project(gx, -H / 2 - 0.05, 3.5, w, h, scale);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }

    // Container Wireframe Points & Floor
    const cPts = [
      [-L / 2, -H / 2, -W / 2], [L / 2, -H / 2, -W / 2], [L / 2, H / 2, -W / 2], [-L / 2, H / 2, -W / 2],
      [-L / 2, -H / 2, W / 2], [L / 2, -H / 2, W / 2], [L / 2, H / 2, W / 2], [-L / 2, H / 2, W / 2]
    ].map(p => this.project(p[0], p[1], p[2], w, h, scale));

    ctx.beginPath();
    ctx.moveTo(cPts[0].x, cPts[0].y);
    ctx.lineTo(cPts[1].x, cPts[1].y);
    ctx.lineTo(cPts[5].x, cPts[5].y);
    ctx.lineTo(cPts[4].x, cPts[4].y);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fill();

    // Cargo Blocks
    const blocks = [];
    let cursorX = -L / 2 + 0.35;
    const usableL = L - 0.7;
    const denom = Math.max(calc.maxPayload, calc.totalGrossKg, 1);

    calc.rows.forEach(r => {
      if (r.qty <= 0) return;
      const share = Math.min(1, r.lineGrossKg / denom);
      const segLen = Math.max(0.45, share * usableL);
      const cols = Math.max(1, Math.min(6, Math.round(segLen / 0.58)));
      const stepX = segLen / cols;
      const rowsZ = r.fp?.type === 'drum' ? 3 : 4;
      const layersY = r.fp?.type === 'drum' ? 1 : 2;
      const isHL = this.highlightRowId === r.item.id;

      for (let ix = 0; ix < cols; ix++) {
        const bx = cursorX + ix * stepX + stepX / 2;
        if (bx > L / 2 - 0.25) break;
        for (let iz = 0; iz < rowsZ; iz++) {
          const bz = -W / 2 + 0.28 + (iz + 0.5) * ((W - 0.56) / rowsZ);
          for (let iy = 0; iy < layersY; iy++) {
            const bh = r.fp?.type === 'drum' ? 1.15 : 0.72;
            const by = -H / 2 + bh / 2 + iy * (bh + 0.06) + (1 - this.dropAnim) * 1.3;
            blocks.push({
              bx,
              by,
              bz,
              dx: Math.min(0.48, stepX * 0.85),
              dy: bh,
              dz: ((W - 0.65) / rowsZ) * 0.85,
              color: r.color,
              isDrum: r.fp?.type === 'drum',
              isHL,
              depth: this.project(bx, by, bz, w, h, scale).z
            });
          }
        }
      }
      cursorX += segLen + 0.08;
    });

    blocks.sort((a, b) => b.depth - a.depth);
    blocks.forEach(b =>
      this.drawBox(ctx, b.bx, b.by, b.bz, b.dx, b.dy, b.dz, b.color, b.isHL ? 1 : 0.88, w, h, scale, b.isDrum, b.isHL)
    );

    // Container Edges
    const edges = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7]
    ];
    ctx.strokeStyle = calc.fillPct > 100 ? '#f43f5e' : 'rgba(246,168,14,0.8)';
    ctx.lineWidth = 2;
    edges.forEach(([a, b]) => {
      ctx.beginPath();
      ctx.moveTo(cPts[a].x, cPts[a].y);
      ctx.lineTo(cPts[b].x, cPts[b].y);
      ctx.stroke();
    });
  }
};