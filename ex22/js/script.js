const nutCongGat = document.getElementById("nut-cong-gat");
const dongTrangThai = document.getElementById("trang-thai");
const STORAGE_KEY = "cse122-ex22-theme";

function docCheDoDaLuu() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "toi" || saved === "sang") return saved;
  } catch (_) {}
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "toi" : "sang";
}

function luuCheDo(cheDo) {
  try {
    localStorage.setItem(STORAGE_KEY, cheDo);
  } catch (_) {}
}

function apDungCheDo(cheDo, coLuu = false) {
  const laToi = cheDo === "toi";
  document.body.classList.toggle("toi", laToi);
  nutCongGat.setAttribute("aria-pressed", String(laToi));
  dongTrangThai.textContent = laToi
    ? "Đang bật: Chế độ Tối"
    : "Đang bật: Chế độ Sáng";
  if (coLuu) luuCheDo(cheDo);
}

nutCongGat.addEventListener("click", () => {
  const cheDoMoi = document.body.classList.contains("toi") ? "sang" : "toi";
  apDungCheDo(cheDoMoi, true);
});

apDungCheDo(docCheDoDaLuu(), false);