import { Eye, EyeOff } from "lucide-react";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store";
import {
  clearError,
  login,
  setEmail,
  setPassword,
  setValidationErrors,
} from "../store/slices/authSlice";
import { validateEmail } from "../utils/validation";
import { toast } from "react-toastify";

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { isLoading, email, password, validationErrors } = useSelector(
    (state: RootState) => state.auth
  );
  const [touched, setTouched] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleBlur = () => {
    setTouched(true);
    const err = validateEmail(email);
    if (err) dispatch(setValidationErrors({ email: err }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await dispatch(login({ email, password }));
    if (login.fulfilled.match(result)) {
      localStorage.setItem("token", result.payload.data);
      toast.success(result.payload.message || "Đăng nhập thành công");
      navigate("/");
    } else {
      toast.error("Đăng nhập thất bại");
    }
  };

  return (
    <AuthForm
      title="Đăng nhập với mật khẩu"
      onSubmit={handleSubmit}
      buttonText="Đăng nhập"
      isLoading={isLoading}
      footer={
        <div className="text-sm text-gray-600">
          Chưa có tài khoản?{" "}
          <Link to="/register" className="text-blue-600 hover:text-blue-700">
            Đăng ký
          </Link>
        </div>
      }
    >
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Email
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => dispatch(setEmail(e.target.value))}
          onBlur={handleBlur}
          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
            touched && validationErrors.email
              ? "border-red-500 focus:ring-red-500"
              : "border-gray-300"
          }`}
          placeholder="example@gmail.com"
          required
        />
        {touched && validationErrors.email && (
          <p className="text-red-500 text-sm mt-1">{validationErrors.email}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Mật khẩu
        </label>
        <div className="relative">
          <input
            value={password}
            onChange={(e) => dispatch(setPassword(e.target.value))}
            type={showPassword ? "text" : "password"}
            className={`w-full px-4 py-3 pr-12 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${
              touched && validationErrors.password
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
        </div>
        {touched && validationErrors.password && (
          <p className="text-red-500 text-sm mt-1">
            {validationErrors.password}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between">
        <label className="flex items-center">
          <input
            type="checkbox"
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="ml-2 text-sm text-gray-600">Ghi nhớ đăng nhập</span>
        </label>
        <Link
          to="/forgot-password"
          className="text-sm text-blue-600 hover:text-blue-700"
        >
          Quên mật khẩu?
        </Link>
      </div>
    </AuthForm>
  );
};

export default LoginPage;
