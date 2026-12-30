/* =========================================================================
   PURE CALCULATION ENGINE (ZERO NaN / SAFE GUARDS)
   ========================================================================= */
const Calc = {
  convert(amount, fromCurr, toCurr) {
    const v = safeNum(amount, 0);
    if (fromCurr === toCurr) return v;
    const r = Store.state.rates || {};
    const fromR = safeNum(r[fromCurr], 1) || 1;
    const toR = safeNum(r[toCurr], 1) || 1;
    return (v / fromR) * toR;
  },

  fmtMoney(val, curr = Store.state.quoteCurrency, dec = 2) {
    const n = safeNum(val, 0);
    return `${CURR_SYM[curr] || ''}${n.toLocaleString('en-US', {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec
    })}`;
  },

  fmtNum(val, dec = 0) {
    return safeNum(val, 0).toLocaleString('en-US', {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec
    });
  },

  packById(id) {
    return Store.state.packCatalog.find(p => p.id === id) || null;
  },

  blendPricePerKg(blendId, targetCurr = Store.state.quoteCurrency) {
    const bl = Store.state.blends.find(b => b.id === blendId);
    if (!bl) return 0;
    let usd = 0;
    (bl.components || []).forEach(c => {
      const rm = Store.state.rawMaterials.find(r => r.id === c.rawId);
      if (rm) {
        usd += (safeNum(c.pct) / 100) * this.convert(rm.pricePerKg, rm.currency, 'USD');
      }
    });
    if (bl.useOptional) {
      usd = usd * (1 + safeNum(bl.lossPct) / 100) + safeNum(bl.blendCostPerKg);
    }
    return this.convert(usd, 'USD', targetCurr);
  },

  packUnitCalc(unit, targetCurr = Store.state.quoteCurrency) {
    let packCost = 0;
    let tareKg = 0;

    const add = (id, mult = 1) => {
      const p = this.packById(id);
      if (!p) return;
      packCost += this.convert(p.price, p.currency, targetCurr) * mult;
      tareKg += safeNum(p.tareKg) * mult;
    };

    if (unit.type === 'drum') {
      add(unit.drumId, 1);
      add(unit.capId, 1);
    } else if (unit.type === 'jerrycan') {
      add(unit.jerrycanId, 1);
      add(unit.capId, 1);
      add(unit.frontLabelId, 1);
      add(unit.backLabelId || unit.frontLabelId, 1);
    } else if (unit.type === 'carton') {
      const n = Math.max(1, parseInt(unit.bottleCount) || 4);
      add(unit.cartonId, 1);
      add(unit.bottleId, n);
      add(unit.capId, n);
      add(unit.frontLabelId, n);
      add(unit.backLabelId || unit.frontLabelId, n);
    }

    return { packCost, tareKg };
  },

  fpCalc(fp, targetCurr = Store.state.quoteCurrency) {
    if (!fp) {
      return {
        oilCost: 0,
        packCost: 0,
        extraCost: 0,
        prodCost: 0,
        netKg: 0,
        tareKg: 0,
        grossKg: 0
      };
    }

    const netKg = safeNum(fp.netWeightKg);
    const oilCost = netKg * this.blendPricePerKg(fp.blendId, targetCurr);
    const { packCost, tareKg } = this.packUnitCalc(fp, targetCurr);
    const extraCost = this.convert(fp.extraProdCost || 0, fp.extraProdCurr || 'EGP', targetCurr);

    return {
      oilCost,
      packCost,
      extraCost,
      prodCost: oilCost + packCost + extraCost,
      netKg,
      tareKg,
      grossKg: netKg + tareKg
    };
  },

  containerSummary() {
    const st = Store.state;
    const qc = st.quoteCurrency;
    const maxPayload = Math.max(1, safeNum(st.container.maxPayloadKg, 21700));
    const spec = CONTAINER_DEFAULTS[st.container.type] || CONTAINER_DEFAULTS['20ft'];

    let totalShipQC = this.convert(st.container.shippingAmount, st.container.shippingCurrency, qc);
    (st.container.extras || []).forEach(ex => {
      totalShipQC += this.convert(ex.amount, ex.currency, qc);
    });

    let totalUnits = 0;
    let totalNetKg = 0;
    let totalGrossKg = 0;

    const pre = (st.container.items || []).map((item, idx) => {
      const fp = st.finishedProducts.find(p => p.id === item.fpId);
      const m = this.fpCalc(fp, qc);
      const qty = Math.max(0, parseInt(item.qty) || 0);
      totalUnits += qty;
      totalNetKg += qty * m.netKg;
      totalGrossKg += qty * m.grossKg;
      return {
        item,
        fp,
        m,
        qty,
        color: CARGO_PALETTE[idx % CARGO_PALETTE.length]
      };
    });

    const shipPerGrossKg = totalGrossKg > 0 ? totalShipQC / totalGrossKg : 0;
    let grandOil = 0;
    let grandPack = 0;
    let grandCost = 0;
    let grandSell = 0;

    const rows = pre.map(r => {
      const unitShip = r.m.grossKg * shipPerGrossKg;
      const unitTotalCost = r.m.prodCost + unitShip;
      const isManual =
        r.item.manualPrice !== null &&
        r.item.manualPrice !== '' &&
        Number.isFinite(parseFloat(r.item.manualPrice));
      const unitSell = isManual
        ? parseFloat(r.item.manualPrice)
        : unitTotalCost * (1 + safeNum(r.item.profitPct) / 100);
      const unitProfit = unitSell - unitTotalCost;
      const actualPct = unitTotalCost > 0 ? (unitProfit / unitTotalCost) * 100 : 0;
      const lineCost = unitTotalCost * r.qty;
      const lineSell = unitSell * r.qty;
      const lineProfit = unitProfit * r.qty;

      grandOil += r.m.oilCost * r.qty;
      grandPack += (r.m.packCost + r.m.extraCost) * r.qty;
      grandCost += lineCost;
      grandSell += lineSell;

      return {
        ...r,
        unitShip,
        unitTotalCost,
        isManual,
        unitSell,
        unitProfit,
        actualPct,
        lineCost,
        lineSell,
        lineProfit,
        lineGrossKg: r.m.grossKg * r.qty
      };
    });

    const grandProfit = grandSell - grandCost;
    const marginPct = grandCost > 0 ? (grandProfit / grandCost) * 100 : 0;
    const fillPct = (totalGrossKg / maxPayload) * 100;

    return {
      qc,
      spec,
      maxPayload,
      totalShipQC,
      totalUnits,
      totalNetKg,
      totalGrossKg,
      fillPct,
      shipPerGrossKg,
      grandOil,
      grandPack,
      grandCost,
      grandSell,
      grandProfit,
      marginPct,
      rows
    };
  }
};
