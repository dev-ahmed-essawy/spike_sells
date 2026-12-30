/* =========================================================================
   STEP 4 SCREEN: CONTAINER LOADING, 3D SIMULATOR, SHIPPING & PRICING
   ========================================================================= */
const Step4Screen = {
  mount() {
    const panel = document.getElementById('step-4-panel');
    if (!panel) return;

    panel.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <!-- 3D Interactive Container Stage (8 cols) -->
        <div class="lg:col-span-8 studio-card overflow-hidden flex flex-col">
          <div class="px-4 py-3 bg-white border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-extrabold">الخطوة 4 من 5</span>
              <h2 class="text-sm sm:text-base font-black text-[#0c234b]">🚢 محاكي الحاوية التفاعلي 3D</h2>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <div class="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-[11px] font-extrabold" id="container-size-btns">
                <button data-action="set-container-type" data-val="20ft" class="px-2.5 py-1 rounded-lg transition">20 قدم</button>
                <button data-action="set-container-type" data-val="40ft" class="px-2.5 py-1 rounded-lg transition">40 قدم</button>
                <button data-action="set-container-type" data-val="custom" class="px-2.5 py-1 rounded-lg transition">مخصص</button>
              </div>
              <div class="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-xl px-2 py-1 text-[11px] font-bold">
                <span class="text-slate-500">أقصى وزن:</span>
                <input type="number" id="container-max-kg" min="1000" step="500" class="w-20 text-center font-black font-num text-[#0c234b] bg-transparent outline-none" dir="ltr">
                <span class="text-slate-400 font-num">kg</span>
              </div>
            </div>
          </div>

          <!-- 3D Canvas -->
          <div class="stage-3d w-full h-[290px] sm:h-[330px]" id="canvas-3d-wrap">
            <canvas id="container-3d-canvas" class="w-full h-full block"></canvas>
            <div class="absolute bottom-3 right-3 flex flex-wrap items-center gap-1.5">
              <button data-action="c3d-view" data-val="iso" class="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-[11px] font-extrabold border border-white/15">منظور 3D</button>
              <button data-action="c3d-view" data-val="side" class="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-[11px] font-extrabold border border-white/15">جانبي</button>
              <button data-action="c3d-view" data-val="top" class="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 backdrop-blur-md text-white text-[11px] font-extrabold border border-white/15">علوي</button>
              <button data-action="c3d-auto" id="btn-auto-rotate" class="px-2.5 py-1 rounded-lg bg-[#f6a80e] text-[#0c234b] text-[11px] font-black shadow">⟳ دوران تلقائي</button>
            </div>
            <div id="c3d-legend" class="absolute top-3 left-3 flex flex-wrap gap-1.5 max-w-[65%] pointer-events-none"></div>
          </div>

          <!-- Payload Gauge -->
          <div class="p-4 bg-white border-t border-slate-100 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div class="flex items-center gap-2">
                <span class="font-extrabold text-[#0c234b]">استغلال الحمولة (الوزن القائم):</span>
                <span id="gauge-used-text" class="font-black font-num text-[#0c234b]">0 / 21,700 kg</span>
              </div>
              <div class="flex items-center gap-2">
                <span id="gauge-rem-text" class="font-extrabold font-num text-emerald-700">متبقي: 21,700 kg</span>
                <span id="gauge-pct-badge" class="px-2.5 py-0.5 rounded-full bg-[#0c234b] text-[#f6a80e] font-black font-num">0%</span>
              </div>
            </div>
            <div class="w-full h-3 rounded-full bg-slate-100 overflow-hidden p-0.5">
              <div id="gauge-bar-fill" class="h-full rounded-full bg-gradient-to-l from-[#f6a80e] to-emerald-500 transition-all duration-500" style="width:0%"></div>
            </div>
            <div id="gauge-overload-alert" class="hidden text-xs font-black text-rose-600 flex items-center gap-1.5">
              <span>⚠️</span>
              <span>تنبيه: تم تجاوز الحمولة القصوى للحاوية! يرجى تقليل الكميات أو التبديل لحاوية 40 قدم.</span>
            </div>
          </div>
        </div>

        <!-- Shipping Cost Panel (4 cols) -->
        <div class="lg:col-span-4 studio-card p-5 flex flex-col justify-between space-y-4">
          <div class="space-y-3.5">
            <div>
              <h3 class="text-sm font-black text-[#0c234b]">💰 سعر شحن الحاوية والمصاريف</h3>
              <p class="text-[11px] text-slate-500">يُوزّع إجمالي الشحن على كل وحدة حسب <strong>الوزن القائم</strong></p>
            </div>

            <div class="p-3.5 rounded-2xl bg-sky-50/80 border border-sky-200 space-y-2">
              <label class="block text-xs font-black text-[#0c234b]">سعر شحن الحاوية</label>
              <div class="flex items-center gap-2">
                <input type="number" id="ship-main-amount" min="0" step="10" class="flex-1 rounded-xl border-2 border-sky-300 bg-white px-3 py-2 text-base font-black font-num text-[#0c234b] outline-none focus:border-[#0c234b]" dir="ltr">
                <select id="ship-main-curr" class="w-24 rounded-xl border-2 border-sky-300 bg-white px-2 py-2 text-xs font-black font-num text-[#0c234b]">
                  <option value="USD">USD</option><option value="EGP">EGP</option><option value="EUR">EUR</option><option value="SAR">SAR</option><option value="AED">AED</option>
                </select>
              </div>
            </div>

            <div class="space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-extrabold text-slate-600">مصاريف أخرى (اختياري)</span>
                <button data-action="add-extra-expense" class="btn-spring px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-[#0c234b] hover:text-white text-[#0c234b] text-[11px] font-extrabold transition">
                  + إضافة مصاريف أخرى
                </button>
              </div>
              <div id="extra-expenses-list" class="space-y-1.5 max-h-40 overflow-y-auto pl-1"></div>
            </div>
          </div>

          <div class="rounded-2xl bg-[#0c234b] text-white p-4 space-y-1.5">
            <div class="flex items-center justify-between text-[11px] text-slate-300 font-bold">
              <span>إجمالي الشحن والمصاريف:</span>
              <span id="ship-total-display" class="font-num font-black text-white" dir="ltr">$0.00</span>
            </div>
            <div class="flex items-center justify-between pt-1.5 border-t border-white/15">
              <span class="text-xs font-extrabold text-amber-300">تكلفة الشحن لكل كيلو قائم:</span>
              <span id="ship-per-kg-display" class="text-lg font-black font-num text-[#f6a80e]" dir="ltr">$0.000 / kg</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Container Pricing Table -->
      <div class="studio-card p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div class="flex flex-wrap items-center gap-2 flex-1">
            <span class="text-xs font-black text-[#0c234b]">+ إضافة منتج نهائي للحاوية:</span>
            <select id="container-add-fp-select" class="flex-1 min-w-[220px] max-w-md rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-extrabold text-[#0c234b]"></select>
            <button data-action="add-selected-fp" class="btn-spring px-4 py-2 rounded-xl bg-[#0c234b] hover:bg-[#16366b] text-[#f6a80e] text-xs font-black">+ إضافة</button>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs font-bold text-slate-500">تطبيق نسبة على الكل:</span>
            <select id="global-profit-select" class="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2 text-xs font-extrabold text-[#0c234b]">
              <option value="">اختر %</option>
              <option value="0">0%</option><option value="5">5%</option><option value="8">8%</option><option value="10">10%</option>
              <option value="12">12%</option><option value="15">15%</option><option value="18">18%</option><option value="20">20%</option>
              <option value="25">25%</option><option value="30">30%</option><option value="35">35%</option><option value="40">40%</option><option value="50">50%</option>
            </select>
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-right border-collapse min-w-[1060px]">
            <thead>
              <tr class="text-[11px] font-extrabold text-slate-500 bg-slate-50/80 border-b border-slate-200">
                <th class="py-3 px-3">المنتج النهائي</th>
                <th class="py-3 px-2 text-center w-36">الكمية (وحدة)</th>
                <th class="py-3 px-2 text-center">الوزن القائم</th>
                <th class="py-3 px-2 text-center">تفصيل الوحدة (زيت + تغليف + شحن)</th>
                <th class="py-3 px-2 text-center">التكلفة الواصلة</th>
                <th class="py-3 px-2 text-center w-28">نسبة الربح</th>
                <th class="py-3 px-2 text-center w-36">سعر البيع للوحدة</th>
                <th class="py-3 px-2 text-center">إجمالي البيع والربح</th>
                <th class="py-3 px-2 text-center w-14">حذف</th>
              </tr>
            </thead>
            <tbody id="container-pricing-tbody" class="divide-y divide-slate-100 text-xs"></tbody>
          </table>
        </div>
      </div>

      <!-- KPI Strip + Donut Chart -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div class="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div class="studio-card p-4 flex flex-col justify-between">
            <span class="text-[11px] font-extrabold text-slate-500">إجمالي التكلفة الواصلة</span>
            <div id="kpi-total-cost" class="text-lg sm:text-xl font-black font-num text-[#0c234b] mt-2" dir="ltr">$0.00</div>
            <span class="text-[10px] font-bold text-slate-400 mt-1">زيت + تغليف + شحن</span>
          </div>
          <div class="studio-card p-4 flex flex-col justify-between">
            <span class="text-[11px] font-extrabold text-slate-500">إجمالي المبيعات</span>
            <div id="kpi-total-sell" class="text-lg sm:text-xl font-black font-num text-sky-700 mt-2" dir="ltr">$0.00</div>
            <span class="text-[10px] font-bold text-slate-400 mt-1">قيمة عرض السعر</span>
          </div>
          <div class="studio-card p-4 flex flex-col justify-between bg-gradient-to-br from-[#0c234b] to-[#16366b] text-white">
            <span class="text-[11px] font-extrabold text-slate-300">صافي الربح المتوقع</span>
            <div id="kpi-total-profit" class="text-lg sm:text-xl font-black font-num text-[#f6a80e] mt-2" dir="ltr">$0.00</div>
            <span id="kpi-margin-pct" class="text-[11px] font-extrabold text-emerald-300 mt-1">متوسط الربح: 0%</span>
          </div>
          <div class="studio-card p-4 flex flex-col justify-between">
            <span class="text-[11px] font-extrabold text-slate-500">الوحدات والوزن القائم</span>
            <div id="kpi-units-gross" class="text-lg sm:text-xl font-black font-num text-[#0c234b] mt-2" dir="ltr">0</div>
            <span id="kpi-net-oil" class="text-[10px] font-bold text-slate-500 mt-1">زيت صافي: 0 kg</span>
          </div>
        </div>

        <div class="lg:col-span-4 studio-card p-4 flex items-center gap-4">
          <div class="w-28 h-28 shrink-0" id="kpi-donut-svg"></div>
          <div class="flex-1 space-y-1.5 text-[11px] font-extrabold" id="kpi-donut-legend"></div>
        </div>
      </div>

      <div class="flex items-center justify-between pt-2">
        <button data-action="go-step" data-step="3" class="btn-spring px-5 py-3 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-extrabold">→ الخطوة السابقة: المنتجات النهائية</button>
        <button data-action="go-step" data-step="5" class="btn-spring inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#f6a80e] hover:bg-amber-400 text-[#0c234b] text-sm font-black shadow-lg">
          <span>معاينة عرض السعر الرسمي A4</span>
          <span>←</span>
        </button>
      </div>
    `;
  },

  render(skipInputs = false) {
    const calc = Calc.containerSummary();
    const qc = calc.qc;

    document.querySelectorAll('#container-size-btns button').forEach(b => {
      const act = b.dataset.val === Store.state.container.type;
      b.className = `px-2.5 py-1 rounded-lg transition ${
        act ? 'bg-[#0c234b] text-[#f6a80e] shadow-sm' : 'text-slate-600 hover:bg-slate-200'
      }`;
    });

    if (!skipInputs) {
      document.getElementById('container-max-kg').value = Store.state.container.maxPayloadKg;
      document.getElementById('ship-main-amount').value = Store.state.container.shippingAmount;
      document.getElementById('ship-main-curr').value = Store.state.container.shippingCurrency;
    }

    document.getElementById('c3d-legend').innerHTML = calc.rows
      .map(
        r => `
          <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-950/60 backdrop-blur-md text-white text-[10px] font-bold border border-white/15">
            <span class="w-2 h-2 rounded-full" style="background:${r.color}"></span>
            <span class="font-num">${esc(r.fp?.literLabel || '')} (${r.qty})</span>
          </span>`
      )
      .join('');

    const isOver = calc.fillPct > 100;
    const isWarn = calc.fillPct > 90 && !isOver;
    document.getElementById('gauge-used-text').textContent =
      `${Calc.fmtNum(calc.totalGrossKg, 0)} / ${Calc.fmtNum(calc.maxPayload, 0)} kg`;

    const rem = calc.maxPayload - calc.totalGrossKg;
    const remEl = document.getElementById('gauge-rem-text');
    remEl.textContent = rem >= 0 ? `متبقي: ${Calc.fmtNum(rem, 0)} kg` : `زيادة: ${Calc.fmtNum(Math.abs(rem), 0)} kg`;
    remEl.className = `font-extrabold font-num ${isOver ? 'text-rose-600' : 'text-emerald-700'}`;

    const pctBadge = document.getElementById('gauge-pct-badge');
    pctBadge.textContent = `${calc.fillPct.toFixed(1)}%`;
    pctBadge.className = `px-2.5 py-0.5 rounded-full font-black font-num ${
      isOver ? 'bg-rose-600 text-white pulse-danger' : isWarn ? 'bg-amber-500 text-white' : 'bg-[#0c234b] text-[#f6a80e]'
    }`;

    const bar = document.getElementById('gauge-bar-fill');
    bar.style.width = `${Math.min(100, calc.fillPct)}%`;
    bar.className = `h-full rounded-full transition-all duration-500 ${
      isOver ? 'bg-rose-600' : isWarn ? 'bg-amber-500' : 'bg-gradient-to-l from-[#f6a80e] to-emerald-500'
    }`;

    document.getElementById('gauge-overload-alert').classList.toggle('hidden', !isOver);
    document.getElementById('ship-total-display').textContent = Calc.fmtMoney(calc.totalShipQC, qc, 2);
    document.getElementById('ship-per-kg-display').textContent = `${Calc.fmtMoney(calc.shipPerGrossKg, qc, 3)} / kg`;

    if (!skipInputs) {
      document.getElementById('extra-expenses-list').innerHTML = (Store.state.container.extras || [])
        .map(
          ex => `
            <div class="flex items-center gap-1.5">
              <input type="text" value="${esc(ex.label)}" data-extra-id="${ex.id}" data-extra-field="label" class="extra-inp flex-1 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-bold">
              <input type="number" value="${ex.amount}" min="0" step="10" data-extra-id="${ex.id}" data-extra-field="amount" class="extra-inp w-20 text-center rounded-lg border border-slate-200 px-1.5 py-1 text-[11px] font-black font-num" dir="ltr">
              <select data-extra-id="${ex.id}" data-extra-field="currency" class="extra-inp w-16 rounded-lg border border-slate-200 bg-white px-1 py-1 text-[10px] font-extrabold font-num">
                ${['EGP', 'USD', 'EUR', 'SAR', 'AED']
                  .map(c => `<option value="${c}" ${ex.currency === c ? 'selected' : ''}>${c}</option>`)
                  .join('')}
              </select>
              <button data-action="del-extra" data-id="${ex.id}" class="text-rose-500 font-black px-1">&times;</button>
            </div>`
        )
        .join('');

      document.getElementById('container-add-fp-select').innerHTML = Store.state.finishedProducts
        .map(fp => `<option value="${fp.id}">${esc(fp.name)} — [${esc(fp.literLabel)}]</option>`)
        .join('');

      const tbody = document.getElementById('container-pricing-tbody');
      tbody.innerHTML = calc.rows.length
        ? calc.rows
            .map(r => {
              const it = r.item;
              const fp = r.fp;
              return `
                <tr data-row-id="${it.id}" class="cont-row hover:bg-amber-50/40 transition">
                  <td class="py-3 px-3">
                    <div class="flex items-center gap-2.5">
                      <span class="w-3 h-3 rounded-full shrink-0" style="background:${r.color}"></span>
                      <div>
                        <div class="font-black font-num text-[#0c234b]" dir="ltr">${esc(fp?.name || 'منتج محذوف')}</div>
                        <div class="flex items-center gap-1.5 mt-0.5">
                          <span class="px-1.5 py-0.2 rounded bg-slate-100 text-[#0c234b] text-[10px] font-black font-num">${esc(fp?.literLabel || '')}</span>
                          ${fp ? `<button data-action="edit-fp" data-id="${fp.id}" class="text-[10px] text-sky-700 hover:underline font-bold">✏️ تعديل</button>` : ''}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td class="py-3 px-2 text-center">
                    <div class="inline-flex items-center bg-slate-100 rounded-xl p-0.5 border border-slate-200">
                      <button data-action="step-qty" data-id="${it.id}" data-delta="-10" class="w-6 h-6 rounded-lg bg-white hover:bg-slate-200 font-black">-</button>
                      <input type="number" value="${it.qty}" min="0" data-ci-id="${it.id}" data-ci-field="qty" class="ci-inp w-14 text-center bg-transparent font-black font-num text-[#0c234b] outline-none" dir="ltr">
                      <button data-action="step-qty" data-id="${it.id}" data-delta="10" class="w-6 h-6 rounded-lg bg-white hover:bg-slate-200 font-black">+</button>
                    </div>
                    <button data-action="fill-rem" data-id="${it.id}" class="block mx-auto mt-1 text-[10px] font-extrabold text-sky-700 hover:underline">⚡ ملء المتبقي</button>
                  </td>
                  <td class="py-3 px-2 text-center font-num">
                    <div class="font-extrabold text-slate-700">${r.m.grossKg.toFixed(1)} kg</div>
                    <div class="text-[10px] font-bold text-slate-400" data-cell="lineGross-${it.id}">${Calc.fmtNum(r.lineGrossKg, 0)} kg</div>
                  </td>
                  <td class="py-3 px-2 text-center font-num" dir="ltr">
                    <div class="inline-flex items-center gap-1 text-[11px] font-bold">
                      <span class="px-1.5 py-0.5 rounded bg-amber-50 text-amber-900">${Calc.fmtMoney(r.m.oilCost, qc, 2)}</span>+
                      <span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">${Calc.fmtMoney(r.m.packCost, qc, 2)}</span>+
                      <span class="px-1.5 py-0.5 rounded bg-sky-50 text-sky-800" data-cell="unitShip-${it.id}">${Calc.fmtMoney(r.unitShip, qc, 2)}</span>
                    </div>
                  </td>
                  <td class="py-3 px-2 text-center font-black font-num text-[#0c234b]" dir="ltr" data-cell="unitCost-${it.id}">${Calc.fmtMoney(r.unitTotalCost, qc, 2)}</td>
                  <td class="py-3 px-2 text-center">
                    <select data-ci-id="${it.id}" data-ci-field="profitPct" class="ci-inp w-full rounded-xl border border-slate-300 bg-white px-2 py-1.5 text-xs font-extrabold font-num text-center text-[#0c234b]">
                      ${r.isManual ? `<option value="manual" selected>يدوي (${r.actualPct.toFixed(1)}%)</option>` : ''}
                      ${PROFIT_PRESETS.map(p => `<option value="${p}" ${!r.isManual && Number(it.profitPct) === p ? 'selected' : ''}>${p}%</option>`).join('')}
                    </select>
                  </td>
                  <td class="py-3 px-2 text-center">
                    <div class="flex items-center justify-center gap-1">
                      <input type="number" value="${r.unitSell.toFixed(2)}" min="0" step="0.1" data-ci-id="${it.id}" data-ci-field="manualPrice"
                        class="ci-inp w-24 text-center rounded-xl border-2 ${r.isManual ? 'border-amber-500 bg-amber-50' : 'border-slate-300 bg-white'} px-2 py-1 text-xs font-black font-num text-[#0c234b]" dir="ltr">
                      ${r.isManual ? `<button data-action="reset-manual" data-id="${it.id}" title="استعادة النسبة" class="px-1.5 py-1 rounded-lg bg-amber-200 text-amber-950 text-[10px] font-black">↺</button>` : ''}
                    </div>
                    ${r.isManual ? `<span class="inline-block mt-0.5 text-[9px] font-extrabold text-amber-700">يدوي (${r.actualPct.toFixed(1)}%)</span>` : ''}
                  </td>
                  <td class="py-3 px-2 text-center font-num" dir="ltr">
                    <div class="font-black text-[#0c234b]" data-cell="lineSell-${it.id}">${Calc.fmtMoney(r.lineSell, qc, 2)}</div>
                    <div class="text-[10px] font-extrabold text-emerald-600" data-cell="lineProfit-${it.id}">+${Calc.fmtMoney(r.lineProfit, qc, 2)}</div>
                  </td>
                  <td class="py-3 px-2 text-center">
                    <button data-action="del-ci" data-id="${it.id}" class="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-600 font-black">🗑️</button>
                  </td>
                </tr>`;
            })
            .join('')
        : `<tr><td colspan="9" class="py-10 text-center text-slate-400 font-extrabold">الحاوية فارغة — أضف منتجات نهائية من الأعلى</td></tr>`;
    } else {
      // Targeted live cell update without losing input focus
      calc.rows.forEach(r => {
        const setTxt = (k, v) => {
          const el = document.querySelector(`[data-cell="${k}-${r.item.id}"]`);
          if (el) el.textContent = v;
        };
        setTxt('lineGross', `${Calc.fmtNum(r.lineGrossKg, 0)} kg`);
        setTxt('unitShip', Calc.fmtMoney(r.unitShip, qc, 2));
        setTxt('unitCost', Calc.fmtMoney(r.unitTotalCost, qc, 2));
        setTxt('lineSell', Calc.fmtMoney(r.lineSell, qc, 2));
        setTxt('lineProfit', `+${Calc.fmtMoney(r.lineProfit, qc, 2)}`);
      });
    }

    document.getElementById('kpi-total-cost').textContent = Calc.fmtMoney(calc.grandCost, qc, 2);
    document.getElementById('kpi-total-sell').textContent = Calc.fmtMoney(calc.grandSell, qc, 2);
    document.getElementById('kpi-total-profit').textContent = Calc.fmtMoney(calc.grandProfit, qc, 2);
    document.getElementById('kpi-margin-pct').textContent = `متوسط الربح: ${calc.marginPct.toFixed(1)}%`;
    document.getElementById('kpi-units-gross').textContent = `${Calc.fmtNum(calc.totalUnits)} وحدة`;
    document.getElementById('kpi-net-oil').textContent =
      `زيت صافي: ${Calc.fmtNum(calc.totalNetKg, 0)} kg | قائم: ${Calc.fmtNum(calc.totalGrossKg, 0)} kg`;

    // Donut Chart
    const totalPie = Math.max(0.01, calc.grandOil + calc.grandPack + calc.totalShipQC + Math.max(0, calc.grandProfit));
    const slices = [
      { label: 'الزيت الخام', val: calc.grandOil, color: '#0c234b' },
      { label: 'التغليف', val: calc.grandPack, color: '#38bdf8' },
      { label: 'الشحن', val: calc.totalShipQC, color: '#94a3b8' },
      { label: 'صافي الربح', val: Math.max(0, calc.grandProfit), color: '#f6a80e' }
    ];

    const r = 40;
    const circ = 2 * Math.PI * r;
    let offset = 0;
    const circles = slices
      .map(s => {
        const dash = (s.val / totalPie) * circ;
        const seg = `<circle cx="50" cy="50" r="${r}" fill="none" stroke="${s.color}" stroke-width="14" stroke-dasharray="${dash} ${circ - dash}" stroke-dashoffset="${-offset}" transform="rotate(-90 50 50)" />`;
        offset += dash;
        return seg;
      })
      .join('');

    document.getElementById('kpi-donut-svg').innerHTML =
      `<svg viewBox="0 0 100 100" class="w-full h-full">${circles}<text x="50" y="54" text-anchor="middle" font-family="Outfit" font-weight="900" font-size="14" fill="#0c234b">${calc.marginPct.toFixed(0)}%</text></svg>`;

    document.getElementById('kpi-donut-legend').innerHTML = slices
      .map(
        s => `
          <div class="flex items-center justify-between gap-2">
            <span class="inline-flex items-center gap-1.5 text-slate-600">
              <span class="w-2.5 h-2.5 rounded-full" style="background:${s.color}"></span>${s.label}
            </span>
            <span class="font-num text-[#0c234b]" dir="ltr">${((s.val / totalPie) * 100).toFixed(1)}%</span>
          </div>`
      )
      .join('');
  },

  /* ==================== CONTAINER ACTIONS ==================== */
  setContainerType(val) {
    Store.state.container.type = val;
    if (val !== 'custom') {
      Store.state.container.maxPayloadKg = CONTAINER_DEFAULTS[val].maxPayload;
    }
    Store.save();
    Container3D.triggerDrop();
    this.render();
  },

  addExtraExpense() {
    Store.state.container.extras.push({
      id: genId('ex'),
      label: 'مصروف إضافي',
      amount: 0,
      currency: 'EGP'
    });
    Store.save();
    this.render();
  },

  delExtraExpense(id) {
    Store.state.container.extras = Store.state.container.extras.filter(x => x.id !== id);
    Store.save();
    this.render();
    Step5Screen.render();
  },

  addSelectedFp() {
    const fpId = document.getElementById('container-add-fp-select')?.value;
    if (fpId) Step3Screen.addFpToContainer(fpId);
  },

  stepQty(id, delta) {
    const it = Store.state.container.items.find(i => i.id === id);
    if (!it) return;
    it.qty = Math.max(0, (parseInt(it.qty) || 0) + delta);
    Store.save();
    Container3D.triggerDrop();
    this.render();
    Step5Screen.render();
  },

  fillRemaining(id) {
    const calc = Calc.containerSummary();
    const r = calc.rows.find(x => x.item.id === id);
    if (!r || r.m.grossKg <= 0) return;

    const rem = calc.maxPayload - calc.totalGrossKg;
    if (rem <= 0) return Overlays.toast('الحاوية ممتلئة بالفعل!', 'info');

    const add = Math.floor(rem / r.m.grossKg);
    if (add <= 0) return Overlays.toast('الوزن المتبقي لا يكفي لوحدة إضافية', 'info');

    r.item.qty = (parseInt(r.item.qty) || 0) + add;
    Store.save();
    Container3D.triggerDrop();
    this.render();
    Step5Screen.render();
    Overlays.toast(`تمت إضافة ${add} وحدة لملء الحمولة المتبقية!`);
  },

  resetManualPrice(id) {
    const it = Store.state.container.items.find(i => i.id === id);
    if (!it) return;
    it.manualPrice = null;
    Store.save();
    this.render();
    Step5Screen.render();
  },

  delItem(id) {
    Store.state.container.items = Store.state.container.items.filter(i => i.id !== id);
    Store.save();
    Container3D.triggerDrop();
    App.renderAll();
  },

  applyGlobalProfit(pct) {
    const p = safeNum(pct, 0);
    Store.state.container.items.forEach(i => {
      i.profitPct = p;
      i.manualPrice = null;
    });
    Store.save();
    this.render();
    Step5Screen.render();
    Overlays.toast(`تم تطبيق نسبة ربح ${p}% على جميع الأصناف!`);
  }
};