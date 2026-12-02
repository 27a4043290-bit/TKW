



(() => {
  'use strict';




  const toast = document.getElementById('promoToast');
  let toastTimer;




  // Hiển thị thông báo
  function showToast(message) {
    if (!toast) return;




    toast.textContent = message;
    toast.classList.add('show');




    clearTimeout(toastTimer);




    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2200);
  }




  // Sao chép mã voucher
  async function copyText(value) {




    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return;
    }




    const textarea = document.createElement('textarea');




    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';




    document.body.appendChild(textarea);




    textarea.select();




    const copied = document.execCommand('copy');




    textarea.remove();




    if (!copied) {
      throw new Error('Không thể sao chép mã.');
    }
  }




  // Bắt sự kiện nút sao chép
  document.querySelectorAll('.copy-code[data-code]')
    .forEach(button => {




      button.addEventListener('click', async () => {




        const code = button.dataset.code;




        if (!code) return;




        try {




          await copyText(code);




          const originalText = button.textContent;




          button.textContent = 'Đã sao chép';




          showToast(`Đã sao chép mã ${code}`);




          setTimeout(() => {
            button.textContent = originalText;
          }, 1600);




        } catch (error) {




          showToast(
            'Không sao chép được mã. Vui lòng chọn và sao chép thủ công.'
          );




        }




      });




    });




})();


(function () {
  // Danh sách mã khớp với trang ưu đãi
  const VOUCHERS = {
    FREESHIP50: { type: 'ship',  value: 0.5,   min: 0,      text: 'Giảm 50% phí ship' },
    MUSE50K:    { type: 'money', value: 50000, min: 300000, text: 'Giảm 50.000₫' },
    MUSE30K:    { type: 'money', value: 30000, min: 200000, text: 'Giảm 30.000₫' },
    MUSE15K:    { type: 'money', value: 15000, min: 100000, text: 'Giảm 15.000₫' }
  };


  const $ = (id) => document.getElementById(id);
  const toNum = (s) => parseInt(String(s || '').replace(/[^\d]/g, ''), 10) || 0;
  const fmt = (n) => n.toLocaleString('vi-VN') + '₫';


  let applied = null; // mã đang áp dụng


  function showMsg(text, ok) {
    const m = $('msg');
    if (!m) return;
    m.textContent = text;
    m.style.color = ok ? '#2e7d32' : '#c62828';
  }


  function calcDiscount(v, sub, ship) {
    return v.type === 'ship' ? Math.round(ship * v.value) : Math.min(v.value, sub);
  }


  // Tính lại và hiển thị tổng tiền
  function recalc() {
    const sub = toNum($('sub').textContent);
    const ship = toNum($('ship').textContent);
    let row = $('discRow');


    if (applied) {
      const v = VOUCHERS[applied];
      if (sub < v.min) {
        showMsg('Mã ' + applied + ' chỉ áp dụng cho đơn từ ' + fmt(v.min), false);
        applied = null;
      }
    }


    if (!applied) {
      if (row) row.remove();
      return;
    }


    const v = VOUCHERS[applied];
    const discount = calcDiscount(v, sub, ship);


    if (!row) {
      row = document.createElement('div');
      row.id = 'discRow';
      $('tot').parentElement.before(row); // chèn trước dòng "Tổng"
    }
    const html = '<span>Mã giảm giá (' + applied + ')</span><b>-' + fmt(discount) + '</b>';
    if (row.innerHTML !== html) row.innerHTML = html;


    const total = Math.max(0, sub + ship - discount);
    if (toNum($('tot').textContent) !== total || !$('tot').textContent.includes('₫')) {
      $('tot').textContent = fmt(total);
    }
  }


  // Bấm "Áp dụng"
  document.addEventListener('click', function (e) {
    if (!e.target.closest('#apply')) return;
    e.stopImmediatePropagation(); // chặn code cũ (nếu có) xử lý nút này


    const code = $('code').value.trim().toUpperCase();
    if (!code) { showMsg('Vui lòng nhập mã giảm giá.', false); return; }


    const v = VOUCHERS[code];
    if (!v) { applied = null; recalc(); showMsg('Mã giảm giá không hợp lệ.', false); return; }


    const sub = toNum($('sub').textContent);
    if (sub === 0) { showMsg('Giỏ hàng đang trống.', false); return; }
    if (sub < v.min) {
      showMsg('Mã ' + code + ' chỉ áp dụng cho đơn từ ' + fmt(v.min) + '.', false);
      return;
    }


    applied = code;
    recalc();
    if (applied) showMsg('Áp dụng mã ' + code + ' thành công: ' + v.text + '.', true);
  }, true);


  // Khi code cũ cập nhật tạm tính / ship / tổng thì tính lại
  const obs = new MutationObserver(recalc);
  ['sub', 'ship', 'tot'].forEach(function (id) {
    const el = $(id);
    if (el) obs.observe(el, { childList: true, characterData: true, subtree: true });
  });


  // Để code đặt hàng lấy thông tin mã
  window.getVoucherInfo = function () {
    if (!applied) return null;
    const sub = toNum($('sub').textContent);
    const ship = toNum($('ship').textContent);
    return { code: applied, discount: calcDiscount(VOUCHERS[applied], sub, ship) };
  };
})();













