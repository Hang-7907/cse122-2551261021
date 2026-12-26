const dialogElement = document.getElementById("md");
const titleElement = document.getElementById("mdTitle");
const bodyElement = document.getElementById("mdBody");

/**
 * Cập nhật tiêu đề và nội dung cho hộp thoại chi tiết địa danh.
 * @param {HTMLElement | null} triggerButton - Nút "Chi tiết" đã kích hoạt dialog.
 */
const updateDialogContent = (triggerButton) => {
  if (!triggerButton || !titleElement || !bodyElement) return;

  const title = triggerButton.getAttribute("data-title") || "Chi tiết địa danh";
  const info =
    triggerButton.getAttribute("data-info") || "Chưa có thông tin chi tiết.";

  titleElement.textContent = title;
  bodyElement.textContent = info;
};

if (dialogElement) {
  dialogElement.addEventListener("show.bs.dialog", (event) => {
    updateDialogContent(event.relatedTarget);
  });
}
