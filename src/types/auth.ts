export interface LoginFormData {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterFormData {
  email: string;
  password: string;
  confirmPassword: string;
  displayName?: string;
  birthday?: string;
  gender?: string;
  agreeTerms: boolean;
  agreePolicy: boolean;
}

export interface ValidationErrors {
  email?: string | null;
  password?: string | null;
  confirmPassword?: string | null;
  displayName?: string | null;
  birthday?: string | null;
  gender?: string | null;
  terms?: string | null;
}
