

<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
/* =========================================
   CHI TIẾT SẢN PHẨM - GIỎ HÀNG
   Lưu dữ liệu bằng localStorage
   Key sử dụng chung: "cart"
========================================= */


<<<<<<< HEAD
<<<<<<< HEAD
const KEY_CART = "cart";


let soLuong = 1;


=======


const KEY_CART = "cart";




let soLuong = 1;




>>>>>>> origin/feature/huyentrang
=======


const KEY_CART = "cart";




let soLuong = 1;




>>>>>>> origin/feature/maingoc
const $ = id => document.getElementById(id);




<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
>>>>>>> origin/feature/maingoc




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
/* =========================================
   1. HÀM TIỆN ÍCH
========================================= */


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
// Định dạng tiền
function dinhDang(n) {
    return Number(n).toLocaleString("en-US") + "VND";
}


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
// Chống lỗi khi đưa dữ liệu vào HTML
function esc(value) {
    return String(value == null ? "" : value).replace(
        /[&<>"']/g,
        char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]
    );
<<<<<<< HEAD
=======
}








/* =========================================
   2. THAY ĐỔI SỐ LƯỢNG
========================================= */




function doiSL(n) {
    soLuong = Math.max(1, soLuong + n);




    if ($("sl")) {
        $("sl").textContent = soLuong;
    }
}








/* =========================================
   3. CẬP NHẬT GIÁ THEO SIZE
========================================= */




function doiGia() {
    const size = $("size");




    if (!size || size.selectedIndex < 0) return;




    const option = size.options[size.selectedIndex];




    const giaMoi = Number(option.value);
    const giaCu = Number(option.dataset.old || 0);




    // Giá hiện tại
    if ($("price")) {
        $("price").textContent = dinhDang(giaMoi);
    }




    // Giá cũ
    if ($("priceOld")) {
        $("priceOld").classList.toggle(
            "an",
            giaCu <= giaMoi
        );




        if (giaCu > giaMoi) {
            $("priceOld").textContent = dinhDang(giaCu);
        }
    }




    // Phần trăm giảm giá
    if ($("badgeSale")) {
        $("badgeSale").classList.toggle(
            "an",
            giaCu <= giaMoi
        );




        if (giaCu > giaMoi) {
            const phanTram = Math.round(
                (giaCu - giaMoi) / giaCu * 100
            );




            $("badgeSale").textContent = "-" + phanTram + "%";
        }
    }
>>>>>>> origin/feature/maingoc
}




<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
>>>>>>> origin/feature/maingoc




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
/* =========================================
   2. THAY ĐỔI SỐ LƯỢNG
========================================= */


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
function doiSL(n) {
    soLuong = Math.max(1, soLuong + n);


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    if ($("sl")) {
        $("sl").textContent = soLuong;
    }
}




<<<<<<< HEAD
=======




>>>>>>> origin/feature/huyentrang
/* =========================================
   3. CẬP NHẬT GIÁ THEO SIZE
========================================= */


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
function doiGia() {
    const size = $("size");


<<<<<<< HEAD
    if (!size || size.selectedIndex < 0) return;


    const option = size.options[size.selectedIndex];


=======


    if (!size || size.selectedIndex < 0) return;




    const option = size.options[size.selectedIndex];




>>>>>>> origin/feature/huyentrang
    const giaMoi = Number(option.value);
    const giaCu = Number(option.dataset.old || 0);


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    // Giá hiện tại
    if ($("price")) {
        $("price").textContent = dinhDang(giaMoi);
    }


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    // Giá cũ
    if ($("priceOld")) {
        $("priceOld").classList.toggle(
            "an",
            giaCu <= giaMoi
        );


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
        if (giaCu > giaMoi) {
            $("priceOld").textContent = dinhDang(giaCu);
        }
    }


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    // Phần trăm giảm giá
    if ($("badgeSale")) {
        $("badgeSale").classList.toggle(
            "an",
            giaCu <= giaMoi
        );


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
        if (giaCu > giaMoi) {
            const phanTram = Math.round(
                (giaCu - giaMoi) / giaCu * 100
            );


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
            $("badgeSale").textContent = "-" + phanTram + "%";
        }
    }
}




<<<<<<< HEAD
=======




>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
/* =========================================
   4. ĐỌC GIỎ HÀNG
========================================= */


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
function layGio() {
    try {
        const data = JSON.parse(
            localStorage.getItem(KEY_CART) || "[]"
        );


<<<<<<< HEAD
<<<<<<< HEAD
        if (!Array.isArray(data)) return [];


=======
=======
>>>>>>> origin/feature/maingoc


        if (!Array.isArray(data)) return [];




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
        return data.map(sp => ({
            ...sp,
            key: sp.key || sp.id,
            qty: Math.max(1, Number(sp.qty) || 1),
            price: Number(sp.price) || 0
        }));


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    } catch (e) {
        return [];
    }
}




<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
>>>>>>> origin/feature/maingoc




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
/* =========================================
   5. LƯU GIỎ HÀNG
========================================= */


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
function luuGio(gio) {
    try {
        localStorage.setItem(
            KEY_CART,
            JSON.stringify(gio)
        );


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
        window.dispatchEvent(
            new Event("cart-updated")
        );


<<<<<<< HEAD
<<<<<<< HEAD
        return true;


=======
=======
>>>>>>> origin/feature/maingoc


        return true;




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    } catch (e) {
        alert("Không thể lưu giỏ hàng!");
        return false;
    }
}




<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
>>>>>>> origin/feature/maingoc




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
/* =========================================
   6. THÊM SẢN PHẨM VÀO GIỎ
========================================= */


<<<<<<< HEAD
<<<<<<< HEAD
function themVaoGio() {


=======
=======
>>>>>>> origin/feature/maingoc


function themVaoGio() {




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    const size = $("size");
    const ten = document.querySelector(".info h1");
    const anh = document.querySelector(".main-img");
    const product = document.querySelector(".product");


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    if (!size || !ten || !anh || !anh.src) {
        alert("Không tìm thấy thông tin sản phẩm!");
        return false;
    }


<<<<<<< HEAD
<<<<<<< HEAD
    const option = size.options[size.selectedIndex];


=======
=======
>>>>>>> origin/feature/maingoc


    const option = size.options[size.selectedIndex];




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    const id = (product && product.dataset.id) ||
        location.pathname.split("/").pop().replace(".html", "");


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    const tenBanh = ten.textContent.trim();
    const kichThuoc = option.text.trim();
    const gia = Number(option.value);


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    // Mỗi bánh và size có một mã riêng
    const key = id + "|" + kichThuoc;


<<<<<<< HEAD
<<<<<<< HEAD
    const gio = layGio();


=======
=======
>>>>>>> origin/feature/maingoc


    const gio = layGio();




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    // Kiểm tra sản phẩm đã có trong giỏ chưa
    const sanPham = gio.find(sp => sp.key === key);


<<<<<<< HEAD
<<<<<<< HEAD
    if (sanPham) {


=======
=======
>>>>>>> origin/feature/maingoc


    if (sanPham) {




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
        // Nếu đã có thì cộng số lượng
        sanPham.qty += soLuong;


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
        // Cập nhật giá và ảnh theo thông tin mới
        sanPham.price = gia;
        sanPham.img = anh.src;


<<<<<<< HEAD
<<<<<<< HEAD
    } else {


=======
=======
>>>>>>> origin/feature/maingoc


    } else {




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
        // Nếu chưa có thì thêm sản phẩm mới
        gio.push({
            key: key,
            id: id,
            name: tenBanh,
            size: kichThuoc,
            price: gia,
            img: anh.src,
            qty: soLuong
        });


<<<<<<< HEAD
<<<<<<< HEAD
    }


=======
=======
>>>>>>> origin/feature/maingoc


    }




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    return luuGio(gio);
}




<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
>>>>>>> origin/feature/maingoc




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
/* =========================================
   7. CẬP NHẬT SỐ LƯỢNG TRÊN HEADER
========================================= */


<<<<<<< HEAD
<<<<<<< HEAD
function capNhatBadge() {


    const gio = layGio();


=======
=======
>>>>>>> origin/feature/maingoc


function capNhatBadge() {




    const gio = layGio();




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    const tongSL = gio.reduce(
        (tong, sp) => tong + sp.qty,
        0
    );


<<<<<<< HEAD
<<<<<<< HEAD
    const badge = $("cartCount");


=======
=======
>>>>>>> origin/feature/maingoc


    const badge = $("cartCount");




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    if (badge && badge.textContent !== String(tongSL)) {
        badge.textContent = tongSL;
    }
}




<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
>>>>>>> origin/feature/maingoc




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
/* =========================================
   8. HIỂN THỊ SẢN PHẨM TRONG GIỎ
========================================= */


<<<<<<< HEAD
<<<<<<< HEAD
function veGio() {


    const gio = layGio();


=======
=======
>>>>>>> origin/feature/maingoc


function veGio() {




    const gio = layGio();




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    // Tổng số lượng bánh
    const tongSL = gio.reduce(
        (tong, sp) => tong + sp.qty,
        0
    );


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    // Tổng tiền
    const tongTien = gio.reduce(
        (tong, sp) => tong + sp.price * sp.qty,
        0
    );


<<<<<<< HEAD
<<<<<<< HEAD
    const danhSach = $("cartItems");


    if (danhSach) {


        if (gio.length === 0) {


=======
=======
>>>>>>> origin/feature/maingoc


    const danhSach = $("cartItems");




    if (danhSach) {




        if (gio.length === 0) {




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
            danhSach.innerHTML =
                '<p class="cd-empty">Giỏ hàng đang trống.</p>';


<<<<<<< HEAD
<<<<<<< HEAD
        } else {


            danhSach.innerHTML = gio.map(sp => `


                <div class="cd-item">


=======
=======
>>>>>>> origin/feature/maingoc


        } else {




            danhSach.innerHTML = gio.map(sp => `




                <div class="cd-item">




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
                    <img
                        src="${esc(sp.img)}"
                        alt="${esc(sp.name)}"
                    >


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
                    <div>
                        <h3>
                            ${esc(sp.name)} - ${esc(sp.size)}
                        </h3>


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
                        <div class="cd-q">
                            ${sp.qty}x
                            <em>${dinhDang(sp.price)}</em>
                        </div>
                    </div>


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
                    <button
                        class="cd-del"
                        type="button"
                        data-key="${esc(sp.key)}"
                        aria-label="Xóa sản phẩm">


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round">


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
                            <path d="M3 6h18"/>
                            <path d="M8 6V4h8v2"/>
                            <path d="M6 6l1 14h10l1-14"/>


<<<<<<< HEAD
<<<<<<< HEAD
                        </svg>


                    </button>


                </div>


            `).join("");


=======
=======
>>>>>>> origin/feature/maingoc


                        </svg>




                    </button>




                </div>




            `).join("");




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
        }
    }


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    // Cập nhật tổng số lượng
    if ($("cartCountText")) {
        $("cartCountText").textContent =
            tongSL + " sản phẩm";
    }


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    // Cập nhật tổng tiền
    if ($("cartTotal")) {
        $("cartTotal").textContent =
            dinhDang(tongTien);
    }


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    // Cập nhật icon giỏ hàng trên header
    capNhatBadge();
}




<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
>>>>>>> origin/feature/maingoc




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
/* =========================================
   9. MỞ KHUNG GIỎ HÀNG
========================================= */


<<<<<<< HEAD
<<<<<<< HEAD
function moGio() {


=======
=======
>>>>>>> origin/feature/maingoc


function moGio() {




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    const drawer = $("cartDrawer");
    const overlay = $("cartOverlay");


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    if (!drawer || !overlay) {
        console.error("Chưa có HTML khung giỏ hàng!");
        return;
    }


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    // Cập nhật sản phẩm trước khi mở
    veGio();


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    // Hiện khung giỏ hàng
    drawer.classList.add("open");
    overlay.classList.add("open");


<<<<<<< HEAD
<<<<<<< HEAD
    drawer.setAttribute("aria-hidden", "false");


=======
=======
>>>>>>> origin/feature/maingoc


    drawer.setAttribute("aria-hidden", "false");




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    // Khóa cuộn trang phía sau
    document.body.classList.add("cd-lock");
}




<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
>>>>>>> origin/feature/maingoc




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
/* =========================================
   10. ĐÓNG KHUNG GIỎ HÀNG
========================================= */


<<<<<<< HEAD
<<<<<<< HEAD
function dongGio() {


=======
=======
>>>>>>> origin/feature/maingoc


function dongGio() {




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    const drawer = $("cartDrawer");
    const overlay = $("cartOverlay");


<<<<<<< HEAD
<<<<<<< HEAD
    if (!drawer || !overlay) return;


=======
=======
>>>>>>> origin/feature/maingoc


    if (!drawer || !overlay) return;




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    drawer.classList.remove("open");
    overlay.classList.remove("open");


<<<<<<< HEAD
<<<<<<< HEAD
    drawer.setAttribute("aria-hidden", "true");


=======
=======
>>>>>>> origin/feature/maingoc


    drawer.setAttribute("aria-hidden", "true");




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    document.body.classList.remove("cd-lock");
}




<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
>>>>>>> origin/feature/maingoc




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
/* =========================================
   11. XÓA SẢN PHẨM KHỎI GIỎ
========================================= */


<<<<<<< HEAD
<<<<<<< HEAD
function xoaSanPham(key) {


=======
=======
>>>>>>> origin/feature/maingoc


function xoaSanPham(key) {




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    const gio = layGio().filter(
        sp => sp.key !== key
    );


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    if (luuGio(gio)) {
        veGio();
    }
}




<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
>>>>>>> origin/feature/maingoc




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
/* =========================================
   12. NÚT THÊM VÀO GIỎ HÀNG
========================================= */


<<<<<<< HEAD
<<<<<<< HEAD
function mua() {


=======
=======
>>>>>>> origin/feature/maingoc


function mua() {




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    // Lưu sản phẩm
    const thanhCong = themVaoGio();


<<<<<<< HEAD
<<<<<<< HEAD
    if (!thanhCong) return;


=======
=======
>>>>>>> origin/feature/maingoc


    if (!thanhCong) return;




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    // Mở giỏ hàng ngay lập tức
    moGio();


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    // Đưa số lượng về 1
    soLuong = 1;


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    if ($("sl")) {
        $("sl").textContent = 1;
    }
}




<<<<<<< HEAD
<<<<<<< HEAD
=======




>>>>>>> origin/feature/huyentrang
=======




>>>>>>> origin/feature/maingoc
/* =========================================
   13. NÚT MUA NGAY
========================================= */


<<<<<<< HEAD
<<<<<<< HEAD
function muaNgay() {


=======


function muaNgay() {




>>>>>>> origin/feature/huyentrang
=======


function muaNgay() {




>>>>>>> origin/feature/maingoc
    // Lưu sản phẩm trước khi chuyển trang
    if (themVaoGio()) {


<<<<<<< HEAD
<<<<<<< HEAD
        window.location.href = "../thanhtoan.html";


=======
=======
>>>>>>> origin/feature/maingoc


        window.location.href = "../thanhtoan.html";




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    }
}




<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
>>>>>>> origin/feature/maingoc




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
/* =========================================
   14. SỰ KIỆN CLICK
========================================= */


<<<<<<< HEAD
<<<<<<< HEAD
document.addEventListener("click", function(e) {


=======
=======
>>>>>>> origin/feature/maingoc


document.addEventListener("click", function(e) {




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    // Nút xóa sản phẩm
    const nutXoa = e.target.closest(".cd-del");


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    if (nutXoa) {
        xoaSanPham(nutXoa.dataset.key);
        return;
    }


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    // Icon giỏ hàng trên header
    if (e.target.closest("#openCart")) {
        e.preventDefault();
        moGio();
        return;
    }


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    // Nút đóng giỏ hàng
    if (e.target.closest("#cartClose")) {
        dongGio();
        return;
    }


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    // Bấm vùng nền tối
    if (e.target.id === "cartOverlay") {
        dongGio();
    }


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
});




<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
>>>>>>> origin/feature/maingoc




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
/* =========================================
   15. ĐÓNG GIỎ BẰNG PHÍM ESC
========================================= */


<<<<<<< HEAD
<<<<<<< HEAD
document.addEventListener("keydown", function(e) {


=======
=======
>>>>>>> origin/feature/maingoc


document.addEventListener("keydown", function(e) {




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    if (e.key === "Escape") {
        dongGio();
    }


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
});




<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
>>>>>>> origin/feature/maingoc




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
/* =========================================
   16. CẬP NHẬT KHI MỞ NHIỀU TAB
========================================= */


<<<<<<< HEAD
<<<<<<< HEAD
window.addEventListener("storage", function(e) {


=======
=======
>>>>>>> origin/feature/maingoc


window.addEventListener("storage", function(e) {




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    if (e.key === KEY_CART) {
        veGio();
    }


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
});




<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
>>>>>>> origin/feature/maingoc




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
/* =========================================
   17. KHỞI TẠO TRANG
========================================= */


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
// Hiện giá ban đầu
doiGia();


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
// Hiện số lượng và tổng tiền giỏ hàng
veGio();


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
// Header được nạp bằng JavaScript
const headerHost = $("site-header");


<<<<<<< HEAD
<<<<<<< HEAD
if (headerHost) {


=======
=======
>>>>>>> origin/feature/maingoc


if (headerHost) {




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    new MutationObserver(function() {
        capNhatBadge();
    }).observe(headerHost, {
        childList: true,
        subtree: true
    });


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
}
/* =========================================
   18. SẢN PHẨM LIÊN QUAN
   (giá "Từ", tag Hot/Mới, nút + chọn size)
========================================= */


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
// Đọc data-sizes="12 cm=120000; 16 cm=150000" -> [{ten, gia}, ...]
function docSize(card) {
    return (card.dataset.sizes || "")
        .split(";")
        .map(s => s.split("="))
        .filter(p => p.length === 2)
        .map(p => ({ ten: p[0].trim(), gia: Number(p[1]) || 0 }))
        .filter(s => s.ten && s.gia > 0);
}


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
function veSanPhamLienQuan() {
    document.querySelectorAll(".related .card").forEach(card => {
        const sizes = docSize(card);
        if (!sizes.length) return;


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
        const giaThapNhat = Math.min(...sizes.map(s => s.gia));
        const giaCu = Number(card.dataset.old) || 0;
        const tags = (card.dataset.tags || "").split(",").map(t => t.trim());


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
        // Tag Hot / Mới
        let html = "";
        if (tags.includes("hot")) html += '<span class="tag-hot">Hot</span>';
        if (tags.includes("new")) html += '<span class="tag-new">Mới</span>';
        if (html) {
            card.insertAdjacentHTML("afterbegin",
                '<div class="card-tags">' + html + "</div>");
        }


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
        // Giá "Từ ..."
        const gia = card.querySelector(".gia");
        if (gia) {
            gia.innerHTML = 'Từ <span class="price-new">' + dinhDang(giaThapNhat) + "</span>" +
                (giaCu > giaThapNhat
                    ? ' <span class="price-old">' + dinhDang(giaCu) + "</span>"
                    : "");
        }


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
        // Nút "Thêm vào giỏ hàng" + 2 nút chọn size
        const pick = card.querySelector(".card-pick");
        if (pick) {
            pick.insertAdjacentHTML("beforeend",
                '<button type="button" class="card-add">Thêm vào giỏ hàng</button>' +
                '<div class="card-sizes">' +
                sizes.map(s =>
                    '<button type="button" class="card-size" data-size="' + esc(s.ten) +
                    '" data-gia="' + s.gia + '">' + esc(s.ten) +
                    "<small>" + dinhDang(s.gia) + "</small></button>"
                ).join("") +
                "</div>");
        }


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
        // Rê chuột ra khỏi thẻ thì quay lại hiện tên bánh
        card.addEventListener("mouseleave", () => card.classList.remove("chon-size"));
    });
}


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
// Thêm đúng size đã chọn vào giỏ rồi mở khung giỏ hàng bên phải
function themLienQuanVaoGio(card, size, gia) {
    const link = card.querySelector("a");
    const anh  = card.querySelector("img");
    const ten  = card.querySelector("h3");
    if (!link || !anh || !ten) return;


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    const id  = link.getAttribute("href").split("/").pop().replace(".html", "");
    const key = id + "|" + size;                 // cùng dạng key với trang chi tiết


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    const gio = layGio();
    const sp  = gio.find(x => x.key === key);


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    if (sp) {
        sp.qty += 1;
        sp.price = gia;
    } else {
        gio.push({
            key: key,
            id: id,
            name: ten.textContent.trim(),
            size: size,
            price: gia,
            img: anh.src,
            qty: 1
        });
    }


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    if (luuGio(gio)) moGio();
}


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
function dongChonSize() {
    document.querySelectorAll(".card.chon-size")
        .forEach(c => c.classList.remove("chon-size"));
}


<<<<<<< HEAD
<<<<<<< HEAD
veSanPhamLienQuan();


=======
=======
>>>>>>> origin/feature/maingoc


veSanPhamLienQuan();




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
document.addEventListener("click", function (e) {
    const nutThem = e.target.closest(".card-add");
    const nutSize = e.target.closest(".card-size");


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    // Bấm "Thêm vào giỏ hàng" -> hiện 2 size
    if (nutThem) {
        dongChonSize();
        nutThem.closest(".card").classList.add("chon-size");
        return;
    }


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    // Bấm 1 size -> thêm vào giỏ + mở giỏ hàng
    if (nutSize) {
        const card = nutSize.closest(".card");
        themLienQuanVaoGio(card, nutSize.dataset.size, Number(nutSize.dataset.gia));
        card.classList.remove("chon-size");
        return;
    }


<<<<<<< HEAD
<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
=======


>>>>>>> origin/feature/maingoc
    // Bấm ra ngoài -> đóng phần chọn size
    dongChonSize();
});




<<<<<<< HEAD
<<<<<<< HEAD
=======
=======
>>>>>>> origin/feature/maingoc




<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
/* =================================
   CHỨC NĂNG BÌNH LUẬN VÀ ĐÁNH GIÁ
================================= */

<<<<<<< HEAD
<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
=======

>>>>>>> origin/feature/maingoc
// CHUYỂN TAB
function chuyenTab(tab, button) {
    document.querySelectorAll(".review-tab").forEach(item => item.classList.remove("active"));
    document.querySelectorAll(".review-panel").forEach(item => item.classList.remove("active"));

<<<<<<< HEAD
<<<<<<< HEAD
    button.classList.add("active");
    document.getElementById(tab).classList.add("active");

    if (tab === "comments") hienThiBinhLuan();
}

=======
=======
>>>>>>> origin/feature/maingoc

    button.classList.add("active");
    document.getElementById(tab).classList.add("active");


    if (tab === "comments") hienThiBinhLuan();
}


<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
// KEY RIÊNG CHO TỪNG SẢN PHẨM (lấy từ data-id)
function layKeyDanhGia() {
    return "danhGia_" + document.querySelector(".product").dataset.id;
}

<<<<<<< HEAD
<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
=======

>>>>>>> origin/feature/maingoc
function layDanhSachDanhGia() {
    return JSON.parse(localStorage.getItem(layKeyDanhGia())) || [];
}

<<<<<<< HEAD
<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
=======

>>>>>>> origin/feature/maingoc
// ĐĂNG BÌNH LUẬN
function dangBinhLuan() {
    const ten = document.getElementById("reviewName").value.trim();
    const noiDung = document.getElementById("reviewContent").value.trim();
    const sao = document.querySelector('input[name="rating"]:checked');
    const thongBao = document.getElementById("reviewMessage");

<<<<<<< HEAD
<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
=======

>>>>>>> origin/feature/maingoc
    if (!ten || !noiDung || !sao) {
        thongBao.innerText = "Vui lòng nhập tên, nội dung và chọn số sao!";
        return;
    }

<<<<<<< HEAD
<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
=======

>>>>>>> origin/feature/maingoc
    const danhSach = layDanhSachDanhGia();
    danhSach.unshift({
        ten: ten,
        noiDung: noiDung,
        sao: Number(sao.value),
        ngay: new Date().toLocaleDateString("vi-VN")
    });
    localStorage.setItem(layKeyDanhGia(), JSON.stringify(danhSach));

<<<<<<< HEAD
<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
=======

>>>>>>> origin/feature/maingoc
    document.getElementById("reviewName").value = "";
    document.getElementById("reviewContent").value = "";
    document.querySelectorAll('input[name="rating"]').forEach(item => item.checked = false);

<<<<<<< HEAD
<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
=======

>>>>>>> origin/feature/maingoc
    thongBao.innerText = "Đăng bình luận thành công!";
    hienThiBinhLuan();
}

<<<<<<< HEAD
<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
=======

>>>>>>> origin/feature/maingoc
// HIỂN THỊ BÌNH LUẬN
function hienThiBinhLuan() {
    const reviewList = document.getElementById("reviewList");
    if (!reviewList) return;            // trang không có phần bình luận thì bỏ qua

<<<<<<< HEAD
<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
=======

>>>>>>> origin/feature/maingoc
    const danhSach = layDanhSachDanhGia();
    reviewList.innerHTML = "";
    let tongSao = 0;

<<<<<<< HEAD
<<<<<<< HEAD
    danhSach.forEach(item => {
        tongSao += item.sao;

        const review = document.createElement("div");
        review.className = "review-item";

        const user = document.createElement("div");
        user.className = "review-user";

        const name = document.createElement("strong");
        name.textContent = item.ten;

=======
=======
>>>>>>> origin/feature/maingoc

    danhSach.forEach(item => {
        tongSao += item.sao;


        const review = document.createElement("div");
        review.className = "review-item";


        const user = document.createElement("div");
        user.className = "review-user";


        const name = document.createElement("strong");
        name.textContent = item.ten;


<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
        const stars = document.createElement("span");
        stars.className = "review-stars";
        stars.textContent = "★".repeat(item.sao) + "☆".repeat(5 - item.sao);

<<<<<<< HEAD
<<<<<<< HEAD
        user.append(name, stars);

        const content = document.createElement("p");
        content.textContent = item.noiDung;

=======
=======
>>>>>>> origin/feature/maingoc

        user.append(name, stars);


        const content = document.createElement("p");
        content.textContent = item.noiDung;


<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
        const date = document.createElement("span");
        date.className = "review-date";
        date.textContent = item.ngay;

<<<<<<< HEAD
<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
=======

>>>>>>> origin/feature/maingoc
        review.append(user, content, date);
        reviewList.appendChild(review);
    });

<<<<<<< HEAD
<<<<<<< HEAD
    const trungBinh = danhSach.length ? tongSao / danhSach.length : 0;
    const soSao = Math.round(trungBinh);

=======
=======
>>>>>>> origin/feature/maingoc

    const trungBinh = danhSach.length ? tongSao / danhSach.length : 0;
    const soSao = Math.round(trungBinh);


<<<<<<< HEAD
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
    document.getElementById("averageRating").innerText = trungBinh.toFixed(1);
    document.getElementById("averageStars").innerText = "★".repeat(soSao) + "☆".repeat(5 - soSao);
    document.getElementById("ratingCount").innerText = danhSach.length + " đánh giá";

<<<<<<< HEAD
<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
=======

>>>>>>> origin/feature/maingoc
    if (danhSach.length === 0) {
        reviewList.innerText = "Chưa có đánh giá nào. Hãy là người đầu tiên đánh giá sản phẩm!";
    }
}

<<<<<<< HEAD
<<<<<<< HEAD
document.addEventListener("DOMContentLoaded", hienThiBinhLuan);

=======

document.addEventListener("DOMContentLoaded", hienThiBinhLuan);
>>>>>>> origin/feature/huyentrang
=======

document.addEventListener("DOMContentLoaded", hienThiBinhLuan);





>>>>>>> origin/feature/maingoc
