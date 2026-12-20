const phepTinh = document.getElementById("phep-tinh");

const ketQua = document.getElementById("ket-qua");

const banPhim = document.getElementById("ban-phim");


let bieuThuc = "";

let vuaTinhXong = false;


function capNhatManHinh() {

    phepTinh.textContent = bieuThuc || "0";

}


function xoaManHinh() {

    bieuThuc = "";

    vuaTinhXong = false;

    ketQua.textContent = "0";

    capNhatManHinh();

}

function laToanTu(kyTu) {

    return ["+", "-", "×", "÷"].includes(kyTu);

}


function themKyTu(kyTu) {

    if (kyTu === "C") {

        xoaManHinh();

        return;

    }

    if (kyTu === "=") {

        tinhKetQua();

        return;

    }

    if (kyTu === "()") {

        const soMo = (bieuThuc.match(/\(/g) || []).length;

        const soDong = (bieuThuc.match(/\)/g) || []).length;

        kyTu = soMo > soDong ? ")" : "(";

    }

    if (vuaTinhXong) {

        if (/^[0-9.]$/.test(kyTu)) {

            bieuThuc = "";

        }

        vuaTinhXong = false;

    }

    if (kyTu === ".") {

        const phanTuCuoi = bieuThuc.split(/[+\-×÷()%]/).pop();

        if (phanTuCuoi.includes(".")) return;

        if (phanTuCuoi === "") {

            bieuThuc += "0";

        }

    }
    
    if (laToanTu(kyTu) && laToanTu(bieuThuc.slice(-1))) {

        bieuThuc = bieuThuc.slice(0, -1);

    }

    bieuThuc += kyTu;

    capNhatManHinh();

}


function tinhToan(chuoi) {

    const chuoiChuan = chuoi
        .replace(/×/g, "*")
        .replace(/÷/g, "/");

    const tokens = chuoiChuan.match(
        /\d+(?:\.\d*)?|\.\d+|[()+\-*/%]/g
    );

    if (!tokens || tokens.join("") !== chuoiChuan) {

        throw new Error("Biểu thức không hợp lệ");

    }

    let viTri = 0;


    function bieuThucCongTru() {

        let giaTri = bieuThucNhanChia();

        while (
            tokens[viTri] === "+" ||
            tokens[viTri] === "-"
        ) {

            const phep = tokens[viTri++];

            const soSau = bieuThucNhanChia();

            giaTri = phep === "+"
                ? giaTri + soSau
                : giaTri - soSau;

        }

        return giaTri;

    }


    function bieuThucNhanChia() {

        let giaTri = bieuThucMotNgoi();

        while (
            tokens[viTri] === "*" ||
            tokens[viTri] === "/"
        ) {

            const phep = tokens[viTri++];

            const soSau = bieuThucMotNgoi();

            // Kiểm tra chia cho 0
            if (phep === "/" && soSau === 0) {

                throw new Error("Không thể chia cho 0");

            }

            giaTri = phep === "*"
                ? giaTri * soSau
                : giaTri / soSau;

        }

        return giaTri;

    }


    // Hàm xử lý số âm, ngoặc và phần trăm
    function bieuThucMotNgoi() {

        if (tokens[viTri] === "+") {

            viTri++;

            return bieuThucMotNgoi();

        }

        if (tokens[viTri] === "-") {

            viTri++;

            return -bieuThucMotNgoi();

        }

        let giaTri;

        // Xử lý dấu ngoặc
        if (tokens[viTri] === "(") {

            viTri++;

            giaTri = bieuThucCongTru();

            if (tokens[viTri] !== ")") {

                throw new Error("Thiếu dấu đóng ngoặc");

            }

            viTri++;

        } else {

            const token = tokens[viTri++];

            if (
                token === undefined ||
                !/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(token)
            ) {

                throw new Error("Biểu thức không hợp lệ");

            }

            giaTri = Number(token);

        }

        // Xử lý phần trăm
        while (tokens[viTri] === "%") {

            viTri++;

            giaTri = giaTri / 100;

        }

        return giaTri;

    }


    // Tính kết quả cuối cùng
    const ketQuaTinh = bieuThucCongTru();

    if (
        viTri !== tokens.length ||
        !Number.isFinite(ketQuaTinh)
    ) {

        throw new Error("Biểu thức không hợp lệ");

    }

    return ketQuaTinh;

}
function tinhKetQua() {

    if (!bieuThuc) return;

    try {

        const ketQuaTinh = tinhToan(bieuThuc);

        const ketQuaLamTron = Number(
            ketQuaTinh.toPrecision(12)
        );

        ketQua.textContent = ketQuaLamTron;

        bieuThuc = String(ketQuaLamTron);

        vuaTinhXong = true;

        capNhatManHinh();

    } catch (loi) {

        ketQua.textContent =
            loi.message === "Không thể chia cho 0"
                ? "Không thể chia cho 0"
                : "Lỗi";

        vuaTinhXong = true;

    }

}


banPhim.addEventListener("click", function(event) {

    const nut = event.target.closest("button");

    if (!nut) return;

    themKyTu(nut.dataset.value);

});

document.addEventListener("keydown", function(event) {

    const phim = event.key;

    if (/^[0-9.]$/.test(phim)) {

        themKyTu(phim);

    } else if (["+", "-"].includes(phim)) {

        themKyTu(phim);

    } else if (phim === "*") {

        themKyTu("×");

    } else if (phim === "/") {

        event.preventDefault();

        themKyTu("÷");

    } else if (phim === "%") {

        themKyTu("%");

    } else if (phim === "(" || phim === ")") {

        themKyTu(phim);

    } else if (phim === "Enter" || phim === "=") {

        event.preventDefault();

        tinhKetQua();

    } else if (phim === "Escape") {

        xoaManHinh();

    } else if (phim === "Backspace") {

        bieuThuc = bieuThuc.slice(0, -1);

        vuaTinhXong = false;

        ketQua.textContent = "0";

        capNhatManHinh();

    }

});


capNhatManHinh();