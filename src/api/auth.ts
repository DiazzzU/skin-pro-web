import { apiClient } from './client'

export interface LoginRequest {
  login: string
  password: string
}

export interface RegisterRequest {
  login: string
  name: string
  password: string
}

export interface LoginResponse {
  access_token: string
}

export interface UserInfo {
  id: number
  login: string
  name: string
}

export const authApi = {
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/auth/login', data)
    return response.data
  },

  register: async (data: RegisterRequest): Promise<void> => {
    await apiClient.post('/auth/register', data)
  },

  getUserInfo: async (): Promise<UserInfo> => {
    const response = await apiClient.get<UserInfo>('/users/info')
    return response.data
  },
}
