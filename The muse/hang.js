// ===== HẠNG THÀNH VIÊN: nơi duy nhất chỉnh quyền lợi =====
(() => {
  'use strict';

  const TIERS = [
    { name: 'Thành viên', min: 0,    orderPct: 0,  shipPct: 10  },
    { name: 'Bạc',        min: 500,  orderPct: 10, shipPct: 30  },
    { name: 'Vàng',       min: 1500, orderPct: 20, shipPct: 50  },
    { name: 'Kim cương',  min: 3000, orderPct: 30, shipPct: 100 }
  ];

  TIERS.forEach(t => {
    t.perks = [];
    if (t.orderPct > 0) t.perks.push(`Giảm ${t.orderPct}% trên đơn hàng`);
    t.perks.push(
      t.shipPct >= 100
        ? 'Freeship cả nội thành và ngoại thành'
        : `Giảm ${t.shipPct}% phí ship`
    );
  });

  const get = k => { try { return localStorage.getItem(k); } catch { return null; } };
  const arr = v => { try { const p = JSON.parse(v || '[]'); return Array.isArray(p) ? p : []; } catch { return []; } };
  const num = v => typeof v === 'number' ? (Number.isFinite(v) ? v : 0)
                                          : Number(String(v ?? '').replace(/[^\d-]/g, '')) || 0;

  function getPoints(email) {
    const mail = String(email ?? get('email') ?? '').trim().toLowerCase();
    const okMail = mail && mail !== 'chưa cập nhật email';
    const done = ['hoàn thành', 'completed', 'done'];

    const total = arr(get('muse_orders')).reduce((sum, o) => {
      if (okMail && String(o.email || '').trim().toLowerCase() !== mail) return sum;
      if (!done.includes(String(o.status || '').trim().toLowerCase())) return sum;

      let amount;
      if (o.subtotal != null) amount = num(o.subtotal) - num(o.discount);
      else if (o.total != null) amount = num(o.total) - num(o.shippingFee);
      else amount = (o.items || []).reduce((t, i) => t + num(i.price) * num(i.qty || i.quantity), 0);

      return sum + Math.max(amount, 0);
    }, 0);

    return Math.floor(total / 10000);
  }

  function getTier(points) {
    let level = 0;
    TIERS.forEach((t, i) => { if (points >= t.min) level = i; });
    return { level, ...TIERS[level] };
  }

  function calc(subtotal, shipFee) {
    const loggedIn = get('daDangNhap') === 'true';
    if (!loggedIn) {
      return { tier: null, orderDiscount: 0, shipDiscount: 0, ship: shipFee, total: subtotal + shipFee };
    }
    const tier = getTier(getPoints());
    const orderDiscount = Math.round(subtotal * tier.orderPct / 100);
    const shipDiscount  = Math.round(shipFee * tier.shipPct / 100);
    const ship = shipFee - shipDiscount;
    return { tier, orderDiscount, shipDiscount, ship, total: subtotal - orderDiscount + ship };
  }

  window.MuseTier = { TIERS, getPoints, getTier, calc };
})();