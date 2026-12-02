// Tên file trang tài khoản
var TAIKHOAN_URL = "taikhoan.html";

// Ghi #hash lên thanh địa chỉ nhưng KHÔNG kích hoạt sự kiện hashchange
function datHash(hash) {
    try {
        history.replaceState(null, "", hash);
    } catch (e) {}
}


function hienDangNhap() {
    document.getElementById("register").classList.add("hidden");
    document.getElementById("forgot").classList.add("hidden");
    document.getElementById("login").classList.remove("hidden");


    document.getElementById("breadcrumb-current").textContent = "Đăng nhập";
    datHash("#dang-nhap");
}


function hienDangKy() {
    document.getElementById("login").classList.add("hidden");
    document.getElementById("forgot").classList.add("hidden");
    document.getElementById("register").classList.remove("hidden");


    document.getElementById("breadcrumb-current").textContent = "Đăng ký";
    datHash("#dang-ky");
}


function hienQuenMatKhau() {
    document.getElementById("login").classList.add("hidden");
    document.getElementById("register").classList.add("hidden");
    document.getElementById("forgot").classList.remove("hidden");


    document.getElementById("breadcrumb-current").textContent = "Quên mật khẩu";
    datHash("#quen-mat-khau");


    document.getElementById("forgot-error").style.display = "none";
    document.getElementById("forgot-success").style.display = "none";


    document.getElementById("forgotEmail").value =
        document.getElementById("loginEmail").value;
}


function dangKy() {
    var ten = document.getElementById("ten").value.trim();
    var email = document.getElementById("email").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var pass = document.getElementById("pass").value;
    var repass = document.getElementById("repass").value;


    var registerError = document.getElementById("register-error");


    registerError.style.display = "none";
    registerError.textContent = "";


    if (!ten || !email || !phone || !pass || !repass) {
        registerError.textContent = "Vui lòng nhập đầy đủ thông tin!";
        registerError.style.display = "block";
        return;
    }


    // KIỂM TRA TÊN KHÔNG CÓ KÝ HIỆU ĐẶC BIỆT
    if (!/^[\p{L} ]+$/u.test(ten)) {
        registerError.textContent = "Họ tên không được chứa ký hiệu đặc biệt hoặc số!";
        registerError.style.display = "block";
        return;
    }


    // KIỂM TRA EMAIL
    if (
        /\s/.test(email) ||
        (email.match(/@/g) || []).length !== 1 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
        registerError.textContent = "Email không hợp lệ!";
        registerError.style.display = "block";
        return;
    }


    // KIỂM TRA SỐ ĐIỆN THOẠI ĐỦ 10 SỐ
    if (!/^0\d{9}$/.test(phone)) {
        registerError.textContent = "Số điện thoại phải gồm đúng 10 số và bắt đầu bằng 0!";
        registerError.style.display = "block";
        return;
    }


    if (pass != repass) {
        registerError.textContent = "Mật khẩu không giống nhau!";
        registerError.style.display = "block";
        return;
    }


    localStorage.setItem("ten", ten);
    localStorage.setItem("email", email);
    localStorage.setItem("phone", phone);
    localStorage.setItem("pass", pass);


    hienDangNhap();


    document.getElementById("loginEmail").value = email;
    document.getElementById("loginPass").value = "";


    document.getElementById("login-error").style.display = "none";


    var success = document.getElementById("login-success");
    success.textContent = "Đăng ký thành công!";
    success.style.display = "block";
}


function dangNhap() {
    var email = document.getElementById("loginEmail").value.trim();
    var pass = document.getElementById("loginPass").value;


    var error = document.getElementById("login-error");
    var success = document.getElementById("login-success");
    var rememberBox = document.getElementById("rememberPassword");
    var remember = rememberBox ? rememberBox.checked : false;


    if (!email || !pass) {
        success.style.display = "none";


        error.textContent = "Vui lòng nhập đầy đủ thông tin!";
        error.style.display = "block";
        return;
    }


    // KIỂM TRA EMAIL
    if (
        /\s/.test(email) ||
        (email.match(/@/g) || []).length !== 1 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
        success.style.display = "none";


        error.textContent = "Email không hợp lệ!";
        error.style.display = "block";
        return;
    }


    if (
        email == localStorage.getItem("email") &&
        pass == localStorage.getItem("pass")
    ) {
        error.style.display = "none";


        success.textContent = "Đăng nhập thành công!";
        success.style.display = "block";


        // GHI NHỚ MẬT KHẨU
        if (remember) {
            localStorage.setItem("rememberedEmail", email);
            localStorage.setItem("rememberedPass", pass);
        } else {
            localStorage.removeItem("rememberedEmail");
            localStorage.removeItem("rememberedPass");
        }


        // ĐÁNH DẤU ĐÃ ĐĂNG NHẬP — các trang khác (tài khoản, thanh toán...) đọc cờ này
        localStorage.setItem("daDangNhap", "true");

        window.location.href = TAIKHOAN_URL;


    } else {
        success.style.display = "none";


        error.textContent = "Tên đăng nhập hoặc mật khẩu không đúng.";
        error.style.display = "block";
    }
}


function doiMatKhau() {
    var email = document.getElementById("forgotEmail").value.trim();
    var newPass = document.getElementById("newPass").value;
    var newRepass = document.getElementById("newRepass").value;


    var error = document.getElementById("forgot-error");
    var success = document.getElementById("forgot-success");


    error.style.display = "none";
    success.style.display = "none";


    if (!email || !newPass || !newRepass) {
        error.textContent = "Vui lòng nhập đầy đủ thông tin!";
        error.style.display = "block";
        return;
    }


    // KIỂM TRA EMAIL
    if (
        /\s/.test(email) ||
        (email.match(/@/g) || []).length !== 1 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
        error.textContent = "Email không hợp lệ!";
        error.style.display = "block";
        return;
    }


    // KIỂM TRA EMAIL ĐÃ ĐĂNG KÝ
    if (email != localStorage.getItem("email")) {
        error.textContent = "Email chưa được đăng ký!";
        error.style.display = "block";
        return;
    }


    if (newPass != newRepass) {
        error.textContent = "Mật khẩu không giống nhau!";
        error.style.display = "block";
        return;
    }


    // CẬP NHẬT MẬT KHẨU
    localStorage.setItem("pass", newPass);


    // CẬP NHẬT MẬT KHẨU ĐÃ GHI NHỚ NẾU CÓ
    if (localStorage.getItem("rememberedEmail") == email) {
        localStorage.setItem("rememberedPass", newPass);
    }


    success.textContent = "Đổi mật khẩu thành công!";
    success.style.display = "block";


    document.getElementById("loginEmail").value = email;
    document.getElementById("loginPass").value = "";


    document.getElementById("newPass").value = "";
    document.getElementById("newRepass").value = "";
}


// macDinh = true khi mới vào trang: không có #hash thì hiện form Đăng ký.
// Khi chỉ đổi #hash (bấm link href="#"...) mà hash rỗng/lạ thì KHÔNG đổi form,
// tránh việc bấm "Đăng nhập" lại bị chuyển về "Đăng ký".
function theoLienKet(macDinh) {
    var h = location.hash;

    if (h === "#dang-nhap") {
        hienDangNhap();
    } else if (h === "#dang-ky") {
        hienDangKy();
    } else if (h === "#quen-mat-khau") {
        hienQuenMatKhau();
    } else if (macDinh === true) {
        hienDangKy();
    }
}


// KHỞI CHẠY KHI TRANG ĐÃ NẠP XONG DOM
document.addEventListener("DOMContentLoaded", function() {
    theoLienKet(true);


    // TỰ ĐỘNG ĐIỀN TÀI KHOẢN ĐÃ GHI NHỚ
    var rememberedEmail = localStorage.getItem("rememberedEmail");
    var rememberedPass = localStorage.getItem("rememberedPass");


    if (rememberedEmail && rememberedPass) {
        document.getElementById("loginEmail").value = rememberedEmail;
        document.getElementById("loginPass").value = rememberedPass;
        var rememberBoxInit = document.getElementById("rememberPassword");
        if (rememberBoxInit) rememberBoxInit.checked = true;
    }
});


window.addEventListener("hashchange", function() { theoLienKet(false); });