import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import {
  validatePassword,
  validateEmail,
  validateConfirmPassword,
  validateDisplayName,
  validateBirthday,
} from "../utils/validation";
import { AlertTriangle, Eye, EyeOff } from "lucide-react";
import type { RootState, AppDispatch } from "../store";
import { useDispatch, useSelector } from "react-redux";
import {
  checkEmail,
  clearError,
  register,
  resetAuth,
  setAgreePolicy,
  setAgreeTerms,
  setEmail,
  setPassword,
  setDisplayName,
  setBirthday,
  setGender,
  setStep,
  setValidationErrors,
} from "../store/slices/authSlice";
import { toast } from "react-toastify";

const RegisterPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const {
    email,
    displayName,
    birthday,
    gender,
    step,
    isLoading,
    error,
    agreeTerms,
    agreePolicy,
    validationErrors,
  } = useSelector((state: RootState) => state.auth);
  const [password, setLocalPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [touched, setTouched] = useState(false);

  const handleBlur = () => {
    setTouched(true);
    const err = validateEmail(email);
    if (err) dispatch(setValidationErrors({ email: err }));
  };

  const handleNextStep = async () => {
    if (step === 1) {
      const emailError = validateEmail(email);
      if (emailError) {
        dispatch(setValidationErrors({ email: emailError }));
        return;
      }
      if (!agreeTerms || !agreePolicy) {
        dispatch(
          setValidationErrors({ terms: "Bạn phải đồng ý với các điều khoản" })
        );
        return;
      }
      dispatch(clearError());
      const result = await dispatch(checkEmail(email));
      if (checkEmail.rejected.match(result)) {
        dispatch(setValidationErrors({ email: error || "Email đã tồn tại" }));
      } else {
        dispatch(setStep(2));
      }
    } else if (step === 2) {
      const passwordError = validatePassword(password);
      const confirmError = validateConfirmPassword(password, confirmPassword);
      if (passwordError || confirmError) {
        dispatch(
          setValidationErrors({
            password: passwordError,
            confirmPassword: confirmError,
          })
        );
        return;
      }
      dispatch(setStep(3));
      console.log(email);
    } else if (step === 3) {
      const displayNameError = validateDisplayName(displayName || "");
      if (displayNameError) {
        dispatch(setValidationErrors({ displayName: displayNameError }));
        return;
      }
      dispatch(setStep(4));
    } else if (step === 4) {
      const validateBirthdayError = validateBirthday(birthday || "");
      if (validateBirthdayError) {
        dispatch(setValidationErrors({ birthday: validateBirthdayError }));
        return;
      }

      const result = await dispatch(
        register({ email, password, displayName, birthday, gender })
      );
      if (register.fulfilled.match(result)) {
        toast.success("Đăng ký tài khoản thành công!");
        navigate("/");
      } else {
        toast.error("Đăng ký thất bại");
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step <= 4) {
      await handleNextStep();
    } else if (step === 5) {
      navigate("/");
    }
  };

  useEffect(() => {
    dispatch(resetAuth());
  }, [dispatch]);

  return (
    <AuthForm
      title={
        step === 1
          ? "Đăng ký tài khoản mới"
          : step === 2
          ? "Xác nhận mật khẩu"
          : step === 3
          ? "Nhập tên hiển thị"
          : "Thêm thông tin cá nhân"
      }
      onSubmit={handleSubmit}
      buttonText="Tiếp tục"
      isLoading={isLoading}
      footer={
        <footer>
          {step === 1 && (
            <div className="space-y-2 my-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onBlur={handleBlur}
                  onChange={(e) => {
                    dispatch(setAgreeTerms(e.target.checked));
                    if (e.target.checked && agreePolicy) {
                      dispatch(setValidationErrors({ terms: null }));
                    }
                  }}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  tabIndex={0}
                />
                <span
                  className={`ml-2 text-sm text-gray-600 ${
                    !agreeTerms ? "text-red-500" : ""
                  }`}
                >
                  Tôi đồng ý với các yêu cầu sử dụng ChatApp
                </span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={agreePolicy}
                  onBlur={handleBlur}
                  onChange={(e) => {
                    dispatch(setAgreePolicy(e.target.checked));
                    if (e.target.checked && agreeTerms) {
                      dispatch(setValidationErrors({ terms: null }));
                    }
                  }}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  tabIndex={0}
                />
                <span
                  className={`ml-2 text-sm text-gray-600 ${
                    !agreePolicy ? "text-red-500" : ""
                  }`}
                >
                  Tôi đồng ý với điều khoản Mạng xã hội ChatApp
                </span>
              </label>
              {touched && validationErrors.terms && (
                <p className="text-red-500 text-sm mt-1">
                  {validationErrors.terms}
                </p>
              )}
            </div>
          )}
          {step === 2 && (
            <div className="flex items-start gap-2 mt-4 text-yellow-700 bg-yellow-50 rounded px-3 py-2 text-sm">
              <AlertTriangle className="w-5 h-5 mt-0.5 text-yellow-500" />
              <span>
                <b>Lưu ý:</b> Mật khẩu phải từ 8-64 ký tự, gồm chữ hoa, chữ
                thường, số, không chứa khoảng trắng.
              </span>
            </div>
          )}
          {step === 3 && (
            <ul>
              <li className="list-disc ml-5">Dài từ 2 đến 40 kí tự</li>
              <li className="list-disc ml-5">Không chứa số</li>
              <li className="list-disc ml-5">
                Cần tuân thủ{" "}
                <span className="font-semibold text-blue-500">
                  quy định đặt tên của ChatApp
                </span>
              </li>
            </ul>
          )}
        </footer>
      }
    >
      {step === 1 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => dispatch(setEmail(e.target.value))}
            onBlur={handleBlur}
            className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
              validationErrors.email
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300"
            }`}
            placeholder="example@email.com"
            required
          />
          {validationErrors.email && (
            <p className="text-red-500 text-sm mt-1">
              {validationErrors.email}
            </p>
          )}
        </div>
      )}
      {step === 2 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mật khẩu
          </label>
          <div className="relative mb-4">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => {
                setLocalPassword(e.target.value);
                dispatch(setPassword(e.target.value));
              }}
              className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                validationErrors.password
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300"
              }`}
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
            {validationErrors.password && (
              <p className="text-red-500 text-sm mt-1">
                {validationErrors.password}
              </p>
            )}
          </div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nhập lại mật khẩu
          </label>
          <div className="relative mb-2">
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                dispatch(setPassword(e.target.value));
              }}
              className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                validationErrors.confirmPassword
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300"
              }`}
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              {showConfirmPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
          {validationErrors.confirmPassword && (
            <p className="text-red-500 text-sm mt-1">
              {validationErrors.confirmPassword}
            </p>
          )}
        </div>
      )}
      {step === 3 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tên hiển thị
          </label>
          <input
            type="text"
            value={displayName || ""}
            onChange={(e) => dispatch(setDisplayName(e.target.value))}
            className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
              validationErrors.displayName
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300"
            }`}
            placeholder="Tên của bạn"
            required
          />
          {validationErrors.displayName && (
            <p className="text-red-500 text-sm mt-1">
              {validationErrors.displayName}
            </p>
          )}
        </div>
      )}
      {step === 4 && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ngày sinh (tùy chọn)
            </label>
            <input
              type="date"
              value={birthday || ""}
              onChange={(e) => dispatch(setBirthday(e.target.value))}
              className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                validationErrors.birthday
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300"
              }`}
              placeholder="Ngày sinh của bạn"
            />
            {validationErrors.birthday && (
              <p className="text-red-500 text-sm mt-1">
                {validationErrors.birthday}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Giới tính (tùy chọn)
            </label>
            <select
              value={gender || ""}
              onChange={(e) => dispatch(setGender(e.target.value))}
              className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
                validationErrors.gender
                  ? "border-red-500 focus:ring-red-500"
                  : "border-gray-300"
              }`}
            >
              <option value="">Chọn giới tính</option>
              <option value="Nam">Nam</option>
              <option value="Nữ">Nữ</option>
              <option value="Khác">Khác</option>
            </select>
            {validationErrors.gender && (
              <p className="text-red-500 text-sm mt-1">
                {validationErrors.gender}
              </p>
            )}
          </div>
        </div>
      )}
    </AuthForm>
  );
};

export default RegisterPage;
