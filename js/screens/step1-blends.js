/* =========================================================================
   STEP 1 SCREEN: RAW MATERIALS & OIL BLENDS (UI + FULL CRUD)
   ========================================================================= */
const Step1Screen = {
  rawFilter: 'all',
  rawTonMode: false,
  rawEditId: null,
  blendEditId: null,
  blendDraft: null,

  mount() {
    const panel = document.getElementById('step-1-panel');
    if (!panel) return;

    panel.innerHTML = `
      <div class="relative overflow-hidden rounded-3xl bg-gradient-to-l from-[#0c234b] via-[#16366b] to-[#0c234b] text-white p-5 sm:p-6 shadow-xl">
        <div class="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#f6a80e] text-[11px] font-extrabold">الخطوة 1 من 5 — قاعدة التسعير</span>
            <h2 class="text-xl sm:text-2xl font-black mt-1">المواد الخام وخلطات الزيوت (بالكيلوجرام)</h2>
            <p class="text-xs sm:text-sm text-slate-200 mt-1">تحكم كامل (إضافة، تعديل، نسخ، حذف) في زيوت الأساس والإضافات والخلطات؛ تغيير سعر أي خامة يُحدّث جميع الخلطات والمنتجات تلقائياً.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button data-action="open-raw-modal" class="btn-spring px-4 py-2.5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs font-black">
              + إضافة خامة زيت/إضافة
            </button>
            <button data-action="open-blend-modal" class="btn-spring px-4 py-2.5 rounded-2xl bg-[#f6a80e] hover:bg-amber-400 text-[#0c234b] text-xs font-black shadow-lg">
              + إضافة خلطة جديدة
            </button>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <!-- Raw Materials (5 cols) -->
        <div class="lg:col-span-5 studio-card p-5 space-y-4">
          <div class="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h3 class="text-sm font-black text-[#0c234b]">🛢️ قاعدة المواد الخام (زيوت أساس + إضافات)</h3>
              <p class="text-[11px] text-slate-500">تعديل السعر بالكيلو أو بالطن يعكس التغيير فوراً</p>
            </div>
            <button data-action="open-raw-modal" class="btn-spring px-3 py-1.5 rounded-xl bg-[#0c234b] text-[#f6a80e] text-xs font-black">+ جديد</button>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-1 bg-slate-100 p-1 rounded-xl" id="raw-filter-pills">
              <button data-action="set-raw-filter" data-val="all" class="px-3 py-1 rounded-lg text-[11px] font-extrabold transition">الكل</button>
              <button data-action="set-raw-filter" data-val="base_oil" class="px-3 py-1 rounded-lg text-[11px] font-extrabold transition">زيوت أساس</button>
              <button data-action="set-raw-filter" data-val="additive" class="px-3 py-1 rounded-lg text-[11px] font-extrabold transition">إضافات</button>
            </div>
            <label class="inline-flex items-center gap-1.5 cursor-pointer text-[11px] font-extrabold text-slate-600 bg-slate-50 px-2.5 py-1.5 rounded-xl border border-slate-200">
              <input type="checkbox" id="raw-ton-toggle" data-action="toggle-raw-ton" class="accent-[#0c234b]">
              <span>عرض بالطن</span>
            </label>
          </div>

          <input type="text" id="raw-search" placeholder="🔍 بحث باسم الخامة..." class="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3 py-2 text-xs font-bold outline-none focus:border-[#0c234b]">

          <div id="raw-materials-list" class="space-y-2.5 max-h-[540px] overflow-y-auto pl-1"></div>
        </div>

        <!-- Oil Blends (7 cols) -->
        <div class="lg:col-span-7 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="text-base font-black text-[#0c234b]">🧪 خلطات الزيوت (SPIKELUBE)</h3>
            <div class="flex items-center gap-2">
              <input type="text" id="blend-search" placeholder="🔍 بحث في الخلطات..." class="w-44 sm:w-56 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold outline-none focus:border-[#0c234b]">
              <span id="blends-count-pill" class="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-extrabold text-slate-600">6 خلطات</span>
            </div>
          </div>
          <div id="blends-grid" class="grid grid-cols-1 sm:grid-cols-2 gap-4"></div>
        </div>
      </div>

      <div class="flex justify-end pt-2">
        <button data-action="go-step" data-step="2" class="btn-spring inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#0c234b] hover:bg-[#16366b] text-[#f6a80e] text-sm font-black shadow-lg">
          <span>الخطوة التالية: مواد التغليف والتعبئة</span>
          <span>←</span>
        </button>
      </div>
    `;
  },

  render() {
    const st = Store.state;
    const qc = st.quoteCurrency;

    document.querySelectorAll('#raw-filter-pills button').forEach(b => {
      const act = b.dataset.val === this.rawFilter;
      b.className = `px-3 py-1 rounded-lg text-[11px] font-extrabold transition ${
        act ? 'bg-[#0c234b] text-[#f6a80e]' : 'text-slate-600 hover:bg-slate-200'
      }`;
    });

    const rq = (document.getElementById('raw-search')?.value || '').trim().toLowerCase();
    const raws = st.rawMaterials.filter(
      r => (this.rawFilter === 'all' || r.type === this.rawFilter) && (!rq || r.name.toLowerCase().includes(rq))
    );

    const rawListEl = document.getElementById('raw-materials-list');
    if (rawListEl) {
      rawListEl.innerHTML = raws.length
        ? raws.map(rm => {
            const priceDisp = this.rawTonMode
              ? Calc.fmtMoney(rm.pricePerKg * 1000, rm.currency, 0) + ' / طن'
              : Calc.fmtMoney(rm.pricePerKg, rm.currency, 2) + ' / كجم';
            return `
              <div class="p-3 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-amber-300 transition flex items-center justify-between gap-2">
                <div class="min-w-0">
                  <div class="text-xs font-black font-num text-[#0c234b] truncate" dir="ltr">${esc(rm.name)}</div>
                  <div class="flex items-center gap-2 mt-1">
                    <span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                      rm.type === 'base_oil' ? 'bg-sky-100 text-sky-900' : 'bg-amber-100 text-amber-900'
                    }">${rm.type === 'base_oil' ? 'زيت أساس' : 'إضافة'}</span>
                    <span class="text-xs font-black font-num text-emerald-700" dir="ltr">${priceDisp}</span>
                  </div>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                  <button data-action="edit-raw" data-id="${rm.id}" class="px-2 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-[#0c234b] hover:text-white text-[11px] font-bold transition" title="تعديل">✏️</button>
                  <button data-action="dup-raw" data-id="${rm.id}" class="px-2 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-200 text-[11px] font-bold transition" title="نسخ">📋</button>
                  <button data-action="del-raw" data-id="${rm.id}" class="px-2 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-600 text-[11px] font-black transition" title="حذف">🗑️</button>
                </div>
              </div>`;
          }).join('')
        : `<div class="text-center py-8 text-xs font-bold text-slate-400">لا توجد خامات مطابقة</div>`;
    }

    const bq = (document.getElementById('blend-search')?.value || '').trim().toLowerCase();
    const blends = st.blends.filter(b => !bq || b.name.toLowerCase().includes(bq));

    const countEl = document.getElementById('blends-count-pill');
    if (countEl) countEl.textContent = `${blends.length} خلطات`;

    const blendsGridEl = document.getElementById('blends-grid');
    if (blendsGridEl) {
      blendsGridEl.innerHTML = blends.length
        ? blends.map(bl => {
            const pQC = Calc.blendPricePerKg(bl.id, qc);
            const pUSD = Calc.blendPricePerKg(bl.id, 'USD');
            let basePct = 0;
            let addPct = 0;
            (bl.components || []).forEach(c => {
              const rm = st.rawMaterials.find(r => r.id === c.rawId);
              if (rm?.type === 'additive') addPct += safeNum(c.pct);
              else basePct += safeNum(c.pct);
            });
            const sum = Math.round((basePct + addPct) * 10) / 10;
            return `
              <div class="studio-card p-5 flex flex-col justify-between space-y-4">
                <div class="flex items-start justify-between gap-2">
                  <div class="flex items-center gap-3 min-w-0">
                    <div class="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-200 p-1.5 shrink-0">${SVGLib.oilDrop3D()}</div>
                    <div class="min-w-0">
                      <h4 class="text-xs sm:text-sm font-black font-num text-[#0c234b] truncate" dir="ltr">${esc(bl.name)}</h4>
                      <span class="text-[11px] font-bold ${sum === 100 ? 'text-emerald-600' : 'text-rose-600'}">${
                        sum === 100 ? '✓ تركيبة موزونة 100%' : `⚠️ المجموع ${sum}%`
                      }</span>
                    </div>
                  </div>
                </div>
                <div class="space-y-1.5">
                  <div class="flex justify-between text-[11px] font-bold text-slate-500">
                    <span>زيوت أساس: <strong class="text-[#0c234b] font-num">${basePct.toFixed(0)}%</strong></span>
                    <span>إضافات: <strong class="text-amber-700 font-num">${addPct.toFixed(0)}%</strong></span>
                  </div>
                  <div class="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden flex">
                    <div style="width:${Math.min(100, basePct)}%" class="bg-[#0c234b] h-full"></div>
                    <div style="width:${Math.min(100, addPct)}%" class="bg-[#f6a80e] h-full"></div>
                  </div>
                </div>
                <div class="flex items-center justify-between pt-2 border-t border-slate-100">
                  <div>
                    <div class="text-[10px] font-bold text-slate-400">سعر الكيلوجرام</div>
                    <div class="text-base font-black font-num text-[#0c234b]" dir="ltr">${Calc.fmtMoney(pQC, qc, 2)} <span class="text-[10px] font-bold text-slate-400">/kg</span></div>
                    ${qc !== 'USD' ? `<div class="text-[10px] font-bold font-num text-slate-400" dir="ltr">(${Calc.fmtMoney(pUSD, 'USD', 2)}/kg)</div>` : ''}
                  </div>
                  <div class="flex items-center gap-1">
                    <button data-action="edit-blend" data-id="${bl.id}" class="btn-spring px-2.5 py-2 rounded-xl bg-slate-100 hover:bg-[#0c234b] hover:text-[#f6a80e] text-[#0c234b] text-xs font-extrabold transition">تعديل</button>
                    <button data-action="dup-blend" data-id="${bl.id}" class="btn-spring px-2 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs" title="نسخ">📋</button>
                    <button data-action="del-blend" data-id="${bl.id}" class="btn-spring px-2 py-2 rounded-xl bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-600 text-xs font-black" title="حذف">🗑️</button>
                  </div>
                </div>
              </div>`;
          }).join('')
        : `<div class="col-span-2 text-center py-10 text-xs font-bold text-slate-400">لا توجد خلطات مطابقة</div>`;
    }
  },

  /* ==================== RAW MATERIALS CRUD ==================== */
  openRawModal(id = null) {
    this.rawEditId = id;
    const rm = id ? Store.state.rawMaterials.find(r => r.id === id) : null;
    document.getElementById('rm-modal-title').textContent = rm ? '✏️ تعديل خامة' : '🛢️ إضافة خامة جديدة';
    document.getElementById('rm-name').value = rm ? rm.name : '';
    document.getElementById('rm-type').value = rm ? rm.type : 'base_oil';
    document.getElementById('rm-curr').value = rm ? rm.currency : 'USD';
    document.getElementById('rm-price-kg').value = rm ? rm.pricePerKg : 1.00;
    document.getElementById('rm-price-ton').value = rm ? Number((rm.pricePerKg * 1000).toFixed(2)) : 1000;
    Overlays.openModal('raw-modal');
  },

  saveRawModal() {
    const name = document.getElementById('rm-name').value.trim();
    if (!name) return Overlays.toast('يرجى إدخال اسم الخامة', 'error');

    const obj = {
      id: this.rawEditId || genId('rm'),
      name,
      type: document.getElementById('rm-type').value,
      currency: document.getElementById('rm-curr').value,
      pricePerKg: Math.max(0, safeNum(document.getElementById('rm-price-kg').value, 0))
    };

    if (this.rawEditId) {
      const i = Store.state.rawMaterials.findIndex(r => r.id === this.rawEditId);
      if (i !== -1) Store.state.rawMaterials[i] = obj;
      const dep = Store.state.blends.filter(b => b.components.some(c => c.rawId === obj.id)).length;
      Overlays.toast(`تم تحديث الخامة وإعادة تسعير ${dep} خلطات تلقائياً!`);
    } else {
      Store.state.rawMaterials.unshift(obj);
      Overlays.toast('تمت إضافة الخامة بنجاح!');
    }

    Store.save();
    Overlays.closeModal('raw-modal');
    App.renderAll();
  },

  dupRaw(id) {
    const o = Store.state.rawMaterials.find(r => r.id === id);
    if (!o) return;
    Store.state.rawMaterials.unshift({ ...o, id: genId('rm'), name: o.name + ' (Copy)' });
    Store.save();
    App.renderAll();
    Overlays.toast('تم نسخ الخامة بنجاح');
  },

  delRaw(id) {
    const o = Store.state.rawMaterials.find(r => r.id === id);
    if (!o) return;
    const usedIn = Store.state.blends.filter(b => b.components.some(c => c.rawId === id)).length;
    const msg = usedIn > 0
      ? `الخامة "${o.name}" مستخدمة في ${usedIn} خلطات. هل تريد حذفها وإزالتها من تلك الخلطات؟`
      : `هل تريد حذف الخامة "${o.name}" نهائياً؟`;

    Overlays.askConfirm(msg, () => {
      Store.state.rawMaterials = Store.state.rawMaterials.filter(r => r.id !== id);
      Store.state.blends.forEach(b => {
        b.components = b.components.filter(c => c.rawId !== id);
      });
      Store.save();
      App.renderAll();
      Overlays.toast('تم حذف الخامة بأمان');
    });
  },

  /* ==================== OIL BLENDS CRUD ==================== */
  openBlendModal(id = null) {
    this.blendEditId = id;
    const ex = id ? Store.state.blends.find(b => b.id === id) : null;
    this.blendDraft = ex
      ? JSON.parse(JSON.stringify(ex))
      : {
          id: genId('bl'),
          name: 'SPIKELUBE NEW OIL',
          components: Store.state.rawMaterials[0] ? [{ rawId: Store.state.rawMaterials[0].id, pct: 100 }] : [],
          useOptional: false,
          density: 0.88,
          lossPct: 0.5,
          blendCostPerKg: 0
        };

    document.getElementById('bm-title').textContent = ex ? '✏️ تعديل تركيبة الخلطة' : '🧪 إضافة خلطة جديدة';
    document.getElementById('bm-name').value = this.blendDraft.name;
    document.getElementById('bm-use-opt').checked = !!this.blendDraft.useOptional;
    document.getElementById('bm-density').value = this.blendDraft.density ?? 0.88;
    document.getElementById('bm-loss').value = this.blendDraft.lossPct ?? 0.5;
    document.getElementById('bm-extra').value = this.blendDraft.blendCostPerKg ?? 0;
    document.getElementById('bm-opt-body').classList.add('hidden');

    this.renderBlendRows();
    this.updateBlendLive();
    Overlays.openModal('blend-modal');
  },

  renderBlendRows() {
    document.getElementById('bm-rows').innerHTML = this.blendDraft.components
      .map((c, i) => `
        <div class="flex items-center gap-2">
          <select data-bm-idx="${i}" data-bm-field="rawId" class="bm-inp flex-1 rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold font-num" dir="ltr">
            ${Store.state.rawMaterials
              .map(rm => `<option value="${rm.id}" ${rm.id === c.rawId ? 'selected' : ''}>${esc(rm.name)} (${Calc.fmtMoney(rm.pricePerKg, rm.currency, 2)})</option>`)
              .join('')}
          </select>
          <input type="number" value="${c.pct}" min="0" max="100" step="0.5" data-bm-idx="${i}" data-bm-field="pct" class="bm-inp w-20 rounded-xl border border-slate-300 px-2 py-2 text-xs font-black font-num text-center" dir="ltr">
          <span class="text-xs font-bold text-slate-400">%</span>
          <button data-action="bm-del-row" data-idx="${i}" class="text-rose-500 font-black px-1">&times;</button>
        </div>`)
      .join('');
  },

  addBlendRow() {
    if (!Store.state.rawMaterials[0]) return;
    this.blendDraft.components.push({ rawId: Store.state.rawMaterials[0].id, pct: 0 });
    this.renderBlendRows();
    this.updateBlendLive();
  },

  delBlendRow(idx) {
    this.blendDraft.components.splice(idx, 1);
    this.renderBlendRows();
    this.updateBlendLive();
  },

  updateBlendLive() {
    const sum = this.blendDraft.components.reduce((a, c) => a + safeNum(c.pct), 0);
    const sEl = document.getElementById('bm-pct-sum');
    sEl.textContent = `${sum.toFixed(1)}%`;
    sEl.className = `font-black font-num ${Math.abs(sum - 100) < 0.01 ? 'text-emerald-600' : 'text-rose-600'}`;

    const bar = document.getElementById('bm-pct-bar');
    bar.style.width = `${Math.min(100, sum)}%`;
    bar.className = `h-full transition-all ${
      Math.abs(sum - 100) < 0.01 ? 'bg-emerald-500' : sum > 100 ? 'bg-rose-500' : 'bg-amber-500'
    }`;

    let usd = 0;
    this.blendDraft.components.forEach(c => {
      const rm = Store.state.rawMaterials.find(r => r.id === c.rawId);
      if (rm) usd += (safeNum(c.pct) / 100) * Calc.convert(rm.pricePerKg, rm.currency, 'USD');
    });

    if (document.getElementById('bm-use-opt').checked) {
      usd = usd * (1 + safeNum(document.getElementById('bm-loss').value) / 100) +
            safeNum(document.getElementById('bm-extra').value);
    }

    document.getElementById('bm-live-price').textContent =
      `${Calc.fmtMoney(Calc.convert(usd, 'USD', Store.state.quoteCurrency), Store.state.quoteCurrency, 2)} / kg`;
  },

  balanceBlend100() {
    const comps = this.blendDraft.components;
    if (!comps.length) return;
    const sum = comps.reduce((a, c) => a + safeNum(c.pct), 0);
    if (sum <= 0) {
      comps[0].pct = 100;
    } else {
      let acc = 0;
      for (let i = 0; i < comps.length - 1; i++) {
        comps[i].pct = Math.round((safeNum(comps[i].pct) / sum) * 1000) / 10;
        acc += comps[i].pct;
      }
      comps[comps.length - 1].pct = Math.round((100 - acc) * 10) / 10;
    }
    this.renderBlendRows();
    this.updateBlendLive();
  },

  saveBlendModal() {
    this.blendDraft.name = document.getElementById('bm-name').value.trim() || 'SPIKELUBE BLEND';
    this.blendDraft.useOptional = document.getElementById('bm-use-opt').checked;
    this.blendDraft.density = safeNum(document.getElementById('bm-density').value, 0.88);
    this.blendDraft.lossPct = safeNum(document.getElementById('bm-loss').value, 0);
    this.blendDraft.blendCostPerKg = safeNum(document.getElementById('bm-extra').value, 0);

    if (this.blendEditId) {
      const i = Store.state.blends.findIndex(b => b.id === this.blendEditId);
      if (i !== -1) Store.state.blends[i] = this.blendDraft;
    } else {
      Store.state.blends.unshift(this.blendDraft);
    }

    Store.save();
    Overlays.closeModal('blend-modal');
    App.renderAll();
    Overlays.toast('تم حفظ الخلطة وتحديث الأسعار!');
  },

  dupBlend(id) {
    const o = Store.state.blends.find(b => b.id === id);
    if (!o) return;
    Store.state.blends.unshift({ ...JSON.parse(JSON.stringify(o)), id: genId('bl'), name: o.name + ' (Copy)' });
    Store.save();
    App.renderAll();
    Overlays.toast('تم نسخ الخلطة بنجاح');
  },

  delBlend(id) {
    const o = Store.state.blends.find(b => b.id === id);
    if (!o) return;
    const usedIn = Store.state.finishedProducts.filter(fp => fp.blendId === id).length;
    const msg = usedIn > 0
      ? `الخلطة "${o.name}" مرتبطة بـ ${usedIn} منتجات نهائية. هل تريد حذفها؟`
      : `هل تريد حذف الخلطة "${o.name}" نهائياً؟`;

    Overlays.askConfirm(msg, () => {
      Store.state.blends = Store.state.blends.filter(b => b.id !== id);
      const fallback = Store.state.blends[0]?.id || '';
      Store.state.finishedProducts.forEach(fp => {
        if (fp.blendId === id) fp.blendId = fallback;
      });
      Store.save();
      App.renderAll();
      Overlays.toast('تم حذف الخلطة بأمان');
    });
  }
};
