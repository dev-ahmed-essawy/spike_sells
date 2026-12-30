/* =========================================================================
   STEP 2 SCREEN: PACKAGING MATERIALS & TEMPLATES (UI + FULL CRUD + HELPERS)
   ========================================================================= */
const Step2Screen = {
  step2Tab: 'catalog',
  activePackCat: 'drum_body',
  packEditId: null,
  tplEditId: null,
  tplDraft: null,

  mount() {
    const panel = document.getElementById('step-2-panel');
    if (!panel) return;

    panel.innerHTML = `
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-extrabold">الخطوة 2 من 5 — منفصل عن سعر الزيت</span>
          <h2 class="text-xl sm:text-2xl font-black text-[#0c234b] mt-1">مواد التغليف وقوالب التعبئة (متعدد الأصناف والأسعار)</h2>
        </div>
        <div class="inline-flex bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
          <button data-action="set-s2-tab" data-val="catalog" id="s2-tab-catalog" class="px-4 py-2 rounded-xl text-xs font-black transition">
            📋 خامات التغليف (9 تصنيفات)
          </button>
          <button data-action="set-s2-tab" data-val="templates" id="s2-tab-templates" class="px-4 py-2 rounded-xl text-xs font-black transition">
            📦 قوالب وحدات التعبئة (3D)
          </button>
        </div>
      </div>

      <!-- SUB-TAB A: 9-Category Packaging Materials -->
      <div id="s2-catalog-view" class="studio-card p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div id="pack-9-cats" class="flex flex-wrap items-center gap-1.5"></div>
          <div class="flex items-center gap-2 w-full sm:w-auto">
            <input type="text" id="pack-search" placeholder="🔍 بحث في الخامات..." class="flex-1 sm:w-52 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white px-3 py-2 text-xs font-bold outline-none focus:border-[#0c234b]">
            <button data-action="open-pack-modal" class="btn-spring px-4 py-2 rounded-xl bg-[#0c234b] text-[#f6a80e] text-xs font-black shrink-0">
              + إضافة صنف تغليف
            </button>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-right border-collapse min-w-[700px]">
            <thead>
              <tr class="text-[11px] font-extrabold text-slate-500 bg-slate-50/80 border-b border-slate-200">
                <th class="py-3 px-3">اسم الصنف / الجودة</th>
                <th class="py-3 px-3 w-32 text-center">السعر</th>
                <th class="py-3 px-3 w-32 text-center">الوزن الفارغ (كجم)</th>
                <th class="py-3 px-3 w-36 text-center">المعادل بعملة البيع</th>
                <th class="py-3 px-3 w-44 text-center">إجراءات (تعديل / نسخ / حذف)</th>
              </tr>
            </thead>
            <tbody id="pack-catalog-tbody" class="divide-y divide-slate-100 text-xs"></tbody>
          </table>
        </div>
      </div>

      <!-- SUB-TAB B: Packaging Templates (Full CRUD) -->
      <div id="s2-templates-view" class="hidden space-y-4">
        <div class="flex items-center justify-between">
          <p class="text-xs font-bold text-slate-500">قوالب وحدات تعبئة جاهزة (براميل، جراكن، كراتين) تُستخدم للتعبئة السريعة عند إنشاء المنتجات التامة.</p>
          <button data-action="open-tpl-modal" class="btn-spring px-4 py-2.5 rounded-2xl bg-[#f6a80e] hover:bg-amber-400 text-[#0c234b] text-xs font-black shadow-md">
            + إضافة قالب تعبئة جديد
          </button>
        </div>
        <div id="pack-templates-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"></div>
      </div>

      <div class="flex items-center justify-between pt-2">
        <button data-action="go-step" data-step="1" class="btn-spring px-5 py-3 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-extrabold">→ الخطوة السابقة: الخلطات</button>
        <button data-action="go-step" data-step="3" class="btn-spring inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#0c234b] hover:bg-[#16366b] text-[#f6a80e] text-sm font-black shadow-lg">
          <span>الخطوة التالية: المنتجات النهائية</span>
          <span>←</span>
        </button>
      </div>
    `;
  },

  render() {
    const isCat = this.step2Tab === 'catalog';
    const qc = Store.state.quoteCurrency;

    const tabCat = document.getElementById('s2-tab-catalog');
    const tabTpl = document.getElementById('s2-tab-templates');
    if (tabCat) {
      tabCat.className = `px-4 py-2 rounded-xl text-xs font-black transition ${
        isCat ? 'bg-[#0c234b] text-[#f6a80e]' : 'text-slate-600 hover:bg-slate-100'
      }`;
    }
    if (tabTpl) {
      tabTpl.className = `px-4 py-2 rounded-xl text-xs font-black transition ${
        !isCat ? 'bg-[#0c234b] text-[#f6a80e]' : 'text-slate-600 hover:bg-slate-100'
      }`;
    }

    document.getElementById('s2-catalog-view')?.classList.toggle('hidden', !isCat);
    document.getElementById('s2-templates-view')?.classList.toggle('hidden', isCat);

    const catsEl = document.getElementById('pack-9-cats');
    if (catsEl) {
      catsEl.innerHTML = PACK_CATEGORIES.map(c => {
        const cnt = Store.state.packCatalog.filter(p => p.category === c.id).length;
        const act = c.id === this.activePackCat;
        return `<button data-action="set-pack-cat" data-val="${c.id}" class="px-3 py-1.5 rounded-xl text-[11px] font-extrabold transition inline-flex items-center gap-1.5 ${
          act ? 'bg-[#0c234b] text-[#f6a80e] shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
        }"><span>${c.label}</span><span class="px-1.5 py-0.2 rounded-full text-[10px] font-num ${
          act ? 'bg-white/20 text-white' : 'bg-white text-slate-500'
        }">${cnt}</span></button>`;
      }).join('');
    }

    const q = (document.getElementById('pack-search')?.value || '').trim().toLowerCase();
    const items = Store.state.packCatalog.filter(
      p => p.category === this.activePackCat && (!q || p.name.toLowerCase().includes(q))
    );

    const tbody = document.getElementById('pack-catalog-tbody');
    if (tbody) {
      tbody.innerHTML = items.length
        ? items.map(p => `
            <tr class="hover:bg-slate-50/80 transition">
              <td class="py-3 px-3 font-extrabold text-[#0c234b]">${esc(p.name)}</td>
              <td class="py-3 px-3 text-center font-black font-num text-[#0c234b]" dir="ltr">${Calc.fmtMoney(p.price, p.currency, 2)}</td>
              <td class="py-3 px-3 text-center font-bold font-num text-slate-600" dir="ltr">${safeNum(p.tareKg).toFixed(3)} kg</td>
              <td class="py-3 px-3 text-center font-black font-num text-sky-700" dir="ltr">${Calc.fmtMoney(Calc.convert(p.price, p.currency, qc), qc, 2)}</td>
              <td class="py-3 px-3 text-center">
                <div class="flex items-center justify-center gap-1.5">
                  <button data-action="edit-pack" data-id="${p.id}" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-[#0c234b] hover:text-white text-[11px] font-bold transition">✏️ تعديل</button>
                  <button data-action="dup-pack" data-id="${p.id}" class="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-[11px] font-bold">📋 نسخ</button>
                  <button data-action="del-pack" data-id="${p.id}" class="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-600 text-[11px] font-black">🗑️</button>
                </div>
              </td>
            </tr>`).join('')
        : `<tr><td colspan="5" class="py-8 text-center text-slate-400 font-bold">لا توجد أصناف في هذا التصنيف</td></tr>`;
    }

    const tplGrid = document.getElementById('pack-templates-grid');
    if (tplGrid) {
      tplGrid.innerHTML = Store.state.packTemplates.map(t => {
        const m = Calc.packUnitCalc(t, qc);
        return `
          <div class="studio-card p-5 flex flex-col justify-between space-y-4">
            <div class="flex items-center gap-3.5">
              <div class="w-16 h-16 shrink-0 bg-slate-50 rounded-2xl border border-slate-100 p-1">${SVGLib.byType(t.type, t.bottleCount)}</div>
              <div class="min-w-0">
                <span class="px-2 py-0.5 rounded-lg bg-[#0c234b] text-[#f6a80e] text-[10px] font-black font-num">${esc(t.literLabel)}</span>
                <h4 class="text-xs sm:text-sm font-black text-[#0c234b] mt-1 truncate">${esc(t.name)}</h4>
                <div class="text-[11px] font-bold text-slate-500">الوزن الفارغ: <span class="font-num text-sky-700">${m.tareKg.toFixed(2)} kg</span></div>
              </div>
            </div>
            <div class="flex items-center justify-between pt-3 border-t border-slate-100">
              <div>
                <div class="text-[10px] font-bold text-slate-400">تكلفة التغليف للوحدة</div>
                <div class="text-base font-black font-num text-[#0c234b]" dir="ltr">${Calc.fmtMoney(m.packCost, qc, 2)}</div>
              </div>
              <div class="flex items-center gap-1">
                <button data-action="edit-tpl" data-id="${t.id}" class="btn-spring px-2.5 py-2 rounded-xl bg-slate-100 hover:bg-[#0c234b] hover:text-[#f6a80e] text-[#0c234b] text-xs font-extrabold">تعديل</button>
                <button data-action="dup-tpl" data-id="${t.id}" class="btn-spring px-2 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs">📋</button>
                <button data-action="del-tpl" data-id="${t.id}" class="btn-spring px-2 py-2 rounded-xl bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-600 text-xs font-black">🗑️</button>
              </div>
            </div>
          </div>`;
      }).join('');
    }
  },

  /* ==================== SHARED PACKAGING PICKER HELPERS ==================== */
  firstPack(cat) {
    return Store.state.packCatalog.find(p => p.category === cat)?.id || '';
  },

  packOpts(cat, sel) {
    return Store.state.packCatalog
      .filter(p => p.category === cat)
      .map(p => `<option value="${p.id}" ${p.id === sel ? 'selected' : ''}>${esc(p.name)} (${Calc.fmtMoney(p.price, p.currency, 1)})</option>`)
      .join('');
  },

  initTypeDefaults(draft, type) {
    draft.type = type;
    if (type === 'drum') {
      draft.drumId = this.firstPack('drum_body');
      draft.capId = this.firstPack('drum_cap');
      draft.literLabel = '208L';
    } else if (type === 'jerrycan') {
      draft.jerrycanId = this.firstPack('jerrycan_body');
      draft.capId = this.firstPack('jerrycan_cap');
      draft.frontLabelId = this.firstPack('jerrycan_label');
      draft.backLabelId = draft.frontLabelId;
      draft.literLabel = '20L';
    } else {
      draft.bottleSizeL = 4;
      draft.bottleCount = 4;
      draft.cartonId = this.firstPack('carton_box');
      draft.bottleId = this.firstPack('bottle_body');
      draft.capId = this.firstPack('bottle_cap');
      draft.frontLabelId = this.firstPack('bottle_label');
      draft.backLabelId = draft.frontLabelId;
      draft.literLabel = '4×4L';
    }
  },

  renderPackPickersInto(containerEl, draft, prefix) {
    if (!containerEl) return;
    let html = '';

    if (draft.type === 'drum') {
      html = `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">جسم البرميل</label>
          <select data-pk-prefix="${prefix}" data-pk-field="drumId" class="pk-sel w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold">${this.packOpts('drum_body', draft.drumId)}</select>
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">طقم الغطاء</label>
          <select data-pk-prefix="${prefix}" data-pk-field="capId" class="pk-sel w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold">${this.packOpts('drum_cap', draft.capId)}</select>
        </div>
      </div>`;
    } else if (draft.type === 'jerrycan') {
      html = `<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">الجركن الفارغ</label>
          <select data-pk-prefix="${prefix}" data-pk-field="jerrycanId" class="pk-sel w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold">${this.packOpts('jerrycan_body', draft.jerrycanId)}</select>
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">غطاء الجركن</label>
          <select data-pk-prefix="${prefix}" data-pk-field="capId" class="pk-sel w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold">${this.packOpts('jerrycan_cap', draft.capId)}</select>
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">استيكر أمامي</label>
          <select data-pk-prefix="${prefix}" data-pk-field="frontLabelId" class="pk-sel w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold">${this.packOpts('jerrycan_label', draft.frontLabelId)}</select>
        </div>
        <div>
          <label class="block text-[11px] font-bold text-slate-600 mb-1">استيكر خلفي</label>
          <select data-pk-prefix="${prefix}" data-pk-field="backLabelId" class="pk-sel w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold">${this.packOpts('jerrycan_label', draft.backLabelId || draft.frontLabelId)}</select>
        </div>
      </div>`;
    } else {
      const is5 = parseInt(draft.bottleSizeL) === 5;
      html = `
        <div class="grid grid-cols-2 gap-2.5">
          <div>
            <label class="block text-[11px] font-bold text-slate-600 mb-1">سعة العبوة الداخلية</label>
            <select data-pk-prefix="${prefix}" data-pk-field="bottleSizeL" class="pk-sel w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold">
              <option value="1" ${draft.bottleSizeL == 1 ? 'selected' : ''}>1 لتر (12 عبوة 🔒)</option>
              <option value="3" ${draft.bottleSizeL == 3 ? 'selected' : ''}>3 لتر (4 عبوات 🔒)</option>
              <option value="4" ${draft.bottleSizeL == 4 ? 'selected' : ''}>4 لتر (4 عبوات 🔒)</option>
              <option value="5" ${draft.bottleSizeL == 5 ? 'selected' : ''}>5 لتر (4 أو 6 عبوات)</option>
              <option value="6" ${draft.bottleSizeL == 6 ? 'selected' : ''}>6 لتر (4 عبوات 🔒)</option>
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-bold text-slate-600 mb-1">عدد العبوات بالكرتونة</label>
            ${
              is5
                ? `<select data-pk-prefix="${prefix}" data-pk-field="bottleCount" class="pk-sel w-full rounded-xl border-2 border-amber-400 bg-white px-2.5 py-2 text-xs font-black"><option value="4" ${draft.bottleCount == 4 ? 'selected' : ''}>4 عبوات</option><option value="6" ${draft.bottleCount == 6 ? 'selected' : ''}>6 عبوات</option></select>`
                : `<input type="text" value="${draft.bottleCount} عبوة (ثابت)" disabled class="w-full rounded-xl border border-slate-200 bg-slate-100 px-2.5 py-2 text-xs font-bold text-slate-500">`
            }
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label class="block text-[11px] font-bold text-slate-600 mb-1">الكرتونة الورقية</label>
            <select data-pk-prefix="${prefix}" data-pk-field="cartonId" class="pk-sel w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold">${this.packOpts('carton_box', draft.cartonId)}</select>
          </div>
          <div>
            <label class="block text-[11px] font-bold text-slate-600 mb-1">العبوة البلاستيكية (×${draft.bottleCount})</label>
            <select data-pk-prefix="${prefix}" data-pk-field="bottleId" class="pk-sel w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold">${this.packOpts('bottle_body', draft.bottleId)}</select>
          </div>
          <div>
            <label class="block text-[11px] font-bold text-slate-600 mb-1">غطاء العبوة (×${draft.bottleCount})</label>
            <select data-pk-prefix="${prefix}" data-pk-field="capId" class="pk-sel w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold">${this.packOpts('bottle_cap', draft.capId)}</select>
          </div>
          <div class="grid grid-cols-2 gap-1.5">
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">ملصق أمامي</label>
              <select data-pk-prefix="${prefix}" data-pk-field="frontLabelId" class="pk-sel w-full rounded-xl border border-slate-300 bg-white px-1.5 py-2 text-[11px] font-bold">${this.packOpts('bottle_label', draft.frontLabelId)}</select>
            </div>
            <div>
              <label class="block text-[11px] font-bold text-slate-600 mb-1">ملصق خلفي</label>
              <select data-pk-prefix="${prefix}" data-pk-field="backLabelId" class="pk-sel w-full rounded-xl border border-slate-300 bg-white px-1.5 py-2 text-[11px] font-bold">${this.packOpts('bottle_label', draft.backLabelId || draft.frontLabelId)}</select>
            </div>
          </div>
        </div>`;
    }

    containerEl.innerHTML = html;
  },

  /* ==================== PACKAGING MATERIALS CRUD ==================== */
  openPackModal(id = null) {
    this.packEditId = id;
    const p = id ? Calc.packById(id) : null;
    document.getElementById('pm-title').textContent = p ? '✏️ تعديل صنف تغليف' : '📦 إضافة صنف تغليف جديد';
    document.getElementById('pm-cat').innerHTML = PACK_CATEGORIES.map(
      c => `<option value="${c.id}" ${(p ? p.category : this.activePackCat) === c.id ? 'selected' : ''}>${c.label}</option>`
    ).join('');
    document.getElementById('pm-name').value = p ? p.name : '';
    document.getElementById('pm-price').value = p ? p.price : 10;
    document.getElementById('pm-curr').value = p ? p.currency : 'EGP';
    document.getElementById('pm-weight').value = p ? p.tareKg : 0.1;
    Overlays.openModal('pack-modal');
  },

  savePackModal() {
    const name = document.getElementById('pm-name').value.trim();
    if (!name) return Overlays.toast('يرجى إدخال اسم الصنف', 'error');

    const obj = {
      id: this.packEditId || genId('pk'),
      category: document.getElementById('pm-cat').value,
      name,
      price: Math.max(0, safeNum(document.getElementById('pm-price').value, 0)),
      currency: document.getElementById('pm-curr').value,
      tareKg: Math.max(0, safeNum(document.getElementById('pm-weight').value, 0))
    };

    this.activePackCat = obj.category;
    if (this.packEditId) {
      const i = Store.state.packCatalog.findIndex(x => x.id === this.packEditId);
      if (i !== -1) Store.state.packCatalog[i] = obj;
    } else {
      Store.state.packCatalog.unshift(obj);
    }

    Store.save();
    Overlays.closeModal('pack-modal');
    App.renderAll();
    Overlays.toast('تم حفظ صنف التغليف وتحديث جميع المنتجات!');
  },

  dupPack(id) {
    const o = Calc.packById(id);
    if (!o) return;
    Store.state.packCatalog.unshift({ ...o, id: genId('pk'), name: o.name + ' (صنف 2)' });
    Store.save();
    App.renderAll();
    Overlays.toast('تم نسخ صنف التغليف');
  },

  delPack(id) {
    const o = Calc.packById(id);
    if (!o) return;
    Overlays.askConfirm(
      `هل تريد حذف صنف التغليف "${o.name}"؟ سيتم فك ارتباطه بأمان من أي قوالب أو منتجات.`,
      () => {
        Store.state.packCatalog = Store.state.packCatalog.filter(p => p.id !== id);
        const cleanRef = obj => {
          ['drumId', 'capId', 'jerrycanId', 'frontLabelId', 'backLabelId', 'cartonId', 'bottleId'].forEach(k => {
            if (obj[k] === id) obj[k] = '';
          });
        };
        Store.state.packTemplates.forEach(cleanRef);
        Store.state.finishedProducts.forEach(cleanRef);
        Store.save();
        App.renderAll();
        Overlays.toast('تم حذف صنف التغليف بأمان');
      }
    );
  },

  /* ==================== PACKAGING TEMPLATES CRUD ==================== */
  openTplModal(id = null) {
    this.tplEditId = id;
    const ex = id ? Store.state.packTemplates.find(t => t.id === id) : null;
    this.tplDraft = ex
      ? JSON.parse(JSON.stringify(ex))
      : { id: genId('pt'), name: 'قالب تعبئة جديد', type: 'carton', literLabel: '4×4L' };

    if (!ex) this.initTypeDefaults(this.tplDraft, 'carton');

    document.getElementById('tm-title').textContent = ex ? '✏️ تعديل قالب التعبئة' : '📦 إضافة قالب تعبئة جديد';
    document.getElementById('tm-name').value = this.tplDraft.name;
    document.getElementById('tm-type').value = this.tplDraft.type;
    document.getElementById('tm-liter').value = this.tplDraft.literLabel;

    this.syncTplModal();
    Overlays.openModal('tpl-modal');
  },

  syncTplModal() {
    document.getElementById('tm-3d-preview').innerHTML = SVGLib.byType(
      this.tplDraft.type,
      this.tplDraft.bottleCount
    );
    this.renderPackPickersInto(document.getElementById('tm-pickers'), this.tplDraft, 'tpl');

    const m = Calc.packUnitCalc(this.tplDraft, Store.state.quoteCurrency);
    document.getElementById('tm-live-cost').textContent = Calc.fmtMoney(m.packCost, Store.state.quoteCurrency, 2);
    document.getElementById('tm-live-weight').textContent = `${m.tareKg.toFixed(2)} kg`;
  },

  saveTplModal() {
    this.tplDraft.name = document.getElementById('tm-name').value.trim() || 'قالب تعبئة';
    this.tplDraft.literLabel = document.getElementById('tm-liter').value.trim() || '—';

    if (this.tplEditId) {
      const i = Store.state.packTemplates.findIndex(t => t.id === this.tplEditId);
      if (i !== -1) Store.state.packTemplates[i] = this.tplDraft;
    } else {
      Store.state.packTemplates.unshift(this.tplDraft);
    }

    Store.save();
    Overlays.closeModal('tpl-modal');
    App.renderAll();
    Overlays.toast('تم حفظ قالب التعبئة بنجاح!');
  },

  dupTpl(id) {
    const o = Store.state.packTemplates.find(t => t.id === id);
    if (!o) return;
    Store.state.packTemplates.unshift({
      ...JSON.parse(JSON.stringify(o)),
      id: genId('pt'),
      name: o.name + ' (نسخة)'
    });
    Store.save();
    App.renderAll();
    Overlays.toast('تم نسخ القالب');
  },

  delTpl(id) {
    const o = Store.state.packTemplates.find(t => t.id === id);
    if (!o) return;
    Overlays.askConfirm(`هل تريد حذف قالب التعبئة "${o.name}"؟`, () => {
      Store.state.packTemplates = Store.state.packTemplates.filter(t => t.id !== id);
      Store.save();
      App.renderAll();
      Overlays.toast('تم حذف القالب');
    });
  }
};