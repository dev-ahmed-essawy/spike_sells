/* =========================================================================
   MAIN APPLICATION CONTROLLER, STEPPER, EVENT ROUTING & BOOTSTRAP
   ========================================================================= */
const App = {
  renderAll() {
    const badge = document.getElementById('nav-curr-badge');
    if (badge) badge.textContent = Store.state.quoteCurrency;

    this.renderStepper();
    Step1Screen.render();
    Step2Screen.render();
    Step3Screen.render();
    Step4Screen.render();
    Step5Screen.render();
  },

  renderStepper() {
    const st = Store.state;
    const step = st.activeStep;

    const progressBar = document.getElementById('stepper-progress-bar');
    if (progressBar) progressBar.style.width = `${step * 20}%`;

    const steps = [
      { n: 1, title: 'الخلطات', cnt: st.blends.length },
      { n: 2, title: 'التغليف', cnt: st.packCatalog.length },
      { n: 3, title: 'المنتجات النهائية', cnt: st.finishedProducts.length },
      { n: 4, title: 'الحاوية 3D والربح', cnt: st.container.items.length },
      { n: 5, title: 'عرض السعر A4', cnt: null }
    ];

    const nav = document.getElementById('stepper-nav');
    if (!nav) return;

    nav.innerHTML = steps
      .map(s => {
        const act = s.n === step;
        const done = s.n < step;
        return `
          <button data-action="go-step" data-step="${s.n}" class="flex-1 min-w-[125px] flex items-center justify-center gap-1.5 px-3 py-2 rounded-2xl text-xs font-extrabold transition ${
            act
              ? 'bg-[#0c234b] text-[#f6a80e] shadow-md'
              : done
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }">
            <span class="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-black ${
              act ? 'bg-[#f6a80e] text-[#0c234b]' : done ? 'bg-emerald-600 text-white' : 'bg-white text-slate-500'
            }">${done ? '✓' : s.n}</span>
            <span>${s.title}</span>
            ${
              s.cnt !== null
                ? `<span class="px-1.5 py-0.2 rounded-full text-[10px] font-num ${
                    act ? 'bg-white/20 text-white' : 'bg-white text-slate-500'
                  }">${s.cnt}</span>`
                : ''
            }
          </button>`;
      })
      .join('');
  },

  goToStep(n) {
    Store.state.activeStep = n;
    Store.save();

    for (let i = 1; i <= 5; i++) {
      const p = document.getElementById(`step-${i}-panel`);
      if (!p) continue;
      if (i === n) {
        p.classList.remove('hidden', 'step-enter');
        void p.offsetWidth;
        p.classList.add('step-enter');
      } else {
        p.classList.add('hidden');
      }
    }

    this.renderAll();

    if (n === 4) {
      Container3D.triggerDrop();
      setTimeout(() => window.dispatchEvent(new Event('resize')), 50);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  bindEvents() {
    /* ==================== CLICK DELEGATION ==================== */
    document.addEventListener('click', e => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const act = btn.dataset.action;
      const id = btn.dataset.id;
      const val = btn.dataset.val;

      // Global Navigation & Overlays
      if (act === 'go-step') this.goToStep(parseInt(btn.dataset.step));
      else if (act === 'open-drawer') Overlays.openDrawer(btn.dataset.target);
      else if (act === 'close-drawer') Overlays.closeDrawer(btn.dataset.target);
      else if (act === 'close-modal') Overlays.closeModal(btn.dataset.target);
      else if (act === 'reset-default') {
        Overlays.askConfirm('استعادة البيانات الافتراضية للمصنع؟ سيتم مسح التعديلات غير المحفوظة.', () => {
          Store.state = createDefaultState();
          Store.save();
          this.goToStep(1);
          Overlays.toast('تمت استعادة البيانات الافتراضية', 'info');
        });
      }
      else if (act === 'save-rates') Overlays.saveRates();
      else if (act === 'save-scenario') Overlays.saveScenario();
      else if (act === 'load-scenario') Overlays.loadScenario(id);
      else if (act === 'del-scenario') Overlays.delScenario(id);
      else if (act === 'export-json') Overlays.exportJSON();

      // Step 1: Raw Materials & Blends
      else if (act === 'set-raw-filter') { Step1Screen.rawFilter = val; Step1Screen.render(); }
      else if (act === 'open-raw-modal') Step1Screen.openRawModal(null);
      else if (act === 'edit-raw') Step1Screen.openRawModal(id);
      else if (act === 'dup-raw') Step1Screen.dupRaw(id);
      else if (act === 'del-raw') Step1Screen.delRaw(id);
      else if (act === 'save-raw-modal') Step1Screen.saveRawModal();
      else if (act === 'open-blend-modal') Step1Screen.openBlendModal(null);
      else if (act === 'edit-blend') Step1Screen.openBlendModal(id);
      else if (act === 'dup-blend') Step1Screen.dupBlend(id);
      else if (act === 'del-blend') Step1Screen.delBlend(id);
      else if (act === 'bm-add-row') Step1Screen.addBlendRow();
      else if (act === 'bm-del-row') Step1Screen.delBlendRow(parseInt(btn.dataset.idx));
      else if (act === 'bm-balance-100') Step1Screen.balanceBlend100();
      else if (act === 'toggle-bm-opt') document.getElementById('bm-opt-body')?.classList.toggle('hidden');
      else if (act === 'save-blend-modal') Step1Screen.saveBlendModal();

      // Step 2: Packaging & Templates
      else if (act === 'set-s2-tab') { Step2Screen.step2Tab = val; Step2Screen.render(); }
      else if (act === 'set-pack-cat') { Step2Screen.activePackCat = val; Step2Screen.render(); }
      else if (act === 'open-pack-modal') Step2Screen.openPackModal(null);
      else if (act === 'edit-pack') Step2Screen.openPackModal(id);
      else if (act === 'dup-pack') Step2Screen.dupPack(id);
      else if (act === 'del-pack') Step2Screen.delPack(id);
      else if (act === 'save-pack-modal') Step2Screen.savePackModal();
      else if (act === 'open-tpl-modal') Step2Screen.openTplModal(null);
      else if (act === 'edit-tpl') Step2Screen.openTplModal(id);
      else if (act === 'dup-tpl') Step2Screen.dupTpl(id);
      else if (act === 'del-tpl') Step2Screen.delTpl(id);
      else if (act === 'save-tpl-modal') Step2Screen.saveTplModal();

      // Step 3: Finished Products
      else if (act === 'set-fp-filter') { Step3Screen.fpFilter = val; Step3Screen.render(); }
      else if (act === 'open-fp-modal') Step3Screen.openFpModal(null);
      else if (act === 'edit-fp') Step3Screen.openFpModal(id);
      else if (act === 'dup-fp') Step3Screen.dupFp(id);
      else if (act === 'del-fp') Step3Screen.delFp(id);
      else if (act === 'save-fp-modal') Step3Screen.saveFpModal();
      else if (act === 'add-fp-to-container') Step3Screen.addFpToContainer(id);

      // Step 4: Container 3D & Pricing
      else if (act === 'set-container-type') Step4Screen.setContainerType(val);
      else if (act === 'c3d-view') Container3D.setView(val);
      else if (act === 'c3d-auto') Container3D.toggleAuto();
      else if (act === 'add-extra-expense') Step4Screen.addExtraExpense();
      else if (act === 'del-extra') Step4Screen.delExtraExpense(id);
      else if (act === 'add-selected-fp') Step4Screen.addSelectedFp();
      else if (act === 'step-qty') Step4Screen.stepQty(id, parseInt(btn.dataset.delta));
      else if (act === 'fill-rem') Step4Screen.fillRemaining(id);
      else if (act === 'reset-manual') Step4Screen.resetManualPrice(id);
      else if (act === 'del-ci') Step4Screen.delItem(id);

      // Step 5: Official Quotation
      else if (act === 'export-csv') Step5Screen.exportCSV();
      else if (act === 'print-quote') Step5Screen.printQuote();
      else if (act === 'reset-logo') Step5Screen.resetLogo();
    });

    /* ==================== LIVE INPUT HANDLERS (FOCUS-SAFE) ==================== */
    document.addEventListener('input', e => {
      const t = e.target;

      // Search filters
      if (t.id === 'raw-search' || t.id === 'blend-search') Step1Screen.render();
      else if (t.id === 'pack-search') Step2Screen.render();
      else if (t.id === 'fp-search') Step3Screen.render();

      // Step 1 Modals
      else if (t.id === 'rm-price-kg') {
        document.getElementById('rm-price-ton').value = Number((safeNum(t.value) * 1000).toFixed(2));
      } else if (t.id === 'rm-price-ton') {
        document.getElementById('rm-price-kg').value = Number((safeNum(t.value) / 1000).toFixed(4));
      } else if (t.classList.contains('bm-inp')) {
        const idx = parseInt(t.dataset.bmIdx);
        const f = t.dataset.bmField;
        Step1Screen.blendDraft.components[idx][f] = f === 'pct' ? safeNum(t.value) : t.value;
        Step1Screen.updateBlendLive();
      } else if (t.id === 'bm-loss' || t.id === 'bm-extra') {
        Step1Screen.updateBlendLive();
      }

      // Step 3 Modal
      else if (['fpm-name', 'fpm-liter', 'fpm-net-kg', 'fpm-extra-cost'].includes(t.id)) {
        Step3Screen.syncFpModal(false);
      }

      // Step 4 Container & Shipping
      else if (t.id === 'container-max-kg') {
        Store.state.container.maxPayloadKg = Math.max(100, safeNum(t.value, 21700));
        Store.save();
        Step4Screen.render(true);
      } else if (t.id === 'ship-main-amount') {
        Store.state.container.shippingAmount = Math.max(0, safeNum(t.value, 0));
        Store.save();
        Step4Screen.render(true);
        Step5Screen.render(true);
      } else if (t.classList.contains('extra-inp')) {
        const ex = Store.state.container.extras.find(x => x.id === t.dataset.extraId);
        if (ex) {
          ex[t.dataset.extraField] = t.dataset.extraField === 'amount' ? Math.max(0, safeNum(t.value)) : t.value;
          Store.save();
          Step4Screen.render(true);
          Step5Screen.render(true);
        }
      } else if (t.classList.contains('ci-inp') && t.tagName === 'INPUT') {
        const it = Store.state.container.items.find(i => i.id === t.dataset.ciId);
        if (!it) return;
        if (t.dataset.ciField === 'qty') {
          it.qty = Math.max(0, parseInt(t.value) || 0);
          Container3D.triggerDrop();
        } else if (t.dataset.ciField === 'manualPrice') {
          it.manualPrice = t.value === '' ? null : safeNum(t.value, 0);
        }
        Store.save();
        Step4Screen.render(true);
        Step5Screen.render(true);
      }

      // Step 5 Quotation Fields
      else if (['q-client', 'q-location', 'q-email', 'q-ref'].includes(t.id)) {
        const map = { 'q-client': 'clientName', 'q-location': 'location', 'q-email': 'email', 'q-ref': 'ref' };
        Store.state.quotation[map[t.id]] = t.value;
        Store.save();
        Step5Screen.render(true);
      }
    });

    /* ==================== CHANGE HANDLERS ==================== */
    document.addEventListener('change', e => {
      const t = e.target;

      // Step 1
      if (t.id === 'raw-ton-toggle') {
        Step1Screen.rawTonMode = t.checked;
        Step1Screen.render();
      } else if (t.id === 'bm-use-opt') {
        Step1Screen.updateBlendLive();
      }

      // Step 2 & Step 3 Type/Packaging Pickers
      else if (t.id === 'fp-blend-filter') {
        Step3Screen.render();
      } else if (t.id === 'tm-type') {
        Step2Screen.initTypeDefaults(Step2Screen.tplDraft, t.value);
        document.getElementById('tm-liter').value = Step2Screen.tplDraft.literLabel;
        Step2Screen.syncTplModal();
      } else if (t.id === 'fpm-type') {
        Step2Screen.initTypeDefaults(Step3Screen.fpDraft, t.value);
        document.getElementById('fpm-liter').value = Step3Screen.fpDraft.literLabel;
        document.getElementById('fpm-net-kg').value = t.value === 'drum' ? 183 : t.value === 'jerrycan' ? 17.8 : 14.1;
        Step3Screen.syncFpModal(true);
      } else if (t.id === 'fpm-blend' || t.id === 'fpm-extra-curr') {
        Step3Screen.syncFpModal(false);
      } else if (t.id === 'fpm-template-fill') {
        const tpl = Store.state.packTemplates.find(x => x.id === t.value);
        if (tpl) {
          Object.assign(Step3Screen.fpDraft, {
            type: tpl.type,
            literLabel: tpl.literLabel,
            drumId: tpl.drumId,
            jerrycanId: tpl.jerrycanId,
            capId: tpl.capId,
            frontLabelId: tpl.frontLabelId,
            backLabelId: tpl.backLabelId,
            bottleSizeL: tpl.bottleSizeL,
            bottleCount: tpl.bottleCount,
            cartonId: tpl.cartonId,
            bottleId: tpl.bottleId
          });
          document.getElementById('fpm-type').value = tpl.type;
          document.getElementById('fpm-liter').value = tpl.literLabel;
          Step3Screen.syncFpModal(true);
          Overlays.toast(`تم تطبيق قالب "${tpl.name}"!`);
        }
        t.value = '';
      } else if (t.classList.contains('pk-sel')) {
        const isTpl = t.dataset.pkPrefix === 'tpl';
        const d = isTpl ? Step2Screen.tplDraft : Step3Screen.fpDraft;
        const f = t.dataset.pkField;
        d[f] = t.value;

        if (f === 'bottleSizeL') {
          const s = parseInt(t.value);
          d.bottleSizeL = s;
          d.bottleCount = s === 1 ? 12 : 4;
          d.literLabel = `${d.bottleCount}×${s}L`;
          document.getElementById(isTpl ? 'tm-liter' : 'fpm-liter').value = d.literLabel;
          if (!isTpl) document.getElementById('fpm-net-kg').value = Number((d.bottleCount * s * 0.88).toFixed(1));
        } else if (f === 'bottleCount') {
          d.bottleCount = parseInt(t.value) === 6 ? 6 : 4;
          d.literLabel = `${d.bottleCount}×5L`;
          document.getElementById(isTpl ? 'tm-liter' : 'fpm-liter').value = d.literLabel;
          if (!isTpl) document.getElementById('fpm-net-kg').value = Number((d.bottleCount * 5 * 0.88).toFixed(1));
        }

        if (isTpl) Step2Screen.syncTplModal();
        else Step3Screen.syncFpModal(true);
      }

      // Step 4 Container & Pricing
      else if (t.id === 'ship-main-curr') {
        Store.state.container.shippingCurrency = t.value;
        Store.save();
        Step4Screen.render(true);
        Step5Screen.render(true);
      } else if (t.id === 'global-profit-select' && t.value !== '') {
        Step4Screen.applyGlobalProfit(t.value);
        t.value = '';
      } else if (t.classList.contains('ci-inp') && t.tagName === 'SELECT') {
        if (t.value === 'manual') return;
        const it = Store.state.container.items.find(i => i.id === t.dataset.ciId);
        if (it) {
          it.profitPct = safeNum(t.value, 0);
          it.manualPrice = null;
          Store.save();
          Step4Screen.render();
          Step5Screen.render();
        }
      } else if (t.classList.contains('ci-inp') && t.dataset.ciField === 'manualPrice') {
        Step4Screen.render();
      }

      // Step 5 Quotation & File Imports
      else if (t.id === 'q-show-qty') {
        Store.state.quotation.showQtyTotal = t.checked;
        Store.save();
        Step5Screen.render();
      } else if (t.id === 'q-show-date') {
        Store.state.quotation.showDate = t.checked;
        Store.save();
        Step5Screen.render();
      } else if (t.id === 'q-date') {
        Store.state.quotation.date = t.value;
        Store.save();
        Step5Screen.render(true);
      } else if (t.id === 'q-logo-file') {
        Step5Screen.uploadLogo(t.files?.[0]);
      } else if (t.id === 'import-json-file') {
        Overlays.importJSON(t.files?.[0]);
      }
    });

    /* ==================== 3D CANVAS HOVER SYNC ==================== */
    document.addEventListener('mouseover', e => {
      const row = e.target.closest('.cont-row');
      Container3D.highlightRowId = row ? row.dataset.rowId : null;
    });
  },

  init() {
    // 1. Mount all screens & overlays into the DOM first
    Overlays.mount();
    Step1Screen.mount();
    Step2Screen.mount();
    Step3Screen.mount();
    Step4Screen.mount();
    Step5Screen.mount();

    // 2. Render navbar brand icon
    const navLogo = document.getElementById('nav-logo-slot');
    if (navLogo) navLogo.innerHTML = SVGLib.spikelubeLogo(false);

    // 3. Initialize 3D simulator (after Step4 canvas is mounted)
    Container3D.init();

    // 4. Bind centralized event handlers
    this.bindEvents();

    // 5. Open last active step
    this.goToStep(Store.state.activeStep || 1);
  }
};

window.addEventListener('DOMContentLoaded', () => App.init());