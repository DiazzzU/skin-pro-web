import { apiClient } from './client'

export interface Portfolio {
  id: string
  name: string
  icon?: string
  createdAt: string
  updatedAt: string
}

export interface CreatePortfolioRequest {
  name: string
  icon?: string
}

export interface UpdatePortfolioRequest {
  name?: string
  icon?: string
}

export const portfolioApi = {
  getAll: async (): Promise<Portfolio[]> => {
    const response = await apiClient.get<Portfolio[]>('/portfolios')
    return response.data
  },

  getById: async (id: string): Promise<Portfolio> => {
    const response = await apiClient.get<Portfolio>(`/portfolios/${id}`)
    return response.data
  },

  create: async (data: CreatePortfolioRequest): Promise<Portfolio> => {
    const response = await apiClient.post<Portfolio>('/portfolios', data)
    return response.data
  },

  update: async (
    id: string,
    data: UpdatePortfolioRequest
  ): Promise<Portfolio> => {
    const response = await apiClient.put<Portfolio>(`/portfolios/${id}`, data)
    return response.data
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/portfolios/${id}`)
  },
}
