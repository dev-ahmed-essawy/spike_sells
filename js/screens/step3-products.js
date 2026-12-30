/* =========================================================================
   STEP 3 SCREEN: FINISHED PRODUCTS (UI + FULL CRUD + CONTAINER ADDITION)
   ========================================================================= */
const Step3Screen = {
  fpFilter: 'all',
  fpEditId: null,
  fpDraft: null,

  mount() {
    const panel = document.getElementById('step-3-panel');
    if (!panel) return;

    panel.innerHTML = `
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-extrabold">الخطوة 3 من 5 — خلطة الزيت + مواد التغليف</span>
          <h2 class="text-xl sm:text-2xl font-black text-[#0c234b] mt-1">المنتجات النهائية / التامة (الجاهزة للشحن)</h2>
          <p class="text-xs text-slate-500">كل منتج يجمع خلطة زيت ومواد تغليف، ويحسب تكلفة الإنتاج والوزن القائم تلقائياً، مع تحكم كامل (إضافة، تعديل، نسخ، حذف).</p>
        </div>
        <button data-action="open-fp-modal" class="btn-spring inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#f6a80e] hover:bg-amber-400 text-[#0c234b] text-xs sm:text-sm font-black shadow-lg">
          <span>✨</span>
          <span>+ إنشاء منتج نهائي جديد</span>
        </button>
      </div>

      <!-- Filter Bar -->
      <div class="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs">
        <div class="flex flex-wrap items-center gap-1.5" id="fp-filter-pills">
          <button data-action="set-fp-filter" data-val="all" class="px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition">الكل</button>
          <button data-action="set-fp-filter" data-val="drum" class="px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition">براميل</button>
          <button data-action="set-fp-filter" data-val="jerrycan" class="px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition">جراكن</button>
          <button data-action="set-fp-filter" data-val="carton" class="px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition">كراتين</button>
        </div>
        <div class="flex flex-wrap items-center gap-2 flex-1 sm:flex-initial justify-end">
          <select id="fp-blend-filter" class="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#0c234b] max-w-[200px]"></select>
          <input type="text" id="fp-search" placeholder="🔍 بحث باسم المنتج أو السعة..." class="w-full sm:w-56 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3 py-1.5 text-xs font-bold outline-none focus:border-[#0c234b]">
        </div>
      </div>

      <div id="fp-gallery-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"></div>

      <div class="flex items-center justify-between pt-2">
        <button data-action="go-step" data-step="2" class="btn-spring px-5 py-3 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-extrabold">→ الخطوة السابقة: التغليف</button>
        <button data-action="go-step" data-step="4" class="btn-spring inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#0c234b] hover:bg-[#16366b] text-[#f6a80e] text-sm font-black shadow-lg">
          <span>الخطوة التالية: الحاوية 3D والتسعير</span>
          <span>←</span>
        </button>
      </div>
    `;
  },

  render() {
    const st = Store.state;
    const qc = st.quoteCurrency;

    document.querySelectorAll('#fp-filter-pills button').forEach(b => {
      const act = b.dataset.val === this.fpFilter;
      b.className = `px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition ${
        act ? 'bg-[#0c234b] text-[#f6a80e]' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
      }`;
    });

    const bf = document.getElementById('fp-blend-filter');
    const curBf = bf?.value || 'all';
    if (bf) {
      bf.innerHTML =
        `<option value="all">جميع الخلطات</option>` +
        st.blends
          .map(b => `<option value="${b.id}" ${b.id === curBf ? 'selected' : ''}>${esc(b.name)}</option>`)
          .join('');
    }

    const q = (document.getElementById('fp-search')?.value || '').trim().toLowerCase();
    const list = st.finishedProducts.filter(
      fp =>
        (this.fpFilter === 'all' || fp.type === this.fpFilter) &&
        (curBf === 'all' || fp.blendId === curBf) &&
        (!q || fp.name.toLowerCase().includes(q) || fp.literLabel.toLowerCase().includes(q))
    );

    const grid = document.getElementById('fp-gallery-grid');
    if (!grid) return;

    grid.innerHTML = list.length
      ? list.map(fp => {
          const m = Calc.fpCalc(fp, qc);
          const inCont = st.container.items.find(i => i.fpId === fp.id);
          return `
            <div class="studio-card p-5 flex flex-col justify-between space-y-4">
              <div class="flex items-start gap-3.5">
                <div class="w-16 h-16 shrink-0 bg-slate-50 rounded-2xl border border-slate-100 p-1">${SVGLib.byType(fp.type, fp.bottleCount)}</div>
                <div class="flex-1 min-w-0">
                  <div class="flex items-center justify-between gap-1">
                    <span class="px-2 py-0.5 rounded-lg bg-[#0c234b] text-[#f6a80e] text-[10px] font-black font-num">${esc(fp.literLabel)}</span>
                    ${inCont ? `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">✓ في الحاوية (${inCont.qty})</span>` : ''}
                  </div>
                  <h4 class="text-xs sm:text-sm font-black font-num text-[#0c234b] mt-1 truncate" dir="ltr">${esc(fp.name)}</h4>
                  <div class="text-[11px] font-bold text-slate-500 mt-0.5">صافي: <span class="font-num">${m.netKg} kg</span> • قائم: <span class="font-num text-sky-700">${m.grossKg.toFixed(2)} kg</span></div>
                </div>
              </div>
              <div class="grid grid-cols-3 gap-2 bg-slate-50 rounded-2xl p-2.5 text-center border border-slate-100">
                <div>
                  <div class="text-[10px] text-slate-400 font-bold">الزيت</div>
                  <div class="text-xs font-extrabold font-num text-slate-700" dir="ltr">${Calc.fmtMoney(m.oilCost, qc, 2)}</div>
                </div>
                <div>
                  <div class="text-[10px] text-slate-400 font-bold">التغليف</div>
                  <div class="text-xs font-extrabold font-num text-slate-700" dir="ltr">${Calc.fmtMoney(m.packCost, qc, 2)}</div>
                </div>
                <div class="bg-white rounded-xl py-0.5 shadow-xs">
                  <div class="text-[10px] text-[#0c234b] font-extrabold">تكلفة الإنتاج</div>
                  <div class="text-xs font-black font-num text-[#0c234b]" dir="ltr">${Calc.fmtMoney(m.prodCost, qc, 2)}</div>
                </div>
              </div>
              <div class="flex items-center gap-1.5">
                <button data-action="add-fp-to-container" data-id="${fp.id}" class="btn-spring flex-1 py-2.5 rounded-xl bg-[#0c234b] hover:bg-[#16366b] text-[#f6a80e] text-xs font-black shadow-sm">+ أضف للحاوية</button>
                <button data-action="edit-fp" data-id="${fp.id}" class="btn-spring px-2.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs" title="تعديل">✏️</button>
                <button data-action="dup-fp" data-id="${fp.id}" class="btn-spring px-2.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs" title="نسخ">📋</button>
                <button data-action="del-fp" data-id="${fp.id}" class="btn-spring px-2.5 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-600 text-xs font-black" title="حذف">🗑️</button>
              </div>
            </div>`;
        }).join('')
      : `<div class="col-span-3 text-center py-10 text-xs font-bold text-slate-400">لا توجد منتجات نهائية مطابقة</div>`;
  },

  /* ==================== FINISHED PRODUCTS CRUD ==================== */
  openFpModal(id = null) {
    this.fpEditId = id;
    const ex = id ? Store.state.finishedProducts.find(p => p.id === id) : null;
    this.fpDraft = ex
      ? JSON.parse(JSON.stringify(ex))
      : {
          id: genId('fp'),
          name: Store.state.blends[0]?.name || 'SPIKELUBE PRODUCT',
          blendId: Store.state.blends[0]?.id || '',
          type: 'jerrycan',
          literLabel: '20L',
          netWeightKg: 17.8,
          extraProdCost: 0,
          extraProdCurr: 'EGP'
        };

    if (!ex) Step2Screen.initTypeDefaults(this.fpDraft, 'jerrycan');

    document.getElementById('fpm-title').textContent = ex ? '✏️ تعديل المنتج النهائي' : '✨ إنشاء منتج نهائي جديد';
    document.getElementById('fpm-blend').innerHTML = Store.state.blends
      .map(
        b =>
          `<option value="${b.id}" ${b.id === this.fpDraft.blendId ? 'selected' : ''}>${esc(b.name)} (${Calc.fmtMoney(
            Calc.blendPricePerKg(b.id),
            Store.state.quoteCurrency,
            2
          )}/kg)</option>`
      )
      .join('');
    document.getElementById('fpm-template-fill').innerHTML =
      `<option value="">اختر قالباً للتعبئة السريعة...</option>` +
      Store.state.packTemplates
        .map(t => `<option value="${t.id}">${esc(t.name)} (${esc(t.literLabel)})</option>`)
        .join('');

    document.getElementById('fpm-name').value = this.fpDraft.name;
    document.getElementById('fpm-type').value = this.fpDraft.type;
    document.getElementById('fpm-liter').value = this.fpDraft.literLabel;
    document.getElementById('fpm-net-kg').value = this.fpDraft.netWeightKg;
    document.getElementById('fpm-extra-cost').value = this.fpDraft.extraProdCost || 0;
    document.getElementById('fpm-extra-curr').value = this.fpDraft.extraProdCurr || 'EGP';

    this.syncFpModal(true);
    Overlays.openModal('fp-modal');
  },

  syncFpModal(rebuildPickers = false) {
    const d = this.fpDraft;
    if (!d) return;

    d.name = document.getElementById('fpm-name').value.trim();
    d.blendId = document.getElementById('fpm-blend').value;
    d.literLabel = document.getElementById('fpm-liter').value.trim();
    d.netWeightKg = safeNum(document.getElementById('fpm-net-kg').value, 0);
    d.extraProdCost = safeNum(document.getElementById('fpm-extra-cost').value, 0);
    d.extraProdCurr = document.getElementById('fpm-extra-curr').value;

    if (rebuildPickers) {
      document.getElementById('fpm-3d-preview').innerHTML = SVGLib.byType(d.type, d.bottleCount);
      Step2Screen.renderPackPickersInto(document.getElementById('fpm-pack-pickers'), d, 'fp');
    }

    const qc = Store.state.quoteCurrency;
    const m = Calc.fpCalc(d, qc);

    document.getElementById('fpm-oil-badge').textContent = Calc.fmtMoney(m.oilCost, qc, 2);
    document.getElementById('fpm-pack-badge').textContent = Calc.fmtMoney(m.packCost, qc, 2);
    document.getElementById('fpm-sum-oil').textContent = Calc.fmtMoney(m.oilCost, qc, 2);
    document.getElementById('fpm-sum-pack').textContent = Calc.fmtMoney(m.packCost, qc, 2);
    document.getElementById('fpm-sum-gross').textContent = `${m.grossKg.toFixed(2)} kg`;
    document.getElementById('fpm-sum-total').textContent = Calc.fmtMoney(m.prodCost, qc, 2);
  },

  saveFpModal() {
    this.syncFpModal(false);
    if (!this.fpDraft.name) return Overlays.toast('يرجى إدخال اسم المنتج', 'error');

    if (this.fpEditId) {
      const i = Store.state.finishedProducts.findIndex(p => p.id === this.fpEditId);
      if (i !== -1) Store.state.finishedProducts[i] = JSON.parse(JSON.stringify(this.fpDraft));
    } else {
      Store.state.finishedProducts.unshift(JSON.parse(JSON.stringify(this.fpDraft)));
    }

    Store.save();
    Overlays.closeModal('fp-modal');
    App.renderAll();
    Overlays.toast('تم حفظ المنتج النهائي بنجاح!');
  },

  dupFp(id) {
    const o = Store.state.finishedProducts.find(p => p.id === id);
    if (!o) return;
    Store.state.finishedProducts.unshift({
      ...JSON.parse(JSON.stringify(o)),
      id: genId('fp'),
      name: o.name + ' (Copy)'
    });
    Store.save();
    App.renderAll();
    Overlays.toast('تم نسخ المنتج النهائي');
  },

  delFp(id) {
    const o = Store.state.finishedProducts.find(p => p.id === id);
    if (!o) return;
    const inCont = Store.state.container.items.some(i => i.fpId === id);
    const msg = inCont
      ? `المنتج "${o.name}" محمّل حالياً في الحاوية. هل تريد حذفه وإزالته من الحاوية؟`
      : `هل تريد حذف المنتج "${o.name}" نهائياً؟`;

    Overlays.askConfirm(msg, () => {
      Store.state.finishedProducts = Store.state.finishedProducts.filter(p => p.id !== id);
      Store.state.container.items = Store.state.container.items.filter(i => i.fpId !== id);
      Store.save();
      App.renderAll();
      Overlays.toast('تم حذف المنتج النهائي بأمان');
    });
  },

  addFpToContainer(fpId) {
    const fp = Store.state.finishedProducts.find(p => p.id === fpId);
    if (!fp) return;
    Store.state.container.items.push({
      id: genId('ci'),
      fpId,
      qty: fp.type === 'drum' ? 20 : 100,
      profitPct: 15,
      manualPrice: null
    });
    Store.save();
    Container3D.triggerDrop();
    App.renderAll();
    Overlays.toast(`تمت إضافة "${fp.name} (${fp.literLabel})" إلى الحاوية!`);
  }
};