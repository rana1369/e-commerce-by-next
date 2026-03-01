import apiClient from './apiClient';
import { API_ENDPOINTS } from '@/lib/constants';
import type {
  AuthResponse,
  SignUpRequest,
  SignInRequest,
  ForgotPasswordRequest,
  VerifyResetCodeRequest,
  ResetPasswordRequest,
} from '@/types';

export const authService = {
  signUp: async (data: SignUpRequest): Promise<AuthResponse> => {
    const response = await apiClient.post(API_ENDPOINTS.SIGNUP, data);
    return response.data;
  },

  signIn: async (data: SignInRequest): Promise<AuthResponse> => {
    const response = await apiClient.post(API_ENDPOINTS.SIGNIN, data);
    return response.data;
  },

  forgotPassword: async (data: ForgotPasswordRequest): Promise<{ statusMsg: string; message: string }> => {
    const response = await apiClient.post(API_ENDPOINTS.FORGOT_PASSWORD, data);
    return response.data;
  },

  verifyResetCode: async (data: VerifyResetCodeRequest): Promise<{ status: string }> => {
    const response = await apiClient.post(API_ENDPOINTS.VERIFY_RESET_CODE, data);
    return response.data;
  },

  resetPassword: async (data: ResetPasswordRequest): Promise<{ token: string }> => {
    const response = await apiClient.put(API_ENDPOINTS.RESET_PASSWORD, data);
    return response.data;
  },
};

export default authService;
