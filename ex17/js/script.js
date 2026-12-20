const formNhap = document.getElementById("form-nhap");
const oNhapViec = document.getElementById("o-nhap-viec");
const danhSachViec = document.getElementById("danh-sach-viec");
const chanTrang = document.getElementById("chan-trang");

let danhSachCongViec = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, ten: "Làm bài tập CSS Grid", done: false },
  { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

let idTiepTheo = 4;

function demSoViecChuaHoanThanh() {
  let dem = 0;
  for (let i = 0; i < danhSachCongViec.length; i++) {
    if (!danhSachCongViec[i].done) {
      dem++;
    }
  }
  return dem;
}

function capNhatChanTrang() {
  const soChuaXong = demSoViecChuaHoanThanh();
  chanTrang.textContent = "Còn " + soChuaXong + " việc chưa hoàn thành";
}

function renderDanhSach() {
  danhSachViec.innerHTML = "";

  for (let i = 0; i < danhSachCongViec.length; i++) {
    const viec = danhSachCongViec[i];

    const li = document.createElement("li");
    if (viec.done) {
      li.classList.add("done");
    }

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    li.addEventListener("click", function () {
      viec.done = !viec.done;
      renderDanhSach();
    });

    nutXoa.addEventListener("click", function (event) {
      event.stopPropagation();
      const mangMoi = [];
      for (let j = 0; j < danhSachCongViec.length; j++) {
        if (danhSachCongViec[j].id !== viec.id) {
          mangMoi.push(danhSachCongViec[j]);
        }
      }
      danhSachCongViec = mangMoi;
      renderDanhSach();
    });

    li.appendChild(oKiem);
    li.appendChild(tenViec);
    li.appendChild(nutXoa);
    danhSachViec.appendChild(li);
  }

  capNhatChanTrang();
}

formNhap.addEventListener("submit", function (event) {
  event.preventDefault();
  const noiDung = oNhapViec.value.trim();
  if (noiDung === "") {
    return;
  }

  danhSachCongViec.push({
    id: idTiepTheo++,
    ten: noiDung,
    done: false
  });

  oNhapViec.value = "";
  oNhapViec.focus();
  renderDanhSach();
});

renderDanhSach();