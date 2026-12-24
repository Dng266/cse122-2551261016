const form = document.getElementById("frmClb");
const resultBox = document.getElementById("ketQua");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const hoTen = document.getElementById("hoTen").value.trim();
  const maSv = document.getElementById("maSv").value.trim();
  const lop = document.getElementById("lop").value;
  const selectedSkill = form.querySelector('input[name="kn"]:checked');
  const kyNang = selectedSkill ? selectedSkill.value : "Chưa chọn";

  resultBox.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) \vert{} Kỹ năng: ${kyNang}`;
  resultBox.classList.remove("d-none");
});

form.addEventListener("reset", () => {
  resultBox.textContent = "";
  resultBox.classList.add("d-none");
});