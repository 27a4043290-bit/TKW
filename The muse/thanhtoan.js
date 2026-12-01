// thanhtoan.js - Xử lý trang thanh toán

(function () {

    // 1. CẤU HÌNH
    const KEY = 'cart';
<<<<<<< HEAD
const ORDERS_KEY = 'muse_orders';   // trùng với key mà canhan.js đọc
const FEE_IN = 25000;
const FEE_OUT = 35000;

// Thông tin nhận tiền (THAY BẰNG THÔNG TIN THẬT CỦA BẠN)
const BANK = {
    id: 'MB',                 // mã ngân hàng theo VietQR: MB, VCB, TCB, ACB, BIDV, VPB...
    name: 'MB Bank',          // tên hiển thị
    account: '0123456789',    // số tài khoản
    holder: 'The Muse'        // tên chủ tài khoản
};

    // Mã ưu đãi (khớp với trang ưu đãi)
const VOUCHERS = {
    FREESHIP200: { type: 'ship', value: 1, min: 200000, withShip: true, text: 'Miễn phí ship' },
    FREESHIP50: { type: 'ship',    value: 0.5,   min: 0,      text: 'Giảm 50% phí ship' },
    MUSE50K:    { type: 'money',   value: 50000, min: 300000, text: 'Giảm 50.000VND' },
    MUSE30K:    { type: 'money',   value: 30000, min: 200000, text: 'Giảm 30.000VND' },
    MUSE15K:    { type: 'money',   value: 15000, min: 100000, text: 'Giảm 15.000VND' },
    GIAM10:     { type: 'percent', value: 0.1,   min: 0,      text: 'Giảm 10% tiền hàng' }
};
    const HOME_URL = 'trangchu.html';
<<<<<<< HEAD
    const PROFILE_URL = 'canhan.html';
    const ORDER_URL = 'donhang.html'; 
=======
    const PROFILE_URL = 'canhan.html';  // đổi thành 'taikhoan.html' nếu trang của bạn tên vậy
>>>>>>> origin/feature/huyentrang
=======
    const ORDERS_KEY = 'muse_orders';   // trùng với key mà trang tài khoản đọc
    const FEE_IN = 25000;
    const FEE_OUT = 35000;

    // Thông tin nhận tiền (THAY BẰNG THÔNG TIN THẬT CỦA BẠN)
    const BANK = {
        id: 'MB',                 // mã ngân hàng theo VietQR: MB, VCB, TCB, ACB, BIDV, VPB...
        name: 'MB Bank',          // tên hiển thị
        account: '0123456789',    // số tài khoản
        holder: 'The Muse'    // tên chủ tài khoản, viết hoa không dấu
    };

    // Mã ưu đãi (khớp với trang ưu đãi)
    const VOUCHERS = {
        FREESHIP50: { type: 'ship',    value: 0.5,   min: 0,      text: 'Giảm 50% phí ship' },
        MUSE50K:    { type: 'money',   value: 50000, min: 300000, text: 'Giảm 50.000VND' },
        MUSE30K:    { type: 'money',   value: 30000, min: 200000, text: 'Giảm 30.000VND' },
        MUSE15K:    { type: 'money',   value: 15000, min: 100000, text: 'Giảm 15.000VND' },
        GIAM10:     { type: 'percent', value: 0.1,   min: 0,      text: 'Giảm 10% tiền hàng' }
    };
>>>>>>> origin/feature/maingoc

    const INNER = [
        'Ba Đình', 'Hoàn Kiếm', 'Hai Bà Trưng', 'Đống Đa',
        'Tây Hồ', 'Cầu Giấy', 'Thanh Xuân', 'Hoàng Mai',
        'Long Biên', 'Nam Từ Liêm', 'Bắc Từ Liêm', 'Hà Đông'
    ];

    const OUTER = [
        'Sơn Tây', 'Ba Vì', 'Phúc Thọ', 'Đan Phượng',
        'Hoài Đức', 'Quốc Oai', 'Thạch Thất', 'Chương Mỹ',
        'Thanh Oai', 'Thường Tín', 'Phú Xuyên', 'Ứng Hòa',
        'Mỹ Đức', 'Mê Linh', 'Sóc Sơn', 'Đông Anh',
        'Gia Lâm', 'Thanh Trì'
    ];

    const $ = id => document.getElementById(id);

    const fmt = n => Number(n).toLocaleString('en-US') + 'VND';

    const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]));

    const pad = n => String(n).padStart(2, '0');

<<<<<<< HEAD
const newOrderCode = () => 'MUSE' + String(Date.now()).slice(-6);

let orderCode = newOrderCode();    
    let appliedCode = '';   // MỚI: mã đang áp dụng (để lưu vào đơn)
=======
    const newOrderCode = () => 'MUSE' + String(Date.now()).slice(-6);

    let orderCode = newOrderCode();
    let appliedCode = '';   // mã giảm giá đang áp dụng (để lưu vào đơn)
>>>>>>> origin/feature/maingoc

    // 2. HIỂN THỊ NGÀY
    const now = new Date();

    $('today').textContent =
        pad(now.getDate()) + '/' +
        pad(now.getMonth() + 1) + '/' +
        now.getFullYear();

    const todayISO =
        now.getFullYear() + '-' +
        pad(now.getMonth() + 1) + '-' +
        pad(now.getDate());

    $('date').min = todayISO;

    // 3. THÊM DANH SÁCH QUẬN / HUYỆN
    const district = $('district');

    function themNhom(tenNhom, danhSach) {
        const nhom = document.createElement('optgroup');
        nhom.label = tenNhom;

        danhSach.forEach(ten => {
            const option = document.createElement('option');
            option.value = ten;
            option.textContent = ten;
            nhom.appendChild(option);
        });

        district.appendChild(nhom);
    }

    themNhom('Nội thành (phí ship 25,000VND)', INNER);
    themNhom('Ngoại thành (phí ship 35,000VND)', OUTER);

    // 4. ĐỌC VÀ LƯU GIỎ HÀNG
    function loadCart() {
        try {
            const data = JSON.parse(localStorage.getItem(KEY) || '[]');
            return Array.isArray(data) ? data : [];
        } catch (e) {
            return [];
        }
    }

    function saveCart() {
        localStorage.setItem(KEY, JSON.stringify(cart));
        window.dispatchEvent(new Event('cart-updated'));
    }

    let cart = loadCart();
    // 4.1. TỰ ĐỘNG ĐIỀN NGÀY VÀ GIỜ TỪ TRANG THIẾT KẾ BÁNH
const customItem = [...cart].reverse().find(
    item => item.custom && item.custom.design
);

if (customItem) {
    const design = customItem.custom.design;

    // Tự động điền ngày nhận bánh
    if (design.date) {
        $('date').value = design.date;
    }

    // Tự động điền giờ nhận bánh nếu trùng với lựa chọn ở trang thanh toán
    if (design.time) {
        const slot = $('slot');

        const option = [...slot.options].find(
            opt => opt.value === design.time ||
                   opt.textContent.trim() === design.time
        );

        if (option) {
            slot.value = option.value;
        }
    }
}

    // MỚI: lưu đơn hàng để trang tài khoản đọc
    function saveOrder(order) {
        let orders = [];

        try {
            const data = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
            if (Array.isArray(data)) orders = data;
        } catch (e) {}

        orders.unshift(order); // đơn mới nhất nằm trên cùng
        localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
        window.dispatchEvent(new Event('orders-updated'));
    }

    // Lưu đơn hàng để trang tài khoản đọc
    function saveOrder(order) {
        let orders = [];

        try {
            const data = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
            if (Array.isArray(data)) orders = data;
        } catch (e) {}

        orders.unshift(order); // đơn mới nhất nằm trên cùng
        localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
        window.dispatchEvent(new Event('orders-updated'));
    }

    // 5. TÍNH PHÍ GIAO HÀNG
    function shipFee() {
        if (!district.value) return null;

        return INNER.includes(district.value)
            ? FEE_IN
            : FEE_OUT;
    }
// Kiểm tra đơn có đủ điều kiện dùng mã không.
// Mã có withShip thì tính cả phí ship vào mức tối thiểu.
function duDieuKien(v, goc) {
    const phi = cart.length ? (shipFee() || 0) : 0;
    return (v.withShip ? goc + phi : goc) >= v.min;
}

// Câu mô tả điều kiện để hiện trong thông báo
function textDieuKien(v) {
    return fmt(v.min) + (v.withShip ? ' (đã gồm phí ship)' : '');
}
    // 6. LẤY PHƯƠNG THỨC THANH TOÁN
    function payMethod() {
        const selected = document.querySelector('input[name="pay"]:checked');
        return selected ? selected.value : 'cod';
    }

<<<<<<< HEAD
// 7. MÃ QR ĐỘNG (đúng số tiền + đúng mã đơn)
let lastQR = '';   // nhớ link QR gần nhất để không tải lại ảnh vô ích

function qrUrl(amount, content) {
    return 'https://img.vietqr.io/image/' + BANK.id + '-' + BANK.account + '-compact2.png'
        + '?amount=' + amount
        + '&addInfo=' + encodeURIComponent(content)
        + '&accountName=' + encodeURIComponent(BANK.holder);
}

function renderQR() {
    const qrBox = $('qrBox');
    const qrImg = $('qrImg');
    const qrWait = $('qrWait');
    const qrInfo = $('qrInfo');
=======
    // 7. TÍNH TIỀN (dùng chung cho render() và nút Đặt hàng)
    function tinhTien() {
        const goc = cart.reduce((sum, it) => sum + it.price * it.qty, 0);
        const phiGoc = cart.length ? shipFee() : 0;

        let giam = 0;       // giảm tiền hàng
        let giamShip = 0;   // giảm phí ship

        const v = VOUCHERS[appliedCode];
        if (v && goc >= v.min) {
            if (v.type === 'percent') giam = Math.round(goc * v.value);
            else if (v.type === 'money') giam = Math.min(v.value, goc);
            else if (v.type === 'ship') giamShip = phiGoc ? Math.round(phiGoc * v.value) : 0;
        }

        const tamTinh = goc;
        const phiShip = phiGoc === null ? null : phiGoc - giamShip;
        const tong = Math.max(0, tamTinh - giam + (phiShip || 0));

        return { goc, giam, tamTinh, phiGoc, giamShip, phiShip, tong };
    }

    // 8. MÃ QR ĐỘNG (đúng số tiền + đúng mã đơn)
    let lastQR = '';   // nhớ link QR gần nhất để không tải lại ảnh vô ích

    function qrUrl(amount, content) {
        return 'https://img.vietqr.io/image/' + BANK.id + '-' + BANK.account + '-compact2.png'
            + '?amount=' + amount
            + '&addInfo=' + encodeURIComponent(content)
            + '&accountName=' + encodeURIComponent(BANK.holder);
    }

    function renderQR() {
        const qrBox = $('qrBox');
        const qrImg = $('qrImg');
        const qrWait = $('qrWait');
        const qrInfo = $('qrInfo');

        const hienQR = payMethod() === 'online' && cart.length > 0;
        qrBox.hidden = !hienQR;
>>>>>>> origin/feature/maingoc

    const hienQR = payMethod() === 'online' && cart.length > 0;
    qrBox.hidden = !hienQR;

<<<<<<< HEAD
    if (!hienQR) return;

    const t = tinhTien();

    // Chưa chọn quận → chưa có phí ship → chưa biết tổng tiền
    if (t.phiShip === null) {
        lastQR = '';
        qrImg.hidden = true;
        qrInfo.hidden = true;
        qrWait.textContent = 'Chọn quận / huyện để hiện mã QR đúng số tiền.';
        qrWait.hidden = false;
        return;
    }

    // Thông tin chuyển khoản
    qrInfo.innerHTML =
        '<li><span>Ngân hàng</span><b>' + esc(BANK.name) + '</b></li>' +
        '<li><span>Số tài khoản</span><b>' + esc(BANK.account) + '</b></li>' +
        '<li><span>Chủ tài khoản</span><b>' + esc(BANK.holder) + '</b></li>' +
        '<li><span>Số tiền</span><b>' + esc(fmt(t.tong)) + '</b></li>' +
        '<li><span>Nội dung CK</span><b>' + esc(orderCode) + '</b></li>';
    qrInfo.hidden = false;

    // Chỉ tải lại ảnh khi số tiền hoặc mã đơn thay đổi
    const url = qrUrl(t.tong, orderCode);
    if (url === lastQR) return;

<<<<<<< HEAD
=======
        const t = tinhTien();

        // Chưa chọn quận → chưa có phí ship → chưa biết tổng tiền
        if (t.phiShip === null) {
            lastQR = '';
            qrImg.hidden = true;
            qrInfo.hidden = true;
            qrWait.textContent = 'Chọn quận / huyện để hiện mã QR đúng số tiền.';
            qrWait.hidden = false;
            return;
        }

        // Thông tin chuyển khoản
        qrInfo.innerHTML =
            '<li><span>Ngân hàng</span><b>' + esc(BANK.name) + '</b></li>' +
            '<li><span>Số tài khoản</span><b>' + esc(BANK.account) + '</b></li>' +
            '<li><span>Chủ tài khoản</span><b>' + esc(BANK.holder) + '</b></li>' +
            '<li><span>Số tiền</span><b>' + esc(fmt(t.tong)) + '</b></li>' +
            '<li><span>Nội dung CK</span><b>' + esc(orderCode) + '</b></li>';
        qrInfo.hidden = false;

        // Chỉ tải lại ảnh khi số tiền hoặc mã đơn thay đổi
        const url = qrUrl(t.tong, orderCode);
        if (url === lastQR) return;

        lastQR = url;
        qrImg.hidden = true;
        qrWait.textContent = 'Đang tạo mã QR...';
        qrWait.hidden = false;
        qrImg.src = url;
    }

    $('qrImg').addEventListener('load', function () {
        this.hidden = false;
        $('qrWait').hidden = true;
    });

    $('qrImg').addEventListener('error', function () {
        lastQR = '';   // để lần render sau thử tải lại
        this.hidden = true;
        $('qrWait').textContent =
            'Không tải được mã QR. Vui lòng kiểm tra kết nối mạng hoặc mã ngân hàng.';
>>>>>>> origin/feature/maingoc
        $('qrWait').hidden = false;
    });
     // Dòng mô tả ngắn cho bánh thiết kế riêng (cốt, nhân, kem, màu)
    function customLine(it) {
        const d = it.custom && it.custom.design;
        if (!d) return '';
        const parts = [d.cot, d.nhan, d.kem, d.mau];
        if (d.deco && d.deco.length) parts.push(d.deco.join(', '));
        return '<small>' + esc(parts.filter(Boolean).join(' · ')) + '</small>';
    }
=======
    lastQR = url;
    qrImg.hidden = true;
    qrWait.textContent = 'Đang tạo mã QR...';
    qrWait.hidden = false;
    qrImg.src = url;
}
>>>>>>> origin/feature/huyentrang

<<<<<<< HEAD
$('qrImg').addEventListener('load', function () {
    this.hidden = false;
    $('qrWait').hidden = true;
});

$('qrImg').addEventListener('error', function () {
    lastQR = '';   // để lần render sau thử tải lại
    this.hidden = true;
    $('qrWait').textContent =
        'Không tải được mã QR. Vui lòng kiểm tra kết nối mạng hoặc mã ngân hàng.';
    $('qrWait').hidden = false;
});
    // 8. HIỂN THỊ SẢN PHẨM VÀ TÍNH TIỀN

    // MỚI: gom toàn bộ phần tính tiền vào một hàm,
    // dùng chung cho render() và nút Đặt hàng
    // Hạng hiện tại của khách (null nếu chưa đăng nhập)
function hangHienTai() {
    if (localStorage.getItem('daDangNhap') !== 'true') return null;
    if (!window.MuseTier) return null;
    return MuseTier.getTier(MuseTier.getPoints());
}

function tinhTien() {
    const goc = cart.reduce((sum, it) => sum + it.price * it.qty, 0);
    const phiGoc = cart.length ? shipFee() : 0;

    // 1. Ưu đãi từ mã giảm giá
    let giamVoucher = 0;
    let tyLeShipVoucher = 0;

    const v = VOUCHERS[appliedCode];
    if (v && duDieuKien(v, goc)) {
        if (v.type === 'percent') giamVoucher = Math.round(goc * v.value);
        else if (v.type === 'money') giamVoucher = Math.min(v.value, goc);
        else if (v.type === 'ship') tyLeShipVoucher = v.value;
    }

    // 2. Ưu đãi tự động theo hạng thành viên
    const tier = hangHienTai();
    const giamHang = tier ? Math.round(goc * tier.orderPct / 100) : 0;
    const tyLeShipHang = tier ? tier.shipPct / 100 : 0;

    // 3. Tổng hợp
    const giam = Math.min(goc, giamVoucher + giamHang);
    const tyLeShip = Math.max(tyLeShipVoucher, tyLeShipHang);
    const giamShip = phiGoc ? Math.round(phiGoc * tyLeShip) : 0;

    const tamTinh = goc;
    const phiShip = phiGoc === null ? null : phiGoc - giamShip;
    const tong = Math.max(0, tamTinh - giam + (phiShip || 0));

    return { goc, giam, giamVoucher, giamHang, tier, tamTinh, phiGoc, giamShip, phiShip, tong };
}

    function render() {
    // Nếu giỏ giảm xuống dưới mức tối thiểu thì bỏ mã
    const v0 = VOUCHERS[appliedCode];
    const goc0 = cart.reduce((s, it) => s + it.price * it.qty, 0);
    if (v0 && !duDieuKien(v0, goc0)) {
    showCodeMsg('Mã ' + appliedCode + ' chỉ áp dụng cho đơn từ ' + textDieuKien(v0) + '.', false);
    appliedCode = '';
}

    const items = $('items');
=======
    // 9. HIỂN THỊ SẢN PHẨM VÀ TÍNH TIỀN
    function render() {
        // Nếu giỏ giảm xuống dưới mức tối thiểu thì bỏ mã
        const v0 = VOUCHERS[appliedCode];
        const goc0 = cart.reduce((s, it) => s + it.price * it.qty, 0);
        if (v0 && goc0 < v0.min) {
            showCodeMsg('Mã ' + appliedCode + ' chỉ áp dụng cho đơn từ ' + fmt(v0.min) + '.', false);
            appliedCode = '';
        }

        const items = $('items');
>>>>>>> origin/feature/maingoc

        if (cart.length === 0) {
            items.innerHTML =
                '<div class="empty">Giỏ hàng của bạn đang trống.</div>';
        } else {
            items.innerHTML = cart.map((it, i) => `
                <div class="item">
                    <div class="thumb">
                        ${it.img
                            ? `<img src="${esc(it.img)}" alt="">`
                            : '🍰'}
                    </div>

                    <div class="info">
                        ${esc(it.name)}

                        ${it.size
                            ? `<small>Size: <b>${esc(it.size)}</b></small>`
                            : ''}

                        <div class="qty">
                            <button type="button" data-a="-" data-i="${i}">−</button>
                            <span>${it.qty}</span>
                            <button type="button" data-a="+" data-i="${i}">+</button>
                            <button class="rm" type="button" data-a="x" data-i="${i}">
                                Xóa
                            </button>
                        </div>
                    </div>

                    <div class="pr">
                        ${it.qty}x <b>${fmt(it.price)}</b>
                    </div>
                </div>
            `).join('');
        }

        $('wishBox').hidden = cart.length === 0;

        // Tính tiền
        const t = tinhTien();

        $('sub').textContent = fmt(t.tamTinh);

        $('ship').textContent = t.phiShip === null
            ? 'Chọn quận / huyện'
            : fmt(t.phiShip);

        $('tot').textContent = fmt(t.tong);
<<<<<<< HEAD
                // Các dòng giảm giá (chèn trước dòng "Tổng")
function dongGiam(id, html) {
    let row = $(id);
    if (html) {
        if (!row) {
            row = document.createElement('div');
            row.id = id;
            $('tot').parentElement.before(row);
        }
        row.innerHTML = html;
    } else if (row) {
        row.remove();
    }
}

dongGiam('tierRow', t.giamHang > 0
    ? '<span>Ưu đãi hạng ' + esc(t.tier.name) + ' (-' + t.tier.orderPct + '%)</span><b>-' + fmt(t.giamHang) + '</b>'
    : '');

dongGiam('discRow', t.giamVoucher > 0
    ? '<span>Mã giảm giá (' + esc(appliedCode) + ')</span><b>-' + fmt(t.giamVoucher) + '</b>'
    : '');
=======

        // Dòng giảm giá (chèn trước dòng "Tổng")
        let row = $('discRow');
        if (t.giam > 0) {
            if (!row) {
                row = document.createElement('div');
                row.id = 'discRow';
                $('tot').parentElement.before(row);
            }
            row.innerHTML =
                '<span>Mã giảm giá (' + esc(appliedCode) + ')</span><b>-' + fmt(t.giam) + '</b>';
        } else if (row) {
            row.remove();
        }

>>>>>>> origin/feature/maingoc
        // Dòng gợi ý phí ship
        let hint = '';

        if (t.phiGoc === FEE_IN) {
            hint = 'Giao nội thành: phí ship 25,000VND';
        } else if (t.phiGoc === FEE_OUT) {
            hint = 'Giao ngoại thành: phí ship 35,000VND';
        }

        if (t.giamShip > 0) {
<<<<<<< HEAD
    hint += ' → giảm ' + fmt(t.giamShip) + ', còn ' + fmt(t.phiShip);
    if (t.tier && t.tier.shipPct > 0) hint += ' (ưu đãi hạng ' + t.tier.name + ')';
}
=======
            hint += ' → giảm ' + fmt(t.giamShip) + ', còn ' + fmt(t.phiShip);
        }
>>>>>>> origin/feature/maingoc

        $('feeHint').textContent = hint;

        renderQR();
    }

    // 10. TĂNG, GIẢM HOẶC XÓA SẢN PHẨM
    $('items').addEventListener('click', function (e) {
        const button = e.target.closest('button');

        if (!button) return;

        const i = Number(button.dataset.i);
        const action = button.dataset.a;

        if (!cart[i]) return;

        if (action === '+') {
            cart[i].qty++;
        } else if (action === '-') {
            cart[i].qty = Math.max(1, cart[i].qty - 1);
        } else if (action === 'x') {
            cart.splice(i, 1);
        }

        saveCart();
        render();
    });

    // 11. CẬP NHẬT KHI CHỌN QUẬN / PHƯƠNG THỨC THANH TOÁN
    district.addEventListener('change', render);

    document.querySelectorAll('input[name="pay"]').forEach(radio => {
        radio.addEventListener('change', render);
    });

<<<<<<< HEAD
   
    // 11. ÁP DỤNG MÃ GIẢM GIÁ

    // Dòng thông báo nhỏ dưới ô nhập mã (thay cho hộp thoại alert)
    const codeMsg = document.createElement('div');
    codeMsg.style.cssText = 'margin-top: 8px; font-size: 14px;';
    $('code').parentElement.insertAdjacentElement('afterend', codeMsg);

    function showCodeMsg(text, ok) {
        codeMsg.textContent = text;
        codeMsg.style.color = ok ? '#2e7d32' : '#c0392b';
    }

    function applyCode() {
    const code = $('code').value.trim().toUpperCase();
    const goc = cart.reduce((s, it) => s + it.price * it.qty, 0);

    if (!code) {
        appliedCode = '';
        showCodeMsg('', true);
    } else if (!VOUCHERS[code]) {
        appliedCode = '';
        showCodeMsg('Mã giảm giá không hợp lệ.', false);
    } else if (goc === 0) {
        appliedCode = '';
        showCodeMsg('Giỏ hàng đang trống.', false);
    } else if (VOUCHERS[code].withShip && !district.value) {
    appliedCode = '';
    showCodeMsg('Vui lòng chọn quận / huyện trước để tính phí ship.', false);
} else if (!duDieuKien(VOUCHERS[code], goc)) {
    appliedCode = '';
    showCodeMsg('Mã ' + code + ' chỉ áp dụng cho đơn từ ' + textDieuKien(VOUCHERS[code]) + '.', false);
} else {
        appliedCode = code;
        showCodeMsg('Áp dụng mã ' + code + ' thành công: ' + VOUCHERS[code].text + '.', true);
    }

    render();
}
=======
    // 12. ÁP DỤNG MÃ GIẢM GIÁ

    // Dòng thông báo nhỏ dưới ô nhập mã
    const codeMsg = document.createElement('div');
    codeMsg.style.cssText = 'margin-top: 8px; font-size: 14px;';
    $('code').parentElement.insertAdjacentElement('afterend', codeMsg);

    function showCodeMsg(text, ok) {
        codeMsg.textContent = text;
        codeMsg.style.color = ok ? '#2e7d32' : '#c0392b';
    }

    function applyCode() {
        const code = $('code').value.trim().toUpperCase();
        const goc = cart.reduce((s, it) => s + it.price * it.qty, 0);

        if (!code) {
            appliedCode = '';
            showCodeMsg('', true);
        } else if (!VOUCHERS[code]) {
            appliedCode = '';
            showCodeMsg('Mã giảm giá không hợp lệ.', false);
        } else if (goc === 0) {
            appliedCode = '';
            showCodeMsg('Giỏ hàng đang trống.', false);
        } else if (goc < VOUCHERS[code].min) {
            appliedCode = '';
            showCodeMsg('Mã ' + code + ' chỉ áp dụng cho đơn từ ' + fmt(VOUCHERS[code].min) + '.', false);
        } else {
            appliedCode = code;
            showCodeMsg('Áp dụng mã ' + code + ' thành công: ' + VOUCHERS[code].text + '.', true);
        }

        render();
    }

>>>>>>> origin/feature/maingoc
    $('apply').addEventListener('click', applyCode);

    // Dán mã vào ô là tự áp dụng luôn
    $('code').addEventListener('paste', function () {
        setTimeout(applyCode, 0);
    });
<<<<<<< HEAD
    // 12. BỎ VIỀN ĐỎ KHI NHẬP LẠI
=======

    // 13. BỎ VIỀN ĐỎ KHI NHẬP LẠI
>>>>>>> origin/feature/maingoc
    ['name', 'phone', 'district', 'addr', 'date', 'slot'].forEach(id => {
        ['input', 'change'].forEach(eventName => {
            $(id).addEventListener(eventName, function () {
                this.classList.remove('bad');
            });
        });
    });

    // 14. XỬ LÝ NÚT ĐẶT HÀNG
    const modal = $('successModal');

    $('place').addEventListener('click', function () {
        let hopLe = true;

        const checks = [
            ['name', value => value.trim() !== ''],
            ['phone', value =>
                /^(0\d{9}|\+84\d{9})$/.test(value.replace(/\s/g, ''))],
            ['district', value => value !== ''],
            ['addr', value => value.trim() !== ''],
            ['date', value => value !== '' && value >= todayISO],
            ['slot', value => value !== '']
        ];

        // Kiểm tra thông tin bắt buộc
        checks.forEach(([id, check]) => {
            const input = $(id);
            const dung = check(input.value);

            input.classList.toggle('bad', !dung);

            if (!dung) hopLe = false;
        });

        const msg = $('msg');

        msg.className = 'msg';
        msg.textContent = '';

        if (cart.length === 0) {
            msg.textContent = 'Giỏ hàng đang trống.';
            msg.classList.add('bad');
            return;
        }

        if (!hopLe) {
            msg.textContent =
                'Vui lòng điền đầy đủ và chính xác các thông tin bắt buộc (*).';
            msg.classList.add('bad');
            return;
        }

        // Lấy số liệu trước khi xóa giỏ
        const t = tinhTien();
        const maDon = orderCode;
        const online = payMethod() === 'online';
<<<<<<< HEAD
        // LƯU ĐƠN HÀNG CHO NGƯỜI BÁN
let danhSachDonHang = JSON.parse(
    localStorage.getItem('danhSachDonHang')
) || [];
=======
         // Tạo đơn hàng để trang theo dõi (donhang.html) đọc lại.
        // Một lần thanh toán = một đơn, mang đúng mã đơn (maDon) đã hiện cho khách;
        // bánh thiết kế riêng và món thường nằm chung trong đơn đó. orders.js tự dọn giỏ hàng.
        let donMoi = null;
 
        if (window.MuseOrders) {
            const goc = cart.reduce((sum, it) => sum + it.price * it.qty, 0);
            const phi = shipFee() || 0;
            const slotEl = $('slot');
            const slotText = slotEl.selectedOptions && slotEl.selectedOptions[0]
                ? slotEl.selectedOptions[0].textContent.trim()
                : slotEl.value;
 
            donMoi = MuseOrders.fromCart({
                id: maDon,
                customer: {
                    name: $('name').value.trim(),
                    phone: $('phone').value.trim(),
                    district: district.value,
                    addr: $('addr').value.trim()
                },
                delivery: { date: $('date').value, slot: slotText },
                pay: online ? 'online' : 'cod',
                shipFee: phi,
                grandTotal: Math.max(goc - Math.round(goc * rate), 0) + phi
            });
        } else {
            console.warn('Thiếu orders.js: đơn hàng chưa được lưu để trang theo dõi đọc. Hãy nạp orders.js trước thanhtoan.js.');
        }
>>>>>>> cc20834033cfcff0129d32389f7f56fb75909d61

<<<<<<< HEAD
<<<<<<< HEAD
const donHangMoi = {
    maDon: maDon,
    ngayDat: new Date().toLocaleString('vi-VN'),

    khachHang: {
        ten: $('name').value.trim(),
        sdt: $('phone').value.trim(),
        email: $('email').value.trim(),
        quanHuyen: $('district').value,
        diaChi: $('addr').value.trim()
    },

    ngayGiao: $('date').value,
    khungGio: $('slot').value,
    yeuCau: $('other').value.trim(),

    phuongThuc: online ? 'Chuyển khoản QR' : 'COD',

    sanPham: cart.map(item => ({
        ten: item.name,
        anh: item.img,
        size: item.size,
        gia: item.price,
        soLuong: item.qty
    })),

    tamTinh: $('sub').textContent,
    phiShip: $('ship').textContent,
    tongTien: tongText,

    trangThai: 'Chờ xác nhận'
};

danhSachDonHang.push(donHangMoi);

localStorage.setItem(
    'danhSachDonHang',
    JSON.stringify(danhSachDonHang)
);
=======
        // MỚI: lưu đơn hàng để trang tài khoản đọc
        saveOrder({
    id: maDon,
    code: maDon,                                    // canhan.js đọc order.code
    email: (localStorage.getItem('email') || '').trim().toLowerCase(), // để lọc đúng tài khoản
    createdAt: new Date().toISOString(),
    status: 'Hoàn thành',                           // để được cộng điểm
=======
        // Lưu đơn hàng để trang tài khoản đọc
        saveOrder({
            id: maDon,
            code: maDon,
            email: (localStorage.getItem('email') || '').trim().toLowerCase(),
            createdAt: new Date().toISOString(),
            status: 'Hoàn thành',
>>>>>>> origin/feature/maingoc
            payment: online ? 'online' : 'cod',
            coupon: appliedCode,
            customer: {
                name: $('name').value.trim(),
                phone: $('phone').value.trim(),
                district: $('district').value,
                address: $('addr').value.trim(),
                date: $('date').value,
                slot: $('slot').value
            },
            items: cart.map(it => ({
                name: it.name,
                size: it.size || '',
                qty: it.qty,
                price: it.price,
                img: it.img || ''
            })),
            subtotal: t.tamTinh,
            shipFee: t.phiShip,
            shipDiscount: t.giamShip,
<<<<<<< HEAD
           
discount: t.giam,
            tier: t.tier ? t.tier.name : '',
            tierDiscount: t.giamHang,
            total: t.tong
        });

>>>>>>> origin/feature/huyentrang
=======
            discount: t.giam,
            total: t.tong
        });

>>>>>>> origin/feature/maingoc
        // Hiển thị thông báo thành công
        $('successText').innerHTML =
            'Mã đơn hàng: <b>' + esc(maDon) + '</b><br>' +
            'Tổng thanh toán: <b>' + esc(fmt(t.tong)) + '</b><br>' +
            (online
<<<<<<< HEAD
                ? 'Bạn đã chọn thanh toán online.'
=======
                ? 'Bạn đã chọn chuyển khoản QR. Shop sẽ đối soát và xác nhận đơn hàng sớm nhất.'
>>>>>>> origin/feature/maingoc
                : 'Bạn thanh toán khi nhận hàng (COD).');

        modal.hidden = false;
        document.body.style.overflow = 'hidden';
        // Nút "Theo dõi đơn hàng" mở đúng đơn vừa đặt
        const track = $('trackLink') || modal.querySelector('.success-link.secondary');
        if (track) track.href = ORDER_URL + (donMoi ? '?id=' + encodeURIComponent(donMoi.id) : '');
 
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
 

        // Xóa giỏ hàng và reset mã giảm giá sau khi đặt
<<<<<<< HEAD
       cart = [];
appliedCode = '';
$('code').value = '';
showCodeMsg('', true);
orderCode = newOrderCode();
lastQR = '';
=======
        cart = [];
        appliedCode = '';
        $('code').value = '';
        showCodeMsg('', true);
        orderCode = newOrderCode();
        lastQR = '';
>>>>>>> origin/feature/maingoc

saveCart();

        // Không gọi render() tại đây để thông tin đơn hàng không biến mất
    });
    // TỰ ĐIỀN THÔNG TIN TÀI KHOẢN
(function tuDienThongTin() {
    if (localStorage.getItem('daDangNhap') !== 'true') return;

    const duLieu = {
        name:  localStorage.getItem('ten'),
        phone: localStorage.getItem('phone'),
        email: localStorage.getItem('email')
    };

    Object.keys(duLieu).forEach(id => {
        const el = $(id);
        if (el && duLieu[id] && !el.value) el.value = duLieu[id];
    });
})();

    // 15. TỰ ĐIỀN THÔNG TIN TÀI KHOẢN
    (function tuDienThongTin() {
        if (localStorage.getItem('daDangNhap') !== 'true') return;

        const duLieu = {
            name:  localStorage.getItem('ten'),
            phone: localStorage.getItem('phone'),
            email: localStorage.getItem('email')
        };

        Object.keys(duLieu).forEach(id => {
            const el = $(id);
            if (el && duLieu[id] && !el.value) el.value = duLieu[id];
        });
    })();

    // 16. HIỂN THỊ GIỎ HÀNG BAN ĐẦU
    render();

})();
// ===== Thống kê đơn hàng & sản phẩm đã mua =====
function layDonCuaToi() {
  let orders = [];
  try {
    const data = JSON.parse(localStorage.getItem('muse_orders') || '[]');
    if (Array.isArray(data)) orders = data;
  } catch (e) {}

  if (localStorage.getItem('daDangNhap') !== 'true') return [];

  const email = (localStorage.getItem('email') || '').trim().toLowerCase();

  return orders.filter(o =>
    (o.email || '').trim().toLowerCase() === email &&
    o.status !== 'Đã hủy'
  );
}

function renderStats() {
  const donHang = layDonCuaToi();

  const soSanPham = donHang.reduce((tong, o) =>
    tong + (o.items || []).reduce((s, it) => s + (Number(it.qty) || 0), 0), 0);

  const elOrders = document.getElementById('statOrders');
  const elItems  = document.getElementById('statItems');
  if (elOrders) elOrders.textContent = donHang.length.toLocaleString('vi-VN');
  if (elItems)  elItems.textContent  = soSanPham.toLocaleString('vi-VN');
}

renderStats();
window.addEventListener('orders-updated', renderStats);
window.addEventListener('storage', renderStats);   // khi tab khác vừa đặt hàng
window.addEventListener('pageshow', renderStats);  // khi quay lại bằng nút Back