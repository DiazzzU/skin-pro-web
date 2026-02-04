import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { portfolioApi, Portfolio } from '../api/portfolio'

interface PortfolioContextType {
  portfolios: Portfolio[]
  currentPortfolio: Portfolio | null
  isLoading: boolean
  setCurrentPortfolio: (portfolio: Portfolio | null) => void
  createPortfolio: (name: string, icon?: string) => Promise<void>
  updatePortfolio: (id: string, name: string, icon?: string) => Promise<void>
  deletePortfolio: (id: string) => Promise<void>
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(
  undefined
)

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [currentPortfolioId, setCurrentPortfolioId] = useState<string | null>(
    () => localStorage.getItem('currentPortfolioId')
  )
  const queryClient = useQueryClient()

  const {
    data: portfolios = [],
    isLoading,
  } = useQuery({
    queryKey: ['portfolios'],
    queryFn: portfolioApi.getAll,
    retry: false,
    onError: (error) => {
      console.error('Failed to load portfolios:', error)
    },
  })

  const currentPortfolio = portfolios.find(
    (p) => p.id === currentPortfolioId
  ) || null

  useEffect(() => {
    // Если текущего портфолио нет, выбираем первое из списка
    if (!currentPortfolio && portfolios.length > 0 && !currentPortfolioId) {
      setCurrentPortfolioId(portfolios[0].id)
      localStorage.setItem('currentPortfolioId', portfolios[0].id)
    }
  }, [portfolios, currentPortfolio, currentPortfolioId])

  const setCurrentPortfolio = (portfolio: Portfolio | null) => {
    if (portfolio) {
      setCurrentPortfolioId(portfolio.id)
      localStorage.setItem('currentPortfolioId', portfolio.id)
    } else {
      setCurrentPortfolioId(null)
      localStorage.removeItem('currentPortfolioId')
    }
  }

  const createMutation = useMutation({
    mutationFn: (data: { name: string; icon?: string }) =>
      portfolioApi.create(data),
    onSuccess: (newPortfolio) => {
      queryClient.invalidateQueries({ queryKey: ['portfolios'] })
      // Автоматически выбираем созданное портфолио
      setCurrentPortfolio(newPortfolio)
    },
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, ...data }: { id: string; name: string; icon?: string }) =>
      portfolioApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['portfolios'] })
    },
  })

  const deleteMutation = useMutation({
    mutationFn: portfolioApi.delete,
    onSuccess: (_, deletedId) => {
      queryClient.invalidateQueries({ queryKey: ['portfolios'] })
      // Если удалили текущее портфолио, выбираем первое из оставшихся
      if (currentPortfolioId === deletedId) {
        const remaining = portfolios.filter((p) => p.id !== deletedId)
        if (remaining.length > 0) {
          setCurrentPortfolio(remaining[0])
        } else {
          setCurrentPortfolio(null)
        }
      }
    },
  })

  const createPortfolio = async (name: string, icon?: string) => {
    await createMutation.mutateAsync({ name, icon })
  }

  const updatePortfolio = async (id: string, name: string, icon?: string) => {
    await updateMutation.mutateAsync({ id, name, icon })
  }

  const deletePortfolio = async (id: string) => {
    await deleteMutation.mutateAsync(id)
  }

  return (
    <PortfolioContext.Provider
      value={{
        portfolios,
        currentPortfolio,
        isLoading,
        setCurrentPortfolio,
        createPortfolio,
        updatePortfolio,
        deletePortfolio,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  const context = useContext(PortfolioContext)
  if (context === undefined) {
    throw new Error('usePortfolio must be used within a PortfolioProvider')
  }
  return context
}
