const registerForm = document.getElementById("register-form");
const fullNameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirm-password");

const fullNameFeedback = document.getElementById("full-name-feedback");
const emailFeedback = document.getElementById("email-feedback");
const passwordFeedback = document.getElementById("password-feedback");
const confirmPasswordFeedback = document.getElementById("confirm-password-feedback");
const formStatus = document.getElementById("form-status");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setFieldState(input, feedbackEl, isValid, message) {
  input.classList.remove("is-error", "is-valid");
  feedbackEl.classList.remove("is-error", "is-valid");

  if (isValid) {
    input.classList.add("is-valid");
    input.setAttribute("aria-invalid", "false");
    feedbackEl.classList.add("is-valid");
    feedbackEl.textContent = "✓ Hợp lệ";
  } else {
    input.classList.add("is-error");
    input.setAttribute("aria-invalid", "true");
    feedbackEl.classList.add("is-error");
    feedbackEl.textContent = `✗ ${message}`;
  }

  return isValid;
}

function validateFullName() {
  const value = fullNameInput.value.trim();
  if (!value) {
    return setFieldState(fullNameInput, fullNameFeedback, false, "Họ và tên không được để trống.");
  }
  if (value.length < 2) {
    return setFieldState(fullNameInput, fullNameFeedback, false, "Họ và tên phải có tối thiểu 2 ký tự.");
  }
  return setFieldState(fullNameInput, fullNameFeedback, true);
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (!value) {
    return setFieldState(emailInput, emailFeedback, false, "Email không được để trống.");
  }
  if (!EMAIL_REGEX.test(value)) {
    return setFieldState(emailInput, emailFeedback, false, "Email không đúng định dạng (ví dụ: an.nv@tlu.edu.vn).");
  }
  return setFieldState(emailInput, emailFeedback, true);
}

function validatePassword() {
  const value = passwordInput.value;
  if (!value) {
    return setFieldState(passwordInput, passwordFeedback, false, "Mật khẩu không được để trống.");
  }
  if (value.length < 6) {
    return setFieldState(passwordInput, passwordFeedback, false, "Mật khẩu phải có ít nhất 6 ký tự.");
  }
  return setFieldState(passwordInput, passwordFeedback, true);
}

function validateConfirmPassword() {
  const value = confirmPasswordInput.value;
  if (!value) {
    return setFieldState(confirmPasswordInput, confirmPasswordFeedback, false, "Vui lòng nhập lại mật khẩu.");
  }
  if (value !== passwordInput.value) {
    return setFieldState(confirmPasswordInput, confirmPasswordFeedback, false, "Mật khẩu xác nhận không khớp.");
  }
  return setFieldState(confirmPasswordInput, confirmPasswordFeedback, true);
}

function resetStatus() {
  formStatus.hidden = true;
  formStatus.textContent = "";
}

fullNameInput.addEventListener("input", () => {
  resetStatus();
  validateFullName();
});

emailInput.addEventListener("input", () => {
  resetStatus();
  validateEmail();
});

passwordInput.addEventListener("input", () => {
  resetStatus();
  validatePassword();
  if (confirmPasswordInput.value) {
    validateConfirmPassword();
  }
});

confirmPasswordInput.addEventListener("input", () => {
  resetStatus();
  validateConfirmPassword();
});

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const isNameValid = validateFullName();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  const isConfirmValid = validateConfirmPassword();

  if (isNameValid && isEmailValid && isPasswordValid && isConfirmValid) {
    formStatus.textContent = "✓ Đăng ký tài khoản thành công!";
    formStatus.hidden = false;
  } else {
    resetStatus();
    const firstInvalid = registerForm.querySelector(".is-error");
    if (firstInvalid) {
      firstInvalid.focus();
    }
  }
});