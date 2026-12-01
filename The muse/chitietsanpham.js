

<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
/* =========================================
   CHI TIẾT SẢN PHẨM - GIỎ HÀNG
   Lưu dữ liệu bằng localStorage
   Key sử dụng chung: "cart"
========================================= */


<<<<<<< HEAD
const KEY_CART = "cart";


let soLuong = 1;


=======


const KEY_CART = "cart";




let soLuong = 1;




>>>>>>> origin/feature/huyentrang
const $ = id => document.getElementById(id);




<<<<<<< HEAD
=======




>>>>>>> origin/feature/huyentrang
/* =========================================
   1. HÀM TIỆN ÍCH
========================================= */


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
// Định dạng tiền
function dinhDang(n) {
    return Number(n).toLocaleString("en-US") + "VND";
}


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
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
}




<<<<<<< HEAD
=======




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
/* =========================================
   4. ĐỌC GIỎ HÀNG
========================================= */


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
function layGio() {
    try {
        const data = JSON.parse(
            localStorage.getItem(KEY_CART) || "[]"
        );


<<<<<<< HEAD
        if (!Array.isArray(data)) return [];


=======


        if (!Array.isArray(data)) return [];




>>>>>>> origin/feature/huyentrang
        return data.map(sp => ({
            ...sp,
            key: sp.key || sp.id,
            qty: Math.max(1, Number(sp.qty) || 1),
            price: Number(sp.price) || 0
        }));


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    } catch (e) {
        return [];
    }
}




<<<<<<< HEAD
=======




>>>>>>> origin/feature/huyentrang
/* =========================================
   5. LƯU GIỎ HÀNG
========================================= */


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
function luuGio(gio) {
    try {
        localStorage.setItem(
            KEY_CART,
            JSON.stringify(gio)
        );


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
        window.dispatchEvent(
            new Event("cart-updated")
        );


<<<<<<< HEAD
        return true;


=======


        return true;




>>>>>>> origin/feature/huyentrang
    } catch (e) {
        alert("Không thể lưu giỏ hàng!");
        return false;
    }
}




<<<<<<< HEAD
=======




>>>>>>> origin/feature/huyentrang
/* =========================================
   6. THÊM SẢN PHẨM VÀO GIỎ
========================================= */


<<<<<<< HEAD
function themVaoGio() {


=======


function themVaoGio() {




>>>>>>> origin/feature/huyentrang
    const size = $("size");
    const ten = document.querySelector(".info h1");
    const anh = document.querySelector(".main-img");
    const product = document.querySelector(".product");


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    if (!size || !ten || !anh || !anh.src) {
        alert("Không tìm thấy thông tin sản phẩm!");
        return false;
    }


<<<<<<< HEAD
    const option = size.options[size.selectedIndex];


=======


    const option = size.options[size.selectedIndex];




>>>>>>> origin/feature/huyentrang
    const id = (product && product.dataset.id) ||
        location.pathname.split("/").pop().replace(".html", "");


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    const tenBanh = ten.textContent.trim();
    const kichThuoc = option.text.trim();
    const gia = Number(option.value);


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    // Mỗi bánh và size có một mã riêng
    const key = id + "|" + kichThuoc;


<<<<<<< HEAD
    const gio = layGio();


=======


    const gio = layGio();




>>>>>>> origin/feature/huyentrang
    // Kiểm tra sản phẩm đã có trong giỏ chưa
    const sanPham = gio.find(sp => sp.key === key);


<<<<<<< HEAD
    if (sanPham) {


=======


    if (sanPham) {




>>>>>>> origin/feature/huyentrang
        // Nếu đã có thì cộng số lượng
        sanPham.qty += soLuong;


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
        // Cập nhật giá và ảnh theo thông tin mới
        sanPham.price = gia;
        sanPham.img = anh.src;


<<<<<<< HEAD
    } else {


=======


    } else {




>>>>>>> origin/feature/huyentrang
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
    }


=======


    }




>>>>>>> origin/feature/huyentrang
    return luuGio(gio);
}




<<<<<<< HEAD
=======




>>>>>>> origin/feature/huyentrang
/* =========================================
   7. CẬP NHẬT SỐ LƯỢNG TRÊN HEADER
========================================= */


<<<<<<< HEAD
function capNhatBadge() {


    const gio = layGio();


=======


function capNhatBadge() {




    const gio = layGio();




>>>>>>> origin/feature/huyentrang
    const tongSL = gio.reduce(
        (tong, sp) => tong + sp.qty,
        0
    );


<<<<<<< HEAD
    const badge = $("cartCount");


=======


    const badge = $("cartCount");




>>>>>>> origin/feature/huyentrang
    if (badge && badge.textContent !== String(tongSL)) {
        badge.textContent = tongSL;
    }
}




<<<<<<< HEAD
=======




>>>>>>> origin/feature/huyentrang
/* =========================================
   8. HIỂN THỊ SẢN PHẨM TRONG GIỎ
========================================= */


<<<<<<< HEAD
function veGio() {


    const gio = layGio();


=======


function veGio() {




    const gio = layGio();




>>>>>>> origin/feature/huyentrang
    // Tổng số lượng bánh
    const tongSL = gio.reduce(
        (tong, sp) => tong + sp.qty,
        0
    );


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    // Tổng tiền
    const tongTien = gio.reduce(
        (tong, sp) => tong + sp.price * sp.qty,
        0
    );


<<<<<<< HEAD
    const danhSach = $("cartItems");


    if (danhSach) {


        if (gio.length === 0) {


=======


    const danhSach = $("cartItems");




    if (danhSach) {




        if (gio.length === 0) {




>>>>>>> origin/feature/huyentrang
            danhSach.innerHTML =
                '<p class="cd-empty">Giỏ hàng đang trống.</p>';


<<<<<<< HEAD
        } else {


            danhSach.innerHTML = gio.map(sp => `


                <div class="cd-item">


=======


        } else {




            danhSach.innerHTML = gio.map(sp => `




                <div class="cd-item">




>>>>>>> origin/feature/huyentrang
                    <img
                        src="${esc(sp.img)}"
                        alt="${esc(sp.name)}"
                    >


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
                    <div>
                        <h3>
                            ${esc(sp.name)} - ${esc(sp.size)}
                        </h3>


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
                        <div class="cd-q">
                            ${sp.qty}x
                            <em>${dinhDang(sp.price)}</em>
                        </div>
                    </div>


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
                    <button
                        class="cd-del"
                        type="button"
                        data-key="${esc(sp.key)}"
                        aria-label="Xóa sản phẩm">


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round">


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
                            <path d="M3 6h18"/>
                            <path d="M8 6V4h8v2"/>
                            <path d="M6 6l1 14h10l1-14"/>


<<<<<<< HEAD
                        </svg>


                    </button>


                </div>


            `).join("");


=======


                        </svg>




                    </button>




                </div>




            `).join("");




>>>>>>> origin/feature/huyentrang
        }
    }


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    // Cập nhật tổng số lượng
    if ($("cartCountText")) {
        $("cartCountText").textContent =
            tongSL + " sản phẩm";
    }


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    // Cập nhật tổng tiền
    if ($("cartTotal")) {
        $("cartTotal").textContent =
            dinhDang(tongTien);
    }


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    // Cập nhật icon giỏ hàng trên header
    capNhatBadge();
}




<<<<<<< HEAD
=======




>>>>>>> origin/feature/huyentrang
/* =========================================
   9. MỞ KHUNG GIỎ HÀNG
========================================= */


<<<<<<< HEAD
function moGio() {


=======


function moGio() {




>>>>>>> origin/feature/huyentrang
    const drawer = $("cartDrawer");
    const overlay = $("cartOverlay");


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    if (!drawer || !overlay) {
        console.error("Chưa có HTML khung giỏ hàng!");
        return;
    }


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    // Cập nhật sản phẩm trước khi mở
    veGio();


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    // Hiện khung giỏ hàng
    drawer.classList.add("open");
    overlay.classList.add("open");


<<<<<<< HEAD
    drawer.setAttribute("aria-hidden", "false");


=======


    drawer.setAttribute("aria-hidden", "false");




>>>>>>> origin/feature/huyentrang
    // Khóa cuộn trang phía sau
    document.body.classList.add("cd-lock");
}




<<<<<<< HEAD
=======




>>>>>>> origin/feature/huyentrang
/* =========================================
   10. ĐÓNG KHUNG GIỎ HÀNG
========================================= */


<<<<<<< HEAD
function dongGio() {


=======


function dongGio() {




>>>>>>> origin/feature/huyentrang
    const drawer = $("cartDrawer");
    const overlay = $("cartOverlay");


<<<<<<< HEAD
    if (!drawer || !overlay) return;


=======


    if (!drawer || !overlay) return;




>>>>>>> origin/feature/huyentrang
    drawer.classList.remove("open");
    overlay.classList.remove("open");


<<<<<<< HEAD
    drawer.setAttribute("aria-hidden", "true");


=======


    drawer.setAttribute("aria-hidden", "true");




>>>>>>> origin/feature/huyentrang
    document.body.classList.remove("cd-lock");
}




<<<<<<< HEAD
=======




>>>>>>> origin/feature/huyentrang
/* =========================================
   11. XÓA SẢN PHẨM KHỎI GIỎ
========================================= */


<<<<<<< HEAD
function xoaSanPham(key) {


=======


function xoaSanPham(key) {




>>>>>>> origin/feature/huyentrang
    const gio = layGio().filter(
        sp => sp.key !== key
    );


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    if (luuGio(gio)) {
        veGio();
    }
}




<<<<<<< HEAD
=======




>>>>>>> origin/feature/huyentrang
/* =========================================
   12. NÚT THÊM VÀO GIỎ HÀNG
========================================= */


<<<<<<< HEAD
function mua() {


=======


function mua() {




>>>>>>> origin/feature/huyentrang
    // Lưu sản phẩm
    const thanhCong = themVaoGio();


<<<<<<< HEAD
    if (!thanhCong) return;


=======


    if (!thanhCong) return;




>>>>>>> origin/feature/huyentrang
    // Mở giỏ hàng ngay lập tức
    moGio();


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    // Đưa số lượng về 1
    soLuong = 1;


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    if ($("sl")) {
        $("sl").textContent = 1;
    }
}




<<<<<<< HEAD
=======




>>>>>>> origin/feature/huyentrang
/* =========================================
   13. NÚT MUA NGAY
========================================= */


<<<<<<< HEAD
function muaNgay() {


=======


function muaNgay() {




>>>>>>> origin/feature/huyentrang
    // Lưu sản phẩm trước khi chuyển trang
    if (themVaoGio()) {


<<<<<<< HEAD
        window.location.href = "../thanhtoan.html";


=======


        window.location.href = "../thanhtoan.html";




>>>>>>> origin/feature/huyentrang
    }
}




<<<<<<< HEAD
=======




>>>>>>> origin/feature/huyentrang
/* =========================================
   14. SỰ KIỆN CLICK
========================================= */


<<<<<<< HEAD
document.addEventListener("click", function(e) {


=======


document.addEventListener("click", function(e) {




>>>>>>> origin/feature/huyentrang
    // Nút xóa sản phẩm
    const nutXoa = e.target.closest(".cd-del");


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    if (nutXoa) {
        xoaSanPham(nutXoa.dataset.key);
        return;
    }


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    // Icon giỏ hàng trên header
    if (e.target.closest("#openCart")) {
        e.preventDefault();
        moGio();
        return;
    }


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    // Nút đóng giỏ hàng
    if (e.target.closest("#cartClose")) {
        dongGio();
        return;
    }


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    // Bấm vùng nền tối
    if (e.target.id === "cartOverlay") {
        dongGio();
    }


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
});




<<<<<<< HEAD
=======




>>>>>>> origin/feature/huyentrang
/* =========================================
   15. ĐÓNG GIỎ BẰNG PHÍM ESC
========================================= */


<<<<<<< HEAD
document.addEventListener("keydown", function(e) {


=======


document.addEventListener("keydown", function(e) {




>>>>>>> origin/feature/huyentrang
    if (e.key === "Escape") {
        dongGio();
    }


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
});




<<<<<<< HEAD
=======




>>>>>>> origin/feature/huyentrang
/* =========================================
   16. CẬP NHẬT KHI MỞ NHIỀU TAB
========================================= */


<<<<<<< HEAD
window.addEventListener("storage", function(e) {


=======


window.addEventListener("storage", function(e) {




>>>>>>> origin/feature/huyentrang
    if (e.key === KEY_CART) {
        veGio();
    }


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
});




<<<<<<< HEAD
=======




>>>>>>> origin/feature/huyentrang
/* =========================================
   17. KHỞI TẠO TRANG
========================================= */


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
// Hiện giá ban đầu
doiGia();


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
// Hiện số lượng và tổng tiền giỏ hàng
veGio();


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
// Header được nạp bằng JavaScript
const headerHost = $("site-header");


<<<<<<< HEAD
if (headerHost) {


=======


if (headerHost) {




>>>>>>> origin/feature/huyentrang
    new MutationObserver(function() {
        capNhatBadge();
    }).observe(headerHost, {
        childList: true,
        subtree: true
    });


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
}
/* =========================================
   18. SẢN PHẨM LIÊN QUAN
   (giá "Từ", tag Hot/Mới, nút + chọn size)
========================================= */


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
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
=======


>>>>>>> origin/feature/huyentrang
function veSanPhamLienQuan() {
    document.querySelectorAll(".related .card").forEach(card => {
        const sizes = docSize(card);
        if (!sizes.length) return;


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
        const giaThapNhat = Math.min(...sizes.map(s => s.gia));
        const giaCu = Number(card.dataset.old) || 0;
        const tags = (card.dataset.tags || "").split(",").map(t => t.trim());


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
        // Tag Hot / Mới
        let html = "";
        if (tags.includes("hot")) html += '<span class="tag-hot">Hot</span>';
        if (tags.includes("new")) html += '<span class="tag-new">Mới</span>';
        if (html) {
            card.insertAdjacentHTML("afterbegin",
                '<div class="card-tags">' + html + "</div>");
        }


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
        // Giá "Từ ..."
        const gia = card.querySelector(".gia");
        if (gia) {
            gia.innerHTML = 'Từ <span class="price-new">' + dinhDang(giaThapNhat) + "</span>" +
                (giaCu > giaThapNhat
                    ? ' <span class="price-old">' + dinhDang(giaCu) + "</span>"
                    : "");
        }


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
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
=======


>>>>>>> origin/feature/huyentrang
        // Rê chuột ra khỏi thẻ thì quay lại hiện tên bánh
        card.addEventListener("mouseleave", () => card.classList.remove("chon-size"));
    });
}


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
// Thêm đúng size đã chọn vào giỏ rồi mở khung giỏ hàng bên phải
function themLienQuanVaoGio(card, size, gia) {
    const link = card.querySelector("a");
    const anh  = card.querySelector("img");
    const ten  = card.querySelector("h3");
    if (!link || !anh || !ten) return;


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    const id  = link.getAttribute("href").split("/").pop().replace(".html", "");
    const key = id + "|" + size;                 // cùng dạng key với trang chi tiết


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    const gio = layGio();
    const sp  = gio.find(x => x.key === key);


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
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
=======


>>>>>>> origin/feature/huyentrang
    if (luuGio(gio)) moGio();
}


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
function dongChonSize() {
    document.querySelectorAll(".card.chon-size")
        .forEach(c => c.classList.remove("chon-size"));
}


<<<<<<< HEAD
veSanPhamLienQuan();


=======


veSanPhamLienQuan();




>>>>>>> origin/feature/huyentrang
document.addEventListener("click", function (e) {
    const nutThem = e.target.closest(".card-add");
    const nutSize = e.target.closest(".card-size");


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    // Bấm "Thêm vào giỏ hàng" -> hiện 2 size
    if (nutThem) {
        dongChonSize();
        nutThem.closest(".card").classList.add("chon-size");
        return;
    }


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    // Bấm 1 size -> thêm vào giỏ + mở giỏ hàng
    if (nutSize) {
        const card = nutSize.closest(".card");
        themLienQuanVaoGio(card, nutSize.dataset.size, Number(nutSize.dataset.gia));
        card.classList.remove("chon-size");
        return;
    }


<<<<<<< HEAD
=======


>>>>>>> origin/feature/huyentrang
    // Bấm ra ngoài -> đóng phần chọn size
    dongChonSize();
});




<<<<<<< HEAD
=======




>>>>>>> origin/feature/huyentrang
/* =================================
   CHỨC NĂNG BÌNH LUẬN VÀ ĐÁNH GIÁ
================================= */

<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
// CHUYỂN TAB
function chuyenTab(tab, button) {
    document.querySelectorAll(".review-tab").forEach(item => item.classList.remove("active"));
    document.querySelectorAll(".review-panel").forEach(item => item.classList.remove("active"));

<<<<<<< HEAD
    button.classList.add("active");
    document.getElementById(tab).classList.add("active");

    if (tab === "comments") hienThiBinhLuan();
}

=======

    button.classList.add("active");
    document.getElementById(tab).classList.add("active");


    if (tab === "comments") hienThiBinhLuan();
}


>>>>>>> origin/feature/huyentrang
// KEY RIÊNG CHO TỪNG SẢN PHẨM (lấy từ data-id)
function layKeyDanhGia() {
    return "danhGia_" + document.querySelector(".product").dataset.id;
}

<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
function layDanhSachDanhGia() {
    return JSON.parse(localStorage.getItem(layKeyDanhGia())) || [];
}

<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
// ĐĂNG BÌNH LUẬN
function dangBinhLuan() {
    const ten = document.getElementById("reviewName").value.trim();
    const noiDung = document.getElementById("reviewContent").value.trim();
    const sao = document.querySelector('input[name="rating"]:checked');
    const thongBao = document.getElementById("reviewMessage");

<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
    if (!ten || !noiDung || !sao) {
        thongBao.innerText = "Vui lòng nhập tên, nội dung và chọn số sao!";
        return;
    }

<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
    const danhSach = layDanhSachDanhGia();
    danhSach.unshift({
        ten: ten,
        noiDung: noiDung,
        sao: Number(sao.value),
        ngay: new Date().toLocaleDateString("vi-VN")
    });
    localStorage.setItem(layKeyDanhGia(), JSON.stringify(danhSach));

<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
    document.getElementById("reviewName").value = "";
    document.getElementById("reviewContent").value = "";
    document.querySelectorAll('input[name="rating"]').forEach(item => item.checked = false);

<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
    thongBao.innerText = "Đăng bình luận thành công!";
    hienThiBinhLuan();
}

<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
// HIỂN THỊ BÌNH LUẬN
function hienThiBinhLuan() {
    const reviewList = document.getElementById("reviewList");
    if (!reviewList) return;            // trang không có phần bình luận thì bỏ qua

<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
    const danhSach = layDanhSachDanhGia();
    reviewList.innerHTML = "";
    let tongSao = 0;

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

    danhSach.forEach(item => {
        tongSao += item.sao;


        const review = document.createElement("div");
        review.className = "review-item";


        const user = document.createElement("div");
        user.className = "review-user";


        const name = document.createElement("strong");
        name.textContent = item.ten;


>>>>>>> origin/feature/huyentrang
        const stars = document.createElement("span");
        stars.className = "review-stars";
        stars.textContent = "★".repeat(item.sao) + "☆".repeat(5 - item.sao);

<<<<<<< HEAD
        user.append(name, stars);

        const content = document.createElement("p");
        content.textContent = item.noiDung;

=======

        user.append(name, stars);


        const content = document.createElement("p");
        content.textContent = item.noiDung;


>>>>>>> origin/feature/huyentrang
        const date = document.createElement("span");
        date.className = "review-date";
        date.textContent = item.ngay;

<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
        review.append(user, content, date);
        reviewList.appendChild(review);
    });

<<<<<<< HEAD
    const trungBinh = danhSach.length ? tongSao / danhSach.length : 0;
    const soSao = Math.round(trungBinh);

=======

    const trungBinh = danhSach.length ? tongSao / danhSach.length : 0;
    const soSao = Math.round(trungBinh);


>>>>>>> origin/feature/huyentrang
    document.getElementById("averageRating").innerText = trungBinh.toFixed(1);
    document.getElementById("averageStars").innerText = "★".repeat(soSao) + "☆".repeat(5 - soSao);
    document.getElementById("ratingCount").innerText = danhSach.length + " đánh giá";

<<<<<<< HEAD
=======

>>>>>>> origin/feature/huyentrang
    if (danhSach.length === 0) {
        reviewList.innerText = "Chưa có đánh giá nào. Hãy là người đầu tiên đánh giá sản phẩm!";
    }
}

<<<<<<< HEAD
document.addEventListener("DOMContentLoaded", hienThiBinhLuan);

=======

document.addEventListener("DOMContentLoaded", hienThiBinhLuan);
>>>>>>> origin/feature/huyentrang
