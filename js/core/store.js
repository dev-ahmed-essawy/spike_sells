/* =========================================================================
   CONSTANTS, HELPERS, VERSIONED STATE STORE & FACTORY DEFAULTS
   ========================================================================= */
const STORE_KEY = 'spikelube_erp_v7';
const SCENARIOS_KEY = 'spikelube_erp_v7_scenarios';
const CURR_SYM = { USD: '$', EGP: 'EGP ', EUR: '€', SAR: 'SAR ', AED: 'AED ' };
const PROFIT_PRESETS = [0, 5, 8, 10, 12, 15, 18, 20, 25, 30, 35, 40, 50];
const CARGO_PALETTE = ['#f6a80e', '#38bdf8', '#10b981', '#a78bfa', '#fb7185', '#fb923c'];

const PACK_CATEGORIES = [
  { id: 'drum_body', label: 'براميل معدنية' },
  { id: 'drum_cap', label: 'أطقم أغطية براميل' },
  { id: 'jerrycan_body', label: 'جراكن بلاستيك' },
  { id: 'jerrycan_cap', label: 'أغطية جراكن' },
  { id: 'jerrycan_label', label: 'ملصقات جراكن' },
  { id: 'carton_box', label: 'كراتين ورقية فارغة' },
  { id: 'bottle_body', label: 'عبوات بلاستيكية' },
  { id: 'bottle_cap', label: 'أغطية عبوات' },
  { id: 'bottle_label', label: 'ملصقات عبوات' }
];

const CONTAINER_DEFAULTS = {
  '20ft': { maxPayload: 21700, length: 6.0, width: 2.4, height: 2.4 },
  '40ft': { maxPayload: 26500, length: 9.0, width: 2.4, height: 2.4 },
  'custom': { maxPayload: 24000, length: 7.5, width: 2.4, height: 2.5 }
};

function genId(p = 'id') {
  return `${p}_${Math.random().toString(36).slice(2, 9)}`;
}

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function safeNum(v, fb = 0) {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : fb;
}

function createDefaultState() {
  return {
    activeStep: 1,
    quoteCurrency: 'USD',
    rates: { USD: 1, EGP: 50, EUR: 0.92, SAR: 3.75, AED: 3.67 },
    rawMaterials: [
      { id: 'rm_sn150', name: 'Base Oil SN150', type: 'base_oil', pricePerKg: 1.05, currency: 'USD' },
      { id: 'rm_sn500', name: 'Base Oil SN500', type: 'base_oil', pricePerKg: 1.12, currency: 'USD' },
      { id: 'rm_bs150', name: 'Bright Stock BS150', type: 'base_oil', pricePerKg: 1.35, currency: 'USD' },
      { id: 'rm_add_eng', name: 'Engine Additive Package', type: 'additive', pricePerKg: 3.40, currency: 'USD' },
      { id: 'rm_add_hyd', name: 'Hydraulic AW Additive', type: 'additive', pricePerKg: 2.90, currency: 'USD' },
      { id: 'rm_add_gear', name: 'Gear EP Additive', type: 'additive', pricePerKg: 3.60, currency: 'USD' },
      { id: 'rm_vii', name: 'VI Improver Polymer', type: 'additive', pricePerKg: 4.10, currency: 'USD' }
    ],
    blends: [
      { id: 'bl_15w40', name: 'SPIKELUBE ENGINE OIL 15W40', components: [{ rawId: 'rm_sn150', pct: 35 }, { rawId: 'rm_sn500', pct: 51 }, { rawId: 'rm_add_eng', pct: 9 }, { rawId: 'rm_vii', pct: 5 }], useOptional: false, density: 0.88, lossPct: 0.5, blendCostPerKg: 0 },
      { id: 'bl_20w50', name: 'SPIKELUBE ENGINE OIL 20W50', components: [{ rawId: 'rm_sn500', pct: 70 }, { rawId: 'rm_bs150', pct: 18 }, { rawId: 'rm_add_eng', pct: 8 }, { rawId: 'rm_vii', pct: 4 }], useOptional: false, density: 0.89, lossPct: 0.5, blendCostPerKg: 0 },
      { id: 'bl_aw10', name: 'SPIKELUBE HYDRAULIC OIL AW10', components: [{ rawId: 'rm_sn150', pct: 97 }, { rawId: 'rm_add_hyd', pct: 3 }], useOptional: false, density: 0.86, lossPct: 0.5, blendCostPerKg: 0 },
      { id: 'bl_aw68', name: 'SPIKELUBE HYDRAULIC OIL AW68', components: [{ rawId: 'rm_sn150', pct: 30 }, { rawId: 'rm_sn500', pct: 67 }, { rawId: 'rm_add_hyd', pct: 3 }], useOptional: false, density: 0.88, lossPct: 0.5, blendCostPerKg: 0 },
      { id: 'bl_85w140', name: 'SPIKELUBE GEAR OIL 85W140', components: [{ rawId: 'rm_sn500', pct: 45 }, { rawId: 'rm_bs150', pct: 49 }, { rawId: 'rm_add_gear', pct: 6 }], useOptional: false, density: 0.90, lossPct: 0.5, blendCostPerKg: 0 },
      { id: 'bl_85w90', name: 'SPIKELUBE GEAR OIL 85W90', components: [{ rawId: 'rm_sn500', pct: 65 }, { rawId: 'rm_bs150', pct: 29 }, { rawId: 'rm_add_gear', pct: 6 }], useOptional: false, density: 0.89, lossPct: 0.5, blendCostPerKg: 0 }
    ],
    packCatalog: [
      { id: 'pk_d_new', category: 'drum_body', name: 'برميل معدني 208 لتر درجة أولى', price: 1150, currency: 'EGP', tareKg: 18.0 },
      { id: 'pk_d_ref', category: 'drum_body', name: 'برميل معدني 208 لتر مجدد', price: 780, currency: 'EGP', tareKg: 17.5 },
      { id: 'pk_dc1', category: 'drum_cap', name: 'طقم غطاء وأختام قياسي', price: 45, currency: 'EGP', tareKg: 0.2 },
      { id: 'pk_dc2', category: 'drum_cap', name: 'طقم أختام مطبوعة SPIKELUBE', price: 65, currency: 'EGP', tareKg: 0.2 },
      { id: 'pk_j20_l', category: 'jerrycan_body', name: 'جركن 20 لتر وزن خفيف', price: 75, currency: 'EGP', tareKg: 0.95 },
      { id: 'pk_j20_h', category: 'jerrycan_body', name: 'جركن 20 لتر وزن ثقيل', price: 95, currency: 'EGP', tareKg: 1.25 },
      { id: 'pk_j25', category: 'jerrycan_body', name: 'جركن 25 لتر قياسي', price: 110, currency: 'EGP', tareKg: 1.40 },
      { id: 'pk_jc1', category: 'jerrycan_cap', name: 'غطاء جركن عادي', price: 8, currency: 'EGP', tareKg: 0.05 },
      { id: 'pk_jc2', category: 'jerrycan_cap', name: 'غطاء جركن بختم أمان', price: 12, currency: 'EGP', tareKg: 0.06 },
      { id: 'pk_jl1', category: 'jerrycan_label', name: 'ملصق جركن قياسي', price: 6, currency: 'EGP', tareKg: 0.01 },
      { id: 'pk_jl2', category: 'jerrycan_label', name: 'ملصق جركن حراري فاخر', price: 10, currency: 'EGP', tareKg: 0.01 },
      { id: 'pk_c1', category: 'carton_box', name: 'كرتون 1 لتر (12 عبوة)', price: 26, currency: 'EGP', tareKg: 0.48 },
      { id: 'pk_c4_1', category: 'carton_box', name: 'كرتون 4 لتر — صنف 1 اقتصادي', price: 24, currency: 'EGP', tareKg: 0.45 },
      { id: 'pk_c4_2', category: 'carton_box', name: 'كرتون 4 لتر — صنف 2 دوبلكس فاخر', price: 36, currency: 'EGP', tareKg: 0.55 },
      { id: 'pk_c5', category: 'carton_box', name: 'كرتون 5 لتر قياسي', price: 32, currency: 'EGP', tareKg: 0.52 },
      { id: 'pk_b1', category: 'bottle_body', name: 'عبوة بلاستيك 1 لتر', price: 9, currency: 'EGP', tareKg: 0.07 },
      { id: 'pk_b4', category: 'bottle_body', name: 'عبوة بلاستيك 4 لتر', price: 22, currency: 'EGP', tareKg: 0.22 },
      { id: 'pk_b5', category: 'bottle_body', name: 'عبوة بلاستيك 5 لتر', price: 26, currency: 'EGP', tareKg: 0.26 },
      { id: 'pk_bc1', category: 'bottle_cap', name: 'غطاء عبوة عادي', price: 3, currency: 'EGP', tareKg: 0.015 },
      { id: 'pk_bc2', category: 'bottle_cap', name: 'غطاء عبوة بختم أمان وفويل', price: 5, currency: 'EGP', tareKg: 0.02 },
      { id: 'pk_bl_f', category: 'bottle_label', name: 'ملصق عبوة أمامي PVC فاخر', price: 4.5, currency: 'EGP', tareKg: 0.005 },
      { id: 'pk_bl_b', category: 'bottle_label', name: 'ملصق عبوة خلفي قياسي', price: 2.5, currency: 'EGP', tareKg: 0.005 }
    ],
    packTemplates: [
      { id: 'pt_d208', name: 'برميل 208 لتر درجة أولى', type: 'drum', literLabel: '208L', drumId: 'pk_d_new', capId: 'pk_dc1' },
      { id: 'pt_j20', name: 'جركن 20 لتر ثقيل فاخر', type: 'jerrycan', literLabel: '20L', jerrycanId: 'pk_j20_h', capId: 'pk_jc2', frontLabelId: 'pk_jl2', backLabelId: 'pk_jl2' },
      { id: 'pt_j25', name: 'جركن 25 لتر قياسي', type: 'jerrycan', literLabel: '25L', jerrycanId: 'pk_j25', capId: 'pk_jc1', frontLabelId: 'pk_jl1', backLabelId: 'pk_jl1' },
      { id: 'pt_c4x4', name: 'كرتونة 4×4 لتر دوبلكس', type: 'carton', literLabel: '4×4L', bottleSizeL: 4, bottleCount: 4, cartonId: 'pk_c4_2', bottleId: 'pk_b4', capId: 'pk_bc2', frontLabelId: 'pk_bl_f', backLabelId: 'pk_bl_b' },
      { id: 'pt_c12x1', name: 'كرتونة 12×1 لتر قياسي', type: 'carton', literLabel: '12×1L', bottleSizeL: 1, bottleCount: 12, cartonId: 'pk_c1', bottleId: 'pk_b1', capId: 'pk_bc1', frontLabelId: 'pk_bl_f', backLabelId: 'pk_bl_b' }
    ],
    finishedProducts: [
      { id: 'fp_1', name: 'SPIKELUBE ENGINE OIL 15W40', blendId: 'bl_15w40', type: 'drum', literLabel: '208L', netWeightKg: 183, drumId: 'pk_d_new', capId: 'pk_dc1', extraProdCost: 0, extraProdCurr: 'EGP' },
      { id: 'fp_2', name: 'SPIKELUBE ENGINE OIL 20W50', blendId: 'bl_20w50', type: 'jerrycan', literLabel: '20L', netWeightKg: 17.8, jerrycanId: 'pk_j20_h', capId: 'pk_jc2', frontLabelId: 'pk_jl2', backLabelId: 'pk_jl2', extraProdCost: 0, extraProdCurr: 'EGP' },
      { id: 'fp_3', name: 'SPIKELUBE HYDRAULIC OIL AW68', blendId: 'bl_aw68', type: 'jerrycan', literLabel: '25L', netWeightKg: 22.0, jerrycanId: 'pk_j25', capId: 'pk_jc1', frontLabelId: 'pk_jl1', backLabelId: 'pk_jl1', extraProdCost: 0, extraProdCurr: 'EGP' },
      { id: 'fp_4', name: 'SPIKELUBE ENGINE OIL 15W40', blendId: 'bl_15w40', type: 'carton', literLabel: '4×4L', netWeightKg: 14.1, bottleSizeL: 4, bottleCount: 4, cartonId: 'pk_c4_2', bottleId: 'pk_b4', capId: 'pk_bc2', frontLabelId: 'pk_bl_f', backLabelId: 'pk_bl_b', extraProdCost: 0, extraProdCurr: 'EGP' },
      { id: 'fp_5', name: 'SPIKELUBE ENGINE OIL 20W50', blendId: 'bl_20w50', type: 'carton', literLabel: '12×1L', netWeightKg: 10.7, bottleSizeL: 1, bottleCount: 12, cartonId: 'pk_c1', bottleId: 'pk_b1', capId: 'pk_bc1', frontLabelId: 'pk_bl_f', backLabelId: 'pk_bl_b', extraProdCost: 0, extraProdCurr: 'EGP' },
      { id: 'fp_6', name: 'SPIKELUBE GEAR OIL 85W90', blendId: 'bl_85w90', type: 'jerrycan', literLabel: '20L', netWeightKg: 17.8, jerrycanId: 'pk_j20_l', capId: 'pk_jc1', frontLabelId: 'pk_jl1', backLabelId: 'pk_jl1', extraProdCost: 0, extraProdCurr: 'EGP' }
    ],
    container: {
      type: '20ft',
      maxPayloadKg: 21700,
      shippingAmount: 1950,
      shippingCurrency: 'USD',
      extras: [{ id: 'ex_1', label: 'تخليص جمركي ونقل داخلي', amount: 18000, currency: 'EGP' }],
      items: [
        { id: 'ci_1', fpId: 'fp_1', qty: 36, profitPct: 15, manualPrice: null },
        { id: 'ci_2', fpId: 'fp_2', qty: 240, profitPct: 18, manualPrice: null },
        { id: 'ci_3', fpId: 'fp_4', qty: 260, profitPct: 15, manualPrice: null },
        { id: 'ci_4', fpId: 'fp_6', qty: 180, profitPct: 15, manualPrice: null }
      ]
    },
    quotation: {
      clientName: '',
      location: 'LOCATION Co. 6 Million-10TH Of Ramadan Al sharqia',
      email: 'EMAIL   info@spikelube.co',
      date: new Date().toISOString().slice(0, 10),
      ref: 'Q-2026-01',
      showDate: false,
      showQtyTotal: false,
      customLogo: null
    }
  };
}

const Store = {
  state: null,

  load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (
          p &&
          Array.isArray(p.rawMaterials) &&
          Array.isArray(p.blends) &&
          Array.isArray(p.packCatalog) &&
          Array.isArray(p.finishedProducts)
        ) {
          this.state = p;
          return;
        }
      }
    } catch (e) {}
    this.state = createDefaultState();
  },

  save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(this.state));
    } catch (e) {}
  }
};

Store.load();