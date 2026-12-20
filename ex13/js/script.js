function hienThiSo(id, n) {

    // Tách chữ số hàng chục
    let hangChuc = Math.floor(n / 10);

    // Tách chữ số hàng đơn vị
    let hangDonVi = n % 10;

    // Hiển thị ảnh chữ số
    document.getElementById(id + "1").src =
        "images/0" + hangChuc + ".gif";

    document.getElementById(id + "2").src =
        "images/0" + hangDonVi + ".gif";
}


// Hàm cập nhật đồng hồ
function capNhat() {

    // Lấy thời gian hiện tại của hệ thống
    let now = new Date();

    let gio = now.getHours();

    let phut = now.getMinutes();

    let giay = now.getSeconds();


    // Hiển thị giờ
    hienThiSo("gio", gio);

    // Hiển thị phút
    hienThiSo("phut", phut);

    // Hiển thị giây
    hienThiSo("giay", giay);


    // Lấy phần tử lời chào
    let loiChao = document.getElementById("loichao");


    // Kiểm tra thời gian để hiển thị lời chào
    if (gio >= 5 && gio < 12) {

        loiChao.innerHTML = "Chào buổi sáng";

    }
    else if (gio >= 12 && gio < 18) {

        loiChao.innerHTML = "Chào buổi chiều";

    }
    else {

        loiChao.innerHTML = "Chào buổi tối";

    }

}


// Gọi hàm cập nhật ngay khi mở trang
capNhat();


// Tự động cập nhật đồng hồ mỗi 1000 mili giây
setInterval(capNhat, 1000);