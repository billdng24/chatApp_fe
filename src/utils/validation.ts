import type { ValidationErrors } from "../types/auth";

export const validateEmail = (email: string): string | null => {
  if (!email) return "Email không được để trống";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return "Email không đúng định dạng";
  }
  return null;
};

export const validatePassword = (password: string): string | null => {
  if (!password) return "Mật khẩu không được để trống";
  if (/\s/.test(password)) return "Mật khẩu không được chứa khoảng trắng";
  if (password.length < 8 || password.length > 64)
    return "Mật khẩu phải từ 8-64 ký tự";
  if (!/[A-Z]/.test(password))
    return "Mật khẩu phải có ít nhất 1 chữ cái viết hoa";
  if (!/[a-z]/.test(password))
    return "Mật khẩu phải có ít nhất 1 chữ cái viết thường";
  if (!/[0-9]/.test(password)) return "Mật khẩu phải có ít nhất 1 chữ số";
  return null;
};

export const validateConfirmPassword = (password: string, confirmPassword: string): string | null => {
  if(password !== confirmPassword) return "Mật khẩu nhập lại không khớp";
  return null;
}

export const validateDisplayName = (displayName: string): string | null => {
  if(displayName && (displayName.length < 2 || displayName.length > 40)) {
    return "Tên hiển thị phải từ 2-40 ký tự";
  }
  if (/\d/.test(displayName)) {
    return "Tên hiển thị không được chứa số";
  }
  return null;
}

export const validateBirthday = (birthday: string): string | null => {
  if (birthday) {
    const birthDate = new Date(birthday);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    if (age < 13) return "Bạn phải trên 13 tuổi để đăng ký";
  }
  return null;
};

export const validateLoginForm = (data: {
  email: string;
  password: string;
}): ValidationErrors => {
  const errors: ValidationErrors = {};

  const emailError = validateEmail(data.email);
  if (emailError) errors.email = emailError;

  const passwordError = validatePassword(data.password);
  if (passwordError) errors.password = passwordError;

  return errors;
};

export const formatPhoneNumber = (phoneNumber: string): string => {
  const cleanPhone = phoneNumber.replace(/[^\d+]/g, "");

  if (cleanPhone.startsWith("+84")) {
    return cleanPhone.replace(/(\+84)(\d{3})(\d{3})(\d{3})/, "$1 $2 $3 $4");
  }

  if (cleanPhone.startsWith("0")) {
    return cleanPhone.replace(/(0\d{3})(\d{3})(\d{3})/, "$1 $2 $3");
  }

  return phoneNumber;
};
