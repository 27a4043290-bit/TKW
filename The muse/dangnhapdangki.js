
<<<<<<< HEAD
<<<<<<< HEAD

=======
>>>>>>> origin/feature/huyentrang
=======

>>>>>>> origin/feature/maingoc
function hienDangNhap() {
    document.getElementById("register").classList.add("hidden");
    document.getElementById("forgot").classList.add("hidden");
    document.getElementById("login").classList.remove("hidden");

<<<<<<< HEAD
<<<<<<< HEAD

    document.getElementById("breadcrumb-current").textContent = "Đăng nhập";
=======
    const breadcrumb = document.getElementById("breadcrumb-current");
    if (breadcrumb) breadcrumb.textContent = "Đăng nhập";
>>>>>>> origin/feature/huyentrang
=======

    document.getElementById("breadcrumb-current").textContent = "Đăng nhập";
>>>>>>> origin/feature/maingoc
}


function hienDangKy() {
    document.getElementById("login").classList.add("hidden");
    document.getElementById("forgot").classList.add("hidden");
    document.getElementById("register").classList.remove("hidden");

<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> origin/feature/maingoc

    document.getElementById("breadcrumb-current").textContent = "Đăng ký";
}


function hienQuenMatKhau() {
    document.getElementById("login").classList.add("hidden");
    document.getElementById("register").classList.add("hidden");
    document.getElementById("forgot").classList.remove("hidden");


    document.getElementById("breadcrumb-current").textContent = "Quên mật khẩu";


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
=======
    const breadcrumb = document.getElementById("breadcrumb-current");
    if (breadcrumb) breadcrumb.textContent = "Đăng ký";
}

function kiemTraEmail(email) {
    return (
        !/\s/.test(email) &&
        (email.match(/@/g) || []).length === 1 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    );
}

// ĐĂNG KÝ
function dangKy() {
    const ten = document.getElementById("ten").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const pass = document.getElementById("pass").value;
    const repass = document.getElementById("repass").value;

    const error = document.getElementById("register-error");

    error.style.display = "none";
    error.textContent = "";
>>>>>>> origin/feature/huyentrang


    var registerError = document.getElementById("register-error");


    registerError.style.display = "none";
    registerError.textContent = "";



    var registerError = document.getElementById("register-error");


    registerError.style.display = "none";
    registerError.textContent = "";


    if (!ten || !email || !phone || !pass || !repass) {
<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> origin/feature/maingoc
        registerError.textContent = "Vui lòng nhập đầy đủ thông tin!";
        registerError.style.display = "block";
        return;
    }


    // KIỂM TRA TÊN KHÔNG CÓ KÝ HIỆU ĐẶC BIỆT
    if (!/^[\p{L} ]+$/u.test(ten)) {
        registerError.textContent = "Họ tên không được chứa ký hiệu đặc biệt hoặc số!";
        registerError.style.display = "block";
<<<<<<< HEAD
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
=======
>>>>>>> origin/feature/maingoc
        return;
    }


<<<<<<< HEAD
=======
        error.textContent = "Vui lòng nhập đầy đủ thông tin!";
        error.style.display = "block";
        return;
    }

    if (!/^[\p{L} ]+$/u.test(ten)) {
        error.textContent =
            "Họ tên không được chứa ký hiệu đặc biệt hoặc số!";
        error.style.display = "block";
        return;
    }

    if (!kiemTraEmail(email)) {
        error.textContent = "Email không hợp lệ!";
        error.style.display = "block";
        return;
    }

    if (!/^0\d{9}$/.test(phone)) {
        error.textContent =
            "Số điện thoại phải gồm đúng 10 số và bắt đầu bằng 0!";
        error.style.display = "block";
        return;
    }

    if (pass.length < 6) {
        error.textContent = "Mật khẩu phải có ít nhất 6 ký tự!";
        error.style.display = "block";
        return;
    }

    if (pass !== repass) {
        error.textContent = "Mật khẩu không giống nhau!";
        error.style.display = "block";
        return;
    }

    // LƯU THÔNG TIN
>>>>>>> origin/feature/huyentrang
=======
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


>>>>>>> origin/feature/maingoc
    localStorage.setItem("ten", ten);
    localStorage.setItem("email", email);
    localStorage.setItem("phone", phone);
    localStorage.setItem("pass", pass);

<<<<<<< HEAD
<<<<<<< HEAD
=======
    localStorage.removeItem("daDangNhap");
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc

    // CHUYỂN SANG ĐĂNG NHẬP
    hienDangNhap();

<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> origin/feature/maingoc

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
    var remember = document.getElementById("rememberPassword").checked;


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


        window.location.href = "donhang.html";


    } else {
        success.style.display = "none";


        error.textContent = "Tên đăng nhập hoặc mật khẩu không đúng.";
<<<<<<< HEAD
=======
    document.getElementById("loginEmail").value = email;
    document.getElementById("loginPass").value = "";

    const success = document.getElementById("login-success");
    success.textContent = "Đăng ký thành công! Vui lòng đăng nhập.";
    success.style.display = "block";

    document.getElementById("login-error").style.display = "none";
}

// ĐĂNG NHẬP
function dangNhap() {
    const email = document.getElementById("loginEmail").value.trim();
    const pass = document.getElementById("loginPass").value;

    const error = document.getElementById("login-error");
    const success = document.getElementById("login-success");

    error.style.display = "none";
    success.style.display = "none";

    if (!email || !pass) {
        error.textContent = "Vui lòng nhập đầy đủ thông tin!";
        error.style.display = "block";
        return;
    }

    if (!kiemTraEmail(email)) {
        error.textContent = "Email không hợp lệ!";
        error.style.display = "block";
        return;
    }

    const savedEmail = localStorage.getItem("email");
    const savedPass = localStorage.getItem("pass");

    if (email === savedEmail && pass === savedPass) {

        localStorage.setItem("daDangNhap", "true");

        success.textContent = "Đăng nhập thành công!";
        success.style.display = "block";

        setTimeout(function() {
            window.location.href = "taikhoan.html";
        }, 800);

    } else {
        error.textContent = "Email hoặc mật khẩu không chính xác!";
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
        error.style.display = "block";
    }
}

<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> origin/feature/maingoc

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


function theoLienKet() {
    if (location.hash === "#dang-nhap") {
        hienDangNhap();
    } else {
        hienDangKy();
    }
}


// KHỞI CHẠY KHI TRANG ĐÃ NẠP XONG DOM
<<<<<<< HEAD
=======
// CHỌN GIAO DIỆN THEO ĐƯỜNG DẪN
function theoLienKet() {
    if (location.hash === "#dang-nhap") {
        hienDangNhap();
    } else {
        hienDangKy();
    }
}

>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
document.addEventListener("DOMContentLoaded", function() {
    theoLienKet();


    // TỰ ĐỘNG ĐIỀN TÀI KHOẢN ĐÃ GHI NHỚ
    var rememberedEmail = localStorage.getItem("rememberedEmail");
    var rememberedPass = localStorage.getItem("rememberedPass");


    if (rememberedEmail && rememberedPass) {
        document.getElementById("loginEmail").value = rememberedEmail;
        document.getElementById("loginPass").value = rememberedPass;
        document.getElementById("rememberPassword").checked = true;
    }
});

<<<<<<< HEAD
<<<<<<< HEAD
=======
>>>>>>> origin/feature/maingoc

window.addEventListener("hashchange", theoLienKet);





<<<<<<< HEAD
=======
window.addEventListener("hashchange", theoLienKet);
>>>>>>> origin/feature/huyentrang
=======
>>>>>>> origin/feature/maingoc
