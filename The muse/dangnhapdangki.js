
function hienDangNhap() {
    document.getElementById("register").classList.add("hidden");
    document.getElementById("login").classList.remove("hidden");

    const breadcrumb = document.getElementById("breadcrumb-current");
    if (breadcrumb) breadcrumb.textContent = "Đăng nhập";
}

function hienDangKy() {
    document.getElementById("login").classList.add("hidden");
    document.getElementById("register").classList.remove("hidden");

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

    if (!ten || !email || !phone || !pass || !repass) {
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
    localStorage.setItem("ten", ten);
    localStorage.setItem("email", email);
    localStorage.setItem("phone", phone);
    localStorage.setItem("pass", pass);

    localStorage.removeItem("daDangNhap");

    // CHUYỂN SANG ĐĂNG NHẬP
    hienDangNhap();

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
        error.style.display = "block";
    }
}

// CHỌN GIAO DIỆN THEO ĐƯỜNG DẪN
function theoLienKet() {
    if (location.hash === "#dang-nhap") {
        hienDangNhap();
    } else {
        hienDangKy();
    }
}

document.addEventListener("DOMContentLoaded", function() {
    theoLienKet();
});

window.addEventListener("hashchange", theoLienKet);
