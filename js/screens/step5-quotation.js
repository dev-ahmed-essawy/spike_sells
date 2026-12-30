/* =========================================================================
   STEP 5 SCREEN: OFFICIAL SPIKELUBE A4 QUOTATION, PRINT & EXCEL EXPORT
   ========================================================================= */
const Step5Screen = {
  mount() {
    const panel = document.getElementById('step-5-panel');
    if (!panel) return;

    panel.innerHTML = `
      <div class="studio-card p-5 space-y-4 no-print">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-extrabold">الخطوة 5 من 5 — التقرير والطباعة</span>
            <h2 class="text-lg font-black text-[#0c234b] mt-0.5">📄 عرض السعر الرسمي — SPIKELUBE</h2>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button data-action="go-step" data-step="4" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold">→ تعديل الحاوية</button>
            <button data-action="export-csv" class="btn-spring px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black shadow-sm">📊 تصدير Excel (CSV)</button>
            <button data-action="print-quote" class="btn-spring px-5 py-2 rounded-xl bg-[#0c234b] hover:bg-[#16366b] text-[#f6a80e] text-xs font-black shadow-md">🖨️ طباعة / حفظ PDF (A4)</button>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
          <div>
            <label class="block text-[11px] font-extrabold text-slate-600 mb-1">اسم العميل (الاسم :)</label>
            <input type="text" id="q-client" placeholder="اكتب اسم العميل أو الشركة..." class="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white px-3 py-2 text-xs font-extrabold text-[#0c234b] outline-none focus:border-[#0c234b]">
          </div>
          <div>
            <label class="block text-[11px] font-extrabold text-slate-600 mb-1">العنوان (LOCATION)</label>
            <input type="text" id="q-location" class="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white px-3 py-2 text-xs font-bold font-num text-[#0c234b]" dir="ltr">
          </div>
          <div>
            <label class="block text-[11px] font-extrabold text-slate-600 mb-1">البريد الإلكتروني (EMAIL)</label>
            <input type="text" id="q-email" class="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white px-3 py-2 text-xs font-bold font-num text-[#0c234b]" dir="ltr">
          </div>
          <div class="flex items-center gap-2 justify-end">
            <label class="cursor-pointer px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-extrabold">
              🖼️ رفع شعار مخصص
              <input type="file" id="q-logo-file" accept="image/*" class="hidden">
            </label>
            <button data-action="reset-logo" class="px-2.5 py-2 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-700 text-[11px] font-bold">↺ افتراضي</button>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-5 pt-2 border-t border-slate-100">
          <label class="inline-flex items-center gap-2 cursor-pointer select-none">
            <input type="checkbox" id="q-show-qty" class="w-4 h-4 accent-[#0c234b] rounded">
            <span class="text-xs font-extrabold text-[#0c234b]">إظهار أعمدة الكمية والإجمالي (QTY & TOTAL)</span>
          </label>
          <label class="inline-flex items-center gap-2 cursor-pointer select-none">
            <input type="checkbox" id="q-show-date" class="w-4 h-4 accent-[#0c234b] rounded">
            <span class="text-xs font-bold text-slate-600">إظهار التاريخ والمرجع</span>
          </label>
          <div id="q-date-wrap" class="hidden flex flex-wrap items-center gap-2">
            <input type="date" id="q-date" class="rounded-lg border border-slate-300 px-2 py-1 text-xs font-num font-bold">
            <input type="text" id="q-ref" placeholder="رقم المرجع (مثال: Q-2026-01)" class="rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-bold font-num w-44" dir="ltr">
          </div>
        </div>
      </div>

      <!-- OFFICIAL SPIKELUBE A4 LETTERHEAD -->
      <div class="a4-sheet" id="a4-sheet">
        <!-- ترويسة عرض السعر بنظام إحداثيات SVG موحد (viewBox 800×190) -->
        <!-- ترويسة عرض السعر الرسمية بزاوية V مستقيمة وحواف رأسية حادة -->
        <div class="quote-letterhead" dir="ltr">
          <svg viewBox="0 0 800 220" preserveAspectRatio="xMidYMid meet" class="w-full h-full block">
            <defs>
              <clipPath id="lh-bar-clip">
                <rect x="12" y="0" width="756" height="220" />
              </clipPath>
            </defs>
            <path
              d="M 0,77 L 100.5,152.7 Q 142,184 183.5,152.7 L 291.5,71.3 Q 325,46 367,46 L 768,46"
              stroke="#0c234b"
              stroke-width="14"
              stroke-linecap="butt"
              stroke-linejoin="round"
              fill="none"
              clip-path="url(#lh-bar-clip)"
            />
          </svg>
          <!-- موضع الشعار متمركز داخل تجويف V عند X=142 (17.75%) -->
          <div id="a4-logo-slot" class="quote-logo-slot"></div>
          <!-- بيانات العنوان والبريد الإلكتروني أسفل الخط الأفقي الكحلي -->
          <div class="quote-contact-info" dir="ltr">
            <div id="a4-location-txt" class="text-[11px] sm:text-[12px] font-medium tracking-normal leading-snug"></div>
            <div id="a4-email-txt" class="text-[11px] sm:text-[12px] font-medium tracking-normal mt-0.5 leading-snug"></div>
          </div>
        </div>

        <div class="flex-1 px-12 pt-4 pb-10 flex flex-col">
          <div class="text-center mb-6">
            <h1 class="inline-block text-2xl font-black text-[#0c234b] border-b-2 border-[#0c234b] pb-1 px-5">عرض سعر</h1>
            <div id="a4-date-display" class="hidden mt-2 text-xs font-bold text-slate-500 font-num" dir="ltr"></div>
          </div>
          <div class="text-right mb-5 text-base font-extrabold text-[#0c234b]">
            الاسم : <span id="a4-client-display" class="font-bold text-slate-900 mr-2"></span>
          </div>
          <div class="w-full"><table class="quote-table" id="a4-table"></table></div>
        </div>

        <div class="quote-footer" dir="ltr">
          <svg viewBox="0 0 800 82" preserveAspectRatio="xMidYMid meet" class="w-full h-full block">
            <path
              d="M 12,0 L 616,0 Q 624,0 629,7 L 650,35 Q 656,43 662,35 L 683,7 Q 688,0 696,0 L 768,0 L 768,58 L 12,58 Z"
              fill="#fde97b"
            />
          </svg>
          <span class="quote-footer-url">www.spikelube.co</span>
        </div>
      </div>
    `;
  },

  render(skipInputs = false) {
    const calc = Calc.containerSummary();
    const qc = calc.qc;
    const q = Store.state.quotation;

    if (!skipInputs) {
      const setVal = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.value = val;
      };
      setVal('q-client', q.clientName || '');
      setVal('q-location', q.location || '');
      setVal('q-email', q.email || '');
      setVal('q-date', q.date || '');
      setVal('q-ref', q.ref || '');

      const qtyChk = document.getElementById('q-show-qty');
      if (qtyChk) qtyChk.checked = !!q.showQtyTotal;

      const dateChk = document.getElementById('q-show-date');
      if (dateChk) dateChk.checked = !!q.showDate;
    }

    document.getElementById('q-date-wrap')?.classList.toggle('hidden', !q.showDate);

    const logoSlot = document.getElementById('a4-logo-slot');
    if (logoSlot) {
      logoSlot.innerHTML = q.customLogo
        ? `<img src="${q.customLogo}" class="max-w-full max-h-full object-contain" alt="SPIKELUBE">`
        : SVGLib.spikelubeLogo(true);
    }

    document.getElementById('a4-location-txt').textContent = q.location || '';
    document.getElementById('a4-email-txt').textContent = q.email || '';
    document.getElementById('a4-client-display').textContent = q.clientName || '........................................';

    const dt = document.getElementById('a4-date-display');
    dt.classList.toggle('hidden', !q.showDate);
    dt.textContent = `Date: ${q.date || ''} ${q.ref ? ` | Ref: ${q.ref}` : ''}`;

    const thead = q.showQtyTotal
      ? `<thead><tr><th style="width:8%">ITEM</th><th style="width:40%">PRODUCT</th><th style="width:14%">LITER</th><th style="width:10%">QTY</th><th style="width:14%">PRICE</th><th style="width:14%">TOTAL</th></tr></thead>`
      : `<thead><tr><th style="width:10%">ITEM</th><th style="width:48%">PRODUCT</th><th style="width:20%">LITER</th><th style="width:22%">PRICE</th></tr></thead>`;

    const rows = calc.rows
      .map((r, i) =>
        q.showQtyTotal
          ? `<tr><td>${i + 1}</td><td>${esc(r.fp?.name || '')}</td><td>${esc(r.fp?.literLabel || '')}</td><td>${Calc.fmtNum(r.qty)}</td><td>${Calc.fmtMoney(r.unitSell, qc, 2)}</td><td>${Calc.fmtMoney(r.lineSell, qc, 2)}</td></tr>`
          : `<tr><td>${i + 1}</td><td>${esc(r.fp?.name || '')}</td><td>${esc(r.fp?.literLabel || '')}</td><td>${Calc.fmtMoney(r.unitSell, qc, 2)}</td></tr>`
      )
      .join('');

    const tfoot = q.showQtyTotal
      ? `<tfoot><tr style="background:#f8fafc;"><td colspan="3" style="text-align:right;font-weight:900;color:#0c234b;">GRAND TOTAL</td><td style="font-weight:900;">${Calc.fmtNum(calc.totalUnits)}</td><td>—</td><td style="font-weight:900;color:#0c234b;">${Calc.fmtMoney(calc.grandSell, qc, 2)}</td></tr></tfoot>`
      : '';

    const table = document.getElementById('a4-table');
    if (table) {
      table.innerHTML = `${thead}<tbody>${
        rows || '<tr><td colspan="6" style="padding:24px;color:#94a3b8;">لا توجد أصناف في الحاوية</td></tr>'
      }</tbody>${tfoot}`;
    }
  },

  /* ==================== QUOTATION ACTIONS ==================== */
  exportCSV() {
    const calc = Calc.containerSummary();
    const qc = calc.qc;
    const hdr = [
      'ITEM',
      'PRODUCT',
      'LITER',
      'QTY',
      `OIL(${qc})`,
      `PACK(${qc})`,
      `SHIP(${qc})`,
      `UNIT_COST(${qc})`,
      `SELL_PRICE(${qc})`,
      `TOTAL(${qc})`
    ];

    const rows = calc.rows.map((r, i) => [
      i + 1,
      `"${(r.fp?.name || '').replace(/"/g, '""')}"`,
      `"${r.fp?.literLabel || ''}"`,
      r.qty,
      r.m.oilCost.toFixed(2),
      r.m.packCost.toFixed(2),
      r.unitShip.toFixed(2),
      r.unitTotalCost.toFixed(2),
      r.unitSell.toFixed(2),
      r.lineSell.toFixed(2)
    ]);

    const blob = new Blob(['\uFEFF' + [hdr.join(','), ...rows.map(x => x.join(','))].join('\n')], {
      type: 'text/csv;charset=utf-8;'
    });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `SPIKELUBE_Quote_${Store.state.quotation.date || 'export'}.csv`;
    a.click();
    Overlays.toast('تم تصدير ملف Excel بنجاح!');
  },

  printQuote() {
    window.print();
  },

  resetLogo() {
    Store.state.quotation.customLogo = null;
    Store.save();
    this.render();
    Overlays.toast('تمت استعادة شعار SPIKELUBE الافتراضي', 'info');
  },

  uploadLogo(file) {
    if (!file) return;
    const r = new FileReader();
    r.onload = ev => {
      Store.state.quotation.customLogo = ev.target.result;
      Store.save();
      this.render();
      Overlays.toast('تم تحديث الشعار!');
    };
    r.readAsDataURL(file);
  }
};
