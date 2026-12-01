// thanhtoan.js - Xử lý trang thanh toán

(function () {

    // 1. CẤU HÌNH
    const KEY = 'cart';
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

    const newOrderCode = () => 'MUSE' + String(Date.now()).slice(-6);

    let orderCode = newOrderCode();
    let appliedCode = '';   // mã giảm giá đang áp dụng (để lưu vào đơn)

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

    // 6. LẤY PHƯƠNG THỨC THANH TOÁN
    function payMethod() {
        const selected = document.querySelector('input[name="pay"]:checked');
        return selected ? selected.value : 'cod';
    }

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
        $('qrWait').hidden = false;
    });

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

        // Dòng gợi ý phí ship
        let hint = '';

        if (t.phiGoc === FEE_IN) {
            hint = 'Giao nội thành: phí ship 25,000VND';
        } else if (t.phiGoc === FEE_OUT) {
            hint = 'Giao ngoại thành: phí ship 35,000VND';
        }

        if (t.giamShip > 0) {
            hint += ' → giảm ' + fmt(t.giamShip) + ', còn ' + fmt(t.phiShip);
        }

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

    $('apply').addEventListener('click', applyCode);

    // Dán mã vào ô là tự áp dụng luôn
    $('code').addEventListener('paste', function () {
        setTimeout(applyCode, 0);
    });

    // 13. BỎ VIỀN ĐỎ KHI NHẬP LẠI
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

        // Lưu đơn hàng để trang tài khoản đọc
        saveOrder({
            id: maDon,
            code: maDon,
            email: (localStorage.getItem('email') || '').trim().toLowerCase(),
            createdAt: new Date().toISOString(),
            status: 'Hoàn thành',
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
            discount: t.giam,
            total: t.tong
        });

        // Hiển thị thông báo thành công
        $('successText').innerHTML =
            'Mã đơn hàng: <b>' + esc(maDon) + '</b><br>' +
            'Tổng thanh toán: <b>' + esc(fmt(t.tong)) + '</b><br>' +
            (online
                ? 'Bạn đã chọn chuyển khoản QR. Shop sẽ đối soát và xác nhận đơn hàng sớm nhất.'
                : 'Bạn thanh toán khi nhận hàng (COD).');

        modal.hidden = false;
        document.body.style.overflow = 'hidden';

        // Xóa giỏ hàng và reset mã giảm giá sau khi đặt
        cart = [];
        appliedCode = '';
        $('code').value = '';
        showCodeMsg('', true);
        orderCode = newOrderCode();
        lastQR = '';

        saveCart();

        // Không gọi render() tại đây để thông tin đơn hàng không biến mất
    });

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