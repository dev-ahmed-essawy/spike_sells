/* =========================================================================
   DRAWERS, CRUD MODALS, CONFIRMATION DIALOG & TOAST NOTIFICATIONS
   ========================================================================= */
const Overlays = {
  mount() {
    const root = document.getElementById('overlays-root');
    if (!root) return;

    root.innerHTML = `
      <!-- ==================== DRAWERS ==================== -->
      <div id="currency-drawer" class="fixed inset-0 z-50 hidden no-print">
        <div data-action="close-drawer" data-target="currency-drawer" class="absolute inset-0 bg-slate-950/45 backdrop-blur-xs"></div>
        <div class="absolute top-0 left-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col">
          <div class="bg-[#0c234b] text-white px-5 py-4 flex items-center justify-between">
            <h3 class="text-sm font-black">💱 العملات وأسعار الصرف</h3>
            <button data-action="close-drawer" data-target="currency-drawer" class="text-slate-300 hover:text-white text-xl">&times;</button>
          </div>
          <div class="p-5 space-y-5 flex-1 overflow-y-auto">
            <div>
              <label class="block text-xs font-extrabold text-[#0c234b] mb-1.5">عملة عرض السعر والملخصات النهائية</label>
              <select id="dr-quote-curr" class="w-full rounded-xl border-2 border-[#0c234b] bg-amber-50 px-3 py-2.5 text-sm font-black font-num text-[#0c234b]">
                <option value="USD">USD ($) — دولار أمريكي</option>
                <option value="EGP">EGP — جنيه مصري</option>
                <option value="EUR">EUR (€) — يورو</option>
                <option value="SAR">SAR — ريال سعودي</option>
                <option value="AED">AED — درهم إماراتي</option>
              </select>
            </div>
            <div class="space-y-3 pt-3 border-t border-slate-100">
              <div class="text-xs font-extrabold text-slate-600">أسعار الصرف مقابل 1 دولار أمريكي (1 USD =)</div>
              <div class="grid grid-cols-2 gap-3">
                <div class="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                  <label class="block text-[11px] font-black font-num text-slate-600 mb-1">EGP</label>
                  <input type="number" id="dr-rate-EGP" step="0.1" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-sm font-black font-num text-center" dir="ltr">
                </div>
                <div class="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                  <label class="block text-[11px] font-black font-num text-slate-600 mb-1">EUR</label>
                  <input type="number" id="dr-rate-EUR" step="0.01" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-sm font-black font-num text-center" dir="ltr">
                </div>
                <div class="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                  <label class="block text-[11px] font-black font-num text-slate-600 mb-1">SAR</label>
                  <input type="number" id="dr-rate-SAR" step="0.01" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-sm font-black font-num text-center" dir="ltr">
                </div>
                <div class="bg-slate-50 p-3 rounded-2xl border border-slate-200">
                  <label class="block text-[11px] font-black font-num text-slate-600 mb-1">AED</label>
                  <input type="number" id="dr-rate-AED" step="0.01" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-sm font-black font-num text-center" dir="ltr">
                </div>
              </div>
            </div>
          </div>
          <div class="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
            <button data-action="close-drawer" data-target="currency-drawer" class="px-4 py-2 rounded-xl bg-slate-200 text-slate-700 text-xs font-bold">إغلاق</button>
            <button data-action="save-rates" class="btn-spring px-5 py-2 rounded-xl bg-[#0c234b] text-[#f6a80e] text-xs font-black">حفظ وتحديث فوري</button>
          </div>
        </div>
      </div>

      <div id="scenarios-drawer" class="fixed inset-0 z-50 hidden no-print">
        <div data-action="close-drawer" data-target="scenarios-drawer" class="absolute inset-0 bg-slate-950/45 backdrop-blur-xs"></div>
        <div class="absolute top-0 left-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col">
          <div class="bg-[#0c234b] text-white px-5 py-4 flex items-center justify-between">
            <h3 class="text-sm font-black">💾 السيناريوهات والنسخ الاحتياطي</h3>
            <button data-action="close-drawer" data-target="scenarios-drawer" class="text-slate-300 hover:text-white text-xl">&times;</button>
          </div>
          <div class="p-4 border-b border-slate-100 space-y-2.5">
            <input type="text" id="scenario-name-input" placeholder="اسم السيناريو (مثال: حاوية تصدير ليبيا)..." class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-bold outline-none focus:border-[#0c234b]">
            <button data-action="save-scenario" class="btn-spring w-full py-2.5 rounded-xl bg-[#f6a80e] hover:bg-amber-400 text-[#0c234b] text-xs font-black">+ حفظ الوضع الحالي كسيناريو</button>
            <div class="grid grid-cols-2 gap-2 pt-1">
              <button data-action="export-json" class="py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0c234b] text-[11px] font-extrabold">⬇️ تصدير نسخة JSON</button>
              <label class="py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0c234b] text-[11px] font-extrabold text-center cursor-pointer">
                ⬆️ استيراد JSON
                <input type="file" id="import-json-file" accept=".json" class="hidden">
              </label>
            </div>
          </div>
          <div id="scenarios-list" class="flex-1 overflow-y-auto p-4 space-y-2.5"></div>
        </div>
      </div>

      <!-- ==================== CRUD MODALS ==================== -->
      <!-- 1. Raw Material Add/Edit Modal -->
      <div id="raw-modal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/55 backdrop-blur-sm p-4 no-print">
        <div class="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200">
          <div class="bg-[#0c234b] text-white px-5 py-4 flex items-center justify-between">
            <h3 id="rm-modal-title" class="text-sm font-black">🛢️ إضافة خامة جديدة</h3>
            <button data-action="close-modal" data-target="raw-modal" class="text-slate-300 hover:text-white text-xl">&times;</button>
          </div>
          <div class="p-5 space-y-4">
            <div>
              <label class="block text-xs font-extrabold text-slate-700 mb-1">اسم الخامة (زيت أساس أو إضافة)</label>
              <input type="text" id="rm-name" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-black font-num text-[#0c234b]" dir="ltr">
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-extrabold text-slate-700 mb-1">التصنيف</label>
                <select id="rm-type" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold">
                  <option value="base_oil">زيت أساس (Base Oil)</option>
                  <option value="additive">إضافة (Additive)</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-extrabold text-slate-700 mb-1">العملة</label>
                <select id="rm-curr" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold font-num">
                  <option value="USD">USD</option><option value="EGP">EGP</option><option value="EUR">EUR</option><option value="SAR">SAR</option><option value="AED">AED</option>
                </select>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200">
              <div>
                <label class="block text-[11px] font-extrabold text-[#0c234b] mb-1">السعر لكل كيلوجرام</label>
                <input type="number" id="rm-price-kg" min="0" step="0.01" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-black font-num text-center" dir="ltr">
              </div>
              <div>
                <label class="block text-[11px] font-extrabold text-slate-500 mb-1">أو السعر لكل طن (÷1000)</label>
                <input type="number" id="rm-price-ton" min="0" step="10" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold font-num text-center" dir="ltr">
              </div>
            </div>
          </div>
          <div class="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
            <button data-action="close-modal" data-target="raw-modal" class="px-4 py-2 rounded-xl bg-slate-200 text-slate-700 text-xs font-bold">إلغاء</button>
            <button data-action="save-raw-modal" class="btn-spring px-5 py-2 rounded-xl bg-[#0c234b] text-[#f6a80e] text-xs font-black">💾 حفظ الخامة</button>
          </div>
        </div>
      </div>

      <!-- 2. Blend Add/Edit Modal -->
      <div id="blend-modal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/55 backdrop-blur-sm p-4 no-print">
        <div class="bg-white rounded-3xl shadow-2xl max-w-xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200">
          <div class="bg-[#0c234b] text-white px-5 py-4 flex items-center justify-between">
            <h3 id="bm-title" class="text-sm font-black">🧪 تعديل تركيبة الخلطة</h3>
            <button data-action="close-modal" data-target="blend-modal" class="text-slate-300 hover:text-white text-xl">&times;</button>
          </div>
          <div class="p-5 overflow-y-auto space-y-4 flex-1">
            <div>
              <label class="block text-xs font-extrabold text-slate-700 mb-1">اسم الخلطة</label>
              <input type="text" id="bm-name" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-black font-num text-[#0c234b]" dir="ltr">
            </div>
            <div class="space-y-2">
              <div class="flex items-center justify-between">
                <span class="text-xs font-extrabold text-[#0c234b]">مكونات الخلطة (النسب الوزنية %)</span>
                <div class="flex items-center gap-1.5">
                  <button data-action="bm-balance-100" class="px-2.5 py-1 rounded-lg bg-sky-100 hover:bg-sky-200 text-sky-900 text-[11px] font-extrabold">⚖️ ضبط إلى 100%</button>
                  <button data-action="bm-add-row" class="px-2.5 py-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 text-[11px] font-extrabold">+ إضافة مكون</button>
                </div>
              </div>
              <div id="bm-rows" class="space-y-2"></div>
              <div class="space-y-1 bg-slate-50 rounded-xl px-3 py-2 border border-slate-200">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-bold text-slate-600">مجموع النسب:</span>
                  <span id="bm-pct-sum" class="font-black font-num">100%</span>
                </div>
                <div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div id="bm-pct-bar" class="h-full bg-emerald-500 transition-all" style="width:100%"></div>
                </div>
              </div>
            </div>
            <!-- Optional Advanced Section (OFF by default) -->
            <div class="rounded-2xl border border-slate-200 overflow-hidden">
              <button type="button" data-action="toggle-bm-opt" class="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 flex items-center justify-between text-xs font-extrabold text-slate-700">
                <span>⚙️ خصائص إضافية (اختيارية — غير مفعّلة في التسعير حالياً)</span>
                <span>▾</span>
              </button>
              <div id="bm-opt-body" class="hidden p-4 space-y-3 bg-white border-t border-slate-100">
                <label class="inline-flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" id="bm-use-opt" class="w-4 h-4 accent-[#0c234b]">
                  <span class="text-xs font-bold text-[#0c234b]">تفعيل الهالك ومصاريف الخلط في حساب سعر الكيلو</span>
                </label>
                <div class="grid grid-cols-3 gap-2.5">
                  <div>
                    <label class="block text-[10px] font-bold text-slate-500 mb-1">الكثافة (Density)</label>
                    <input type="number" id="bm-density" step="0.01" class="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-xs font-bold font-num" dir="ltr">
                  </div>
                  <div>
                    <label class="block text-[10px] font-bold text-slate-500 mb-1">نسبة الهالك %</label>
                    <input type="number" id="bm-loss" step="0.1" class="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-xs font-bold font-num" dir="ltr">
                  </div>
                  <div>
                    <label class="block text-[10px] font-bold text-slate-500 mb-1">مصاريف خلط/كجم ($)</label>
                    <input type="number" id="bm-extra" step="0.01" class="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-xs font-bold font-num" dir="ltr">
                  </div>
                </div>
              </div>
            </div>
            <div class="rounded-2xl bg-[#0c234b] text-white p-3.5 flex items-center justify-between">
              <span class="text-xs font-bold text-slate-200">سعر الكيلوجرام المحسوب:</span>
              <span id="bm-live-price" class="text-lg font-black font-num text-[#f6a80e]" dir="ltr">$0.00 / kg</span>
            </div>
          </div>
          <div class="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
            <button data-action="close-modal" data-target="blend-modal" class="px-4 py-2 rounded-xl bg-slate-200 text-slate-700 text-xs font-bold">إلغاء</button>
            <button data-action="save-blend-modal" class="btn-spring px-5 py-2 rounded-xl bg-[#0c234b] text-[#f6a80e] text-xs font-black">💾 حفظ الخلطة</button>
          </div>
        </div>
      </div>

      <!-- 3. Packaging Material Add/Edit Modal -->
      <div id="pack-modal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/55 backdrop-blur-sm p-4 no-print">
        <div class="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200">
          <div class="bg-[#0c234b] text-white px-5 py-4 flex items-center justify-between">
            <h3 id="pm-title" class="text-sm font-black">📦 إضافة صنف تغليف</h3>
            <button data-action="close-modal" data-target="pack-modal" class="text-slate-300 hover:text-white text-xl">&times;</button>
          </div>
          <div class="p-5 space-y-4">
            <div>
              <label class="block text-xs font-extrabold text-slate-700 mb-1">التصنيف</label>
              <select id="pm-cat" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold"></select>
            </div>
            <div>
              <label class="block text-xs font-extrabold text-slate-700 mb-1">اسم الصنف / الجودة</label>
              <input type="text" id="pm-name" placeholder="مثال: كرتون 4 لتر صنف 2 دوبلكس فاخر" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-extrabold text-[#0c234b]">
            </div>
            <div class="grid grid-cols-3 gap-2.5">
              <div>
                <label class="block text-[11px] font-extrabold text-slate-700 mb-1">السعر</label>
                <input type="number" id="pm-price" min="0" step="0.5" class="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-xs font-black font-num text-center" dir="ltr">
              </div>
              <div>
                <label class="block text-[11px] font-extrabold text-slate-700 mb-1">العملة</label>
                <select id="pm-curr" class="w-full rounded-xl border border-slate-300 bg-white px-2 py-2 text-xs font-bold font-num">
                  <option value="EGP">EGP</option><option value="USD">USD</option><option value="EUR">EUR</option><option value="SAR">SAR</option><option value="AED">AED</option>
                </select>
              </div>
              <div>
                <label class="block text-[11px] font-extrabold text-slate-700 mb-1">الوزن الفارغ (كجم)</label>
                <input type="number" id="pm-weight" min="0" step="0.01" class="w-full rounded-xl border border-slate-300 px-2.5 py-2 text-xs font-bold font-num text-center" dir="ltr">
              </div>
            </div>
          </div>
          <div class="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
            <button data-action="close-modal" data-target="pack-modal" class="px-4 py-2 rounded-xl bg-slate-200 text-slate-700 text-xs font-bold">إلغاء</button>
            <button data-action="save-pack-modal" class="btn-spring px-5 py-2 rounded-xl bg-[#0c234b] text-[#f6a80e] text-xs font-black">💾 حفظ الصنف</button>
          </div>
        </div>
      </div>

      <!-- 4. Packaging Template Add/Edit Modal -->
      <div id="tpl-modal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/55 backdrop-blur-sm p-4 no-print">
        <div class="bg-white rounded-3xl shadow-2xl max-w-xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-slate-200">
          <div class="bg-[#0c234b] text-white px-5 py-4 flex items-center justify-between">
            <h3 id="tm-title" class="text-sm font-black">📦 تصميم قالب وحدة تعبئة</h3>
            <button data-action="close-modal" data-target="tpl-modal" class="text-slate-300 hover:text-white text-xl">&times;</button>
          </div>
          <div class="p-5 overflow-y-auto space-y-4 flex-1">
            <div class="flex items-center gap-4 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
              <div id="tm-3d-preview" class="w-20 h-20 shrink-0 float-soft"></div>
              <div class="flex-1 space-y-2">
                <input type="text" id="tm-name" placeholder="اسم القالب..." class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-black text-[#0c234b]">
                <div class="grid grid-cols-2 gap-2">
                  <select id="tm-type" class="rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-extrabold text-[#0c234b]">
                    <option value="drum">برميل معدني</option>
                    <option value="jerrycan">جركن بلاستيك</option>
                    <option value="carton">كرتونة ورقية</option>
                  </select>
                  <input type="text" id="tm-liter" placeholder="السعة (مثال 208L)" class="rounded-xl border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-black font-num text-center" dir="ltr">
                </div>
              </div>
            </div>
            <div id="tm-pickers" class="space-y-3"></div>
            <div class="rounded-2xl bg-[#0c234b] text-white p-3.5 flex items-center justify-between">
              <div>
                <div class="text-[10px] text-amber-300 font-bold">تكلفة التغليف للوحدة</div>
                <div id="tm-live-cost" class="text-lg font-black font-num text-[#f6a80e]" dir="ltr">$0.00</div>
              </div>
              <div class="text-left">
                <div class="text-[10px] text-slate-300 font-bold">الوزن الفارغ (Tare)</div>
                <div id="tm-live-weight" class="text-sm font-black font-num text-sky-300" dir="ltr">0.00 kg</div>
              </div>
            </div>
          </div>
          <div class="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
            <button data-action="close-modal" data-target="tpl-modal" class="px-4 py-2 rounded-xl bg-slate-200 text-slate-700 text-xs font-bold">إلغاء</button>
            <button data-action="save-tpl-modal" class="btn-spring px-5 py-2 rounded-xl bg-[#0c234b] text-[#f6a80e] text-xs font-black">💾 حفظ القالب</button>
          </div>
        </div>
      </div>

      <!-- 5. Finished Product Add/Edit Modal -->
      <div id="fp-modal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/55 backdrop-blur-sm p-4 no-print">
        <div class="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden border border-slate-200">
          <div class="bg-[#0c234b] text-white px-5 py-4 flex items-center justify-between">
            <h3 id="fpm-title" class="text-sm font-black">✨ تصميم المنتج النهائي</h3>
            <button data-action="close-modal" data-target="fp-modal" class="text-slate-300 hover:text-white text-xl">&times;</button>
          </div>
          <div class="p-5 overflow-y-auto space-y-4 flex-1">
            <div class="flex flex-col sm:flex-row items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div id="fpm-3d-preview" class="w-24 h-24 shrink-0 flex items-center justify-center float-soft"></div>
              <div class="flex-1 w-full space-y-2.5">
                <div>
                  <label class="block text-[11px] font-extrabold text-slate-600 mb-1">اسم المنتج النهائي</label>
                  <input type="text" id="fpm-name" class="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-black font-num text-[#0c234b]" dir="ltr">
                </div>
                <div class="grid grid-cols-3 gap-2">
                  <div>
                    <label class="block text-[10px] font-bold text-slate-500 mb-0.5">نوع العبوة</label>
                    <select id="fpm-type" class="w-full rounded-xl border border-slate-300 bg-white px-2 py-1.5 text-xs font-extrabold text-[#0c234b]">
                      <option value="drum">برميل معدني</option>
                      <option value="jerrycan">جركن بلاستيك</option>
                      <option value="carton">كرتونة عبوات</option>
                    </select>
                  </div>
                  <div>
                    <label class="block text-[10px] font-bold text-slate-500 mb-0.5">السعة (LITER)</label>
                    <input type="text" id="fpm-liter" class="w-full rounded-xl border border-slate-300 bg-white px-2 py-1.5 text-xs font-black font-num text-center" dir="ltr">
                  </div>
                  <div>
                    <label class="block text-[10px] font-bold text-slate-500 mb-0.5">وزن الزيت الصافي (كجم)</label>
                    <input type="number" id="fpm-net-kg" min="0" step="0.1" class="w-full rounded-xl border border-slate-300 bg-white px-2 py-1.5 text-xs font-black font-num text-center" dir="ltr">
                  </div>
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="p-3 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-1.5">
                <div class="flex justify-between text-xs font-black text-amber-950">
                  <span>🧪 خلطة الزيت</span>
                  <span id="fpm-oil-badge" class="font-num" dir="ltr">$0.00</span>
                </div>
                <select id="fpm-blend" class="w-full rounded-xl border border-amber-300 bg-white px-2.5 py-2 text-xs font-extrabold font-num text-[#0c234b]" dir="ltr"></select>
              </div>
              <div class="p-3 rounded-2xl bg-sky-50/70 border border-sky-200 space-y-1.5">
                <div class="text-xs font-black text-sky-950">⚡ تعبئة سريعة من قوالب التغليف</div>
                <select id="fpm-template-fill" class="w-full rounded-xl border border-sky-300 bg-white px-2.5 py-2 text-xs font-extrabold text-[#0c234b]"></select>
              </div>
            </div>

            <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-xs font-black text-[#0c234b]">📦 مكونات التغليف التفصيلية</span>
                <span id="fpm-pack-badge" class="text-xs font-black font-num text-[#0c234b]" dir="ltr">$0.00</span>
              </div>
              <div id="fpm-pack-pickers" class="space-y-2.5"></div>
            </div>

            <div class="grid grid-cols-12 gap-2.5 items-end">
              <div class="col-span-8">
                <label class="block text-[11px] font-bold text-slate-600 mb-1">مصاريف إنتاج / تعبئة للوحدة (اختياري — افتراضي 0)</label>
                <input type="number" id="fpm-extra-cost" min="0" step="0.5" class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs font-black font-num" dir="ltr">
              </div>
              <div class="col-span-4">
                <label class="block text-[11px] font-bold text-slate-600 mb-1">العملة</label>
                <select id="fpm-extra-curr" class="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold font-num">
                  <option value="EGP">EGP</option><option value="USD">USD</option><option value="EUR">EUR</option><option value="SAR">SAR</option><option value="AED">AED</option>
                </select>
              </div>
            </div>

            <div class="rounded-2xl bg-[#0c234b] text-white p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div><div class="text-[10px] text-slate-300">تكلفة الزيت</div><div id="fpm-sum-oil" class="text-sm font-black font-num mt-0.5" dir="ltr">$0.00</div></div>
              <div><div class="text-[10px] text-slate-300">تكلفة التغليف</div><div id="fpm-sum-pack" class="text-sm font-black font-num mt-0.5" dir="ltr">$0.00</div></div>
              <div><div class="text-[10px] text-slate-300">الوزن القائم</div><div id="fpm-sum-gross" class="text-sm font-black font-num text-sky-300 mt-0.5" dir="ltr">0 kg</div></div>
              <div class="bg-white/10 rounded-xl py-1 px-2"><div class="text-[10px] text-[#f6a80e] font-bold">تكلفة الإنتاج</div><div id="fpm-sum-total" class="text-base font-black font-num text-[#f6a80e]" dir="ltr">$0.00</div></div>
            </div>
          </div>
          <div class="px-5 py-3.5 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
            <button data-action="close-modal" data-target="fp-modal" class="px-4 py-2 rounded-xl bg-slate-200 text-slate-700 text-xs font-bold">إلغاء</button>
            <button data-action="save-fp-modal" class="btn-spring px-5 py-2 rounded-xl bg-[#0c234b] text-[#f6a80e] text-xs font-black">💾 حفظ المنتج النهائي</button>
          </div>
        </div>
      </div>

      <!-- 6. Safe Confirmation Modal -->
      <div id="confirm-modal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-950/55 backdrop-blur-sm p-4 no-print">
        <div class="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-5 space-y-4 border border-slate-200">
          <div class="flex items-start gap-3">
            <div class="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center text-lg font-black shrink-0">!</div>
            <p id="confirm-msg" class="text-xs sm:text-sm font-extrabold text-[#0c234b] leading-relaxed"></p>
          </div>
          <div class="flex justify-end gap-2 pt-2">
            <button data-action="close-modal" data-target="confirm-modal" class="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold">إلغاء</button>
            <button id="confirm-ok-btn" class="btn-spring px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-black">تأكيد</button>
          </div>
        </div>
      </div>
    `;
  },

  toast(msg, type = 'success') {
    const box = document.getElementById('toast-container');
    if (!box) return;
    const el = document.createElement('div');
    const bg = type === 'error' ? 'bg-rose-600' : type === 'info' ? 'bg-[#0c234b]' : 'bg-emerald-600';
    el.className = `${bg} text-white px-4 py-2.5 rounded-2xl shadow-xl text-xs font-extrabold flex items-center gap-2 transition-all duration-300 translate-y-2 opacity-0`;
    el.innerHTML = `<span>${type === 'error' ? '⚠️' : '✓'}</span><span>${esc(msg)}</span>`;
    box.appendChild(el);
    requestAnimationFrame(() => el.classList.remove('translate-y-2', 'opacity-0'));
    setTimeout(() => {
      el.classList.add('opacity-0', '-translate-y-2');
      setTimeout(() => el.remove(), 300);
    }, 2800);
  },

  openModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.remove('hidden');
    m.classList.add('flex');
  },

  closeModal(id) {
    const m = document.getElementById(id);
    if (!m) return;
    m.classList.add('hidden');
    m.classList.remove('flex');
  },

  openDrawer(id) {
    if (id === 'currency-drawer') {
      document.getElementById('dr-quote-curr').value = Store.state.quoteCurrency;
      ['EGP', 'EUR', 'SAR', 'AED'].forEach(c => {
        document.getElementById(`dr-rate-${c}`).value = Store.state.rates[c];
      });
    } else if (id === 'scenarios-drawer') {
      this.renderScenarios();
    }
    const d = document.getElementById(id);
    if (d) d.classList.remove('hidden');
  },

  closeDrawer(id) {
    const d = document.getElementById(id);
    if (d) d.classList.add('hidden');
  },

  askConfirm(msg, onOk) {
    document.getElementById('confirm-msg').textContent = msg;
    document.getElementById('confirm-ok-btn').onclick = () => {
      this.closeModal('confirm-modal');
      onOk();
    };
    this.openModal('confirm-modal');
  },

  renderScenarios() {
    let list = [];
    try {
      list = JSON.parse(localStorage.getItem(SCENARIOS_KEY)) || [];
    } catch (e) {}

    const el = document.getElementById('scenarios-list');
    if (!el) return;

    el.innerHTML = list.length
      ? list.map(s => `
          <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
            <div>
              <div class="text-xs font-black text-[#0c234b]">${esc(s.name)}</div>
              <div class="text-[10px] text-slate-400 font-bold mt-0.5">${esc(s.savedAt)}</div>
            </div>
            <div class="flex items-center gap-1.5">
              <button data-action="load-scenario" data-id="${s.id}" class="px-3 py-1.5 rounded-xl bg-[#0c234b] text-[#f6a80e] text-[11px] font-extrabold">فتح</button>
              <button data-action="del-scenario" data-id="${s.id}" class="px-2 py-1.5 rounded-xl bg-rose-50 text-rose-600 text-xs font-black">&times;</button>
            </div>
          </div>`).join('')
      : `<div class="text-center py-10 text-xs font-bold text-slate-400">لا توجد سيناريوهات محفوظة بعد</div>`;
  },

  saveRates() {
    Store.state.quoteCurrency = document.getElementById('dr-quote-curr').value;
    ['EGP', 'EUR', 'SAR', 'AED'].forEach(c => {
      Store.state.rates[c] = safeNum(document.getElementById(`dr-rate-${c}`).value, Store.state.rates[c]) || 1;
    });
    Store.save();
    this.closeDrawer('currency-drawer');
    App.renderAll();
    this.toast('تم تحديث العملات وأسعار الصرف!');
  },

  saveScenario() {
    const input = document.getElementById('scenario-name-input');
    const name = input.value.trim() || `سيناريو ${new Date().toLocaleDateString('ar-EG')}`;
    let list = [];
    try {
      list = JSON.parse(localStorage.getItem(SCENARIOS_KEY)) || [];
    } catch (err) {}
    list.unshift({
      id: genId('sc'),
      name,
      savedAt: new Date().toLocaleString('ar-EG'),
      data: JSON.parse(JSON.stringify(Store.state))
    });
    localStorage.setItem(SCENARIOS_KEY, JSON.stringify(list));
    input.value = '';
    this.renderScenarios();
    this.toast('تم حفظ السيناريو بنجاح!');
  },

  loadScenario(id) {
    let list = [];
    try {
      list = JSON.parse(localStorage.getItem(SCENARIOS_KEY)) || [];
    } catch (err) {}
    const s = list.find(x => x.id === id);
    if (!s) return;
    Store.state = JSON.parse(JSON.stringify(s.data));
    Store.save();
    this.closeDrawer('scenarios-drawer');
    App.goToStep(Store.state.activeStep || 1);
    this.toast(`تم تحميل "${s.name}"`);
  },

  delScenario(id) {
    let list = [];
    try {
      list = JSON.parse(localStorage.getItem(SCENARIOS_KEY)) || [];
    } catch (err) {}
    localStorage.setItem(SCENARIOS_KEY, JSON.stringify(list.filter(x => x.id !== id)));
    this.renderScenarios();
  },

  exportJSON() {
    const blob = new Blob([JSON.stringify(Store.state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `SPIKELUBE_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    this.toast('تم تصدير النسخة الاحتياطية JSON!');
  },

  importJSON(file) {
    if (!file) return;
    const r = new FileReader();
    r.onload = ev => {
      try {
        const p = JSON.parse(ev.target.result);
        if (!p.rawMaterials || !p.blends) throw new Error();
        Store.state = p;
        Store.save();
        this.closeDrawer('scenarios-drawer');
        App.goToStep(1);
        this.toast('تم استيراد النسخة الاحتياطية بنجاح!');
      } catch (err) {
        this.toast('ملف JSON غير صالح', 'error');
      }
    };
    r.readAsText(file);
  }
};
