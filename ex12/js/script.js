// Lấy các phần tử HTML
const form = document.getElementById("formlich");

const namElement = document.getElementById("nam");
const thangElement = document.getElementById("thang");
const ngayElement = document.getElementById("ngay");
const thuElement = document.getElementById("thu");
const chaoElement = document.getElementById("loi-chao");

// Hàm hiển thị lời chào theo giờ hiện tại
function hienThiLoiChao() {
    const gio = new Date().getHours();

    if (gio < 12) {
        chaoElement.textContent = "Chào buổi sáng!";
    } else if (gio < 18) {
        chaoElement.textContent = "Chào buổi chiều!";
    } else {
        chaoElement.textContent = "Chào buổi tối!";
    }
}

// Hàm hiển thị lịch
function hienThiLich(ngay, thang, nam) {

    // Tạo đối tượng Date
    const ngayCanIn = new Date(nam, thang - 1, ngay);

    // Kiểm tra ngày tháng hợp lệ
    if (
        ngayCanIn.getFullYear() !== nam ||
        ngayCanIn.getMonth() !== thang - 1 ||
        ngayCanIn.getDate() !== ngay
    ) {
        alert("Ngày tháng năm không hợp lệ!");
        return;
    }

    // Lấy thứ trong tuần bằng Intl.DateTimeFormat
    const thu = new Intl.DateTimeFormat("vi-VN", {
        weekday: "long"
    }).format(ngayCanIn);

    // Cập nhật nội dung tờ lịch
    namElement.textContent = nam;
    thangElement.textContent = "Tháng " + thang;
    ngayElement.textContent = ngay;

    // Viết hoa chữ cái đầu
    thuElement.textContent =
        thu.charAt(0).toUpperCase() + thu.slice(1);
}

// Xử lý sự kiện submit
form.addEventListener("submit", function(event) {

    // Ngăn trang tải lại
    event.preventDefault();

    // Lấy dữ liệu từ form
    const ngay = Number(document.getElementById("inputNgay").value);
    const thang = Number(document.getElementById("inputThang").value);
    const nam = Number(document.getElementById("inputNam").value);

    // Kiểm tra dữ liệu
    if (
        !Number.isInteger(ngay) ||
        !Number.isInteger(thang) ||
        !Number.isInteger(nam) ||
        ngay < 1 ||
        thang < 1 || thang > 12 ||
        nam < 1
    ) {
        alert("Vui lòng nhập ngày, tháng, năm hợp lệ!");
        return;
    }

    // In lịch
    hienThiLich(ngay, thang, nam);
});

// Hiển thị lời chào khi mở trang
hienThiLoiChao();

// Hiển thị ngày hiện tại khi mở trang
const homNay = new Date();

hienThiLich(
    homNay.getDate(),
    homNay.getMonth() + 1,
    homNay.getFullYear()
);

// Cập nhật lời chào mỗi phút
setInterval(hienThiLoiChao, 60000);