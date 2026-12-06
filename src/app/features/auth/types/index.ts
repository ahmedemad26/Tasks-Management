export interface AuthUser {
  id: string;
  email: string;
  user_metadata: {
    name: string;
    job_title?: string;
    email_verified: boolean;
  };
  app_metadata: {
    provider: string;
  };
  created_at: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  expires_at: number;
  user: AuthUser;
}

export interface AuthSuccess {
  ok: true;
}

export interface ApiError {
  code: number;
  message: string;
  errorCode?: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: ApiError;
}