import { api } from "../api/api";
import { auth } from "../config/firebaseConfig";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";

export const sendOtp = async (
  phoneNumber: string,
  setRecaptcha: (verifier: RecaptchaVerifier) => void
) => {
  const w = window as typeof window & { recaptchaVerifier?: RecaptchaVerifier };
  if (!w.recaptchaVerifier) {
    w.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
      size: "invisible",
    });
    setRecaptcha(w.recaptchaVerifier);
  }
  const appVerifier = w.recaptchaVerifier!;
  return signInWithPhoneNumber(auth, phoneNumber, appVerifier);
};

export const checkEmailExists = async (email: string) => {
  try {
    const response = await api.post("/auth/check-email", { email });
    return response.data;
  } catch (error: any) {
    return { status: error.response?.status || 500, exists: true };
  }
};

export const registerUser = async (data: { email: string; password: string; displayName?: string; birthday?: string; gender?: string; }) => {
  try {
    const response = await api.post("/auth/register", data);
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { code: "unknown-error", message: "Lỗi khi đăng ký" };
  }
};

export const loginUser = async (data: { email: string; password: string; }) => {
  try {
    const response = await api.post("/auth/login", data);
    return response.data;
  } catch (error: any) {
    throw error.response?.data || { code: "unknown-error", message: "Lỗi khi đăng nhập" };
  }
}