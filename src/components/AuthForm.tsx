import { Loader2, MessageCircle } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

interface AuthFormProps {
  title: string;
  onSubmit: (e: React.FormEvent) => void;
  children: React.ReactNode;
  buttonText: string;
  isLoading?: boolean;
  footer?: React.ReactNode;
}

const AuthForm = ({
  title,
  onSubmit,
  children,
  buttonText,
  isLoading,
  footer,
}: AuthFormProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-10 to-indigo-200 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-400 rounded-full mb-4">
            <MessageCircle className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Chat App</h1>
          <p className="text-gray-600 mt-2">
            Kết nối mọi người, mọi lúc, mọi nơi
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">
            {title}
          </h2>
          <div className="border-b-2 border-gray-300 mb-6"></div>
          <form className="space-y-4" onSubmit={onSubmit}>
            {children}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed font-medium flex items-center justify-center"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                buttonText
              )}
            </button>
            {footer && (
              <div className="mt-4">
                {footer}
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
