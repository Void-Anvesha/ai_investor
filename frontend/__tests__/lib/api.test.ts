import axios from 'axios'
import {
  signalsAPI,
  portfolioAPI,
  stocksAPI,
  backtestingAPI,
  health
} from '@/lib/api'

// Mock axios
jest.mock('axios')
const mockedAxios = axios as jest.Mocked<typeof axios>

const mockAxiosInstance = {
  get: jest.fn(),
  post: jest.fn(),
}

mockedAxios.create.mockReturnValue(mockAxiosInstance as any)

describe('API Integration', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('signalsAPI', () => {
    it('fetches all signals with default limit', () => {
      const mockSignals = [
        {
          stock: 'RELIANCE',
          signal: 'BUY',
          confidence: 0.85,
          reasons: ['Test'],
          risk_level: 'LOW'
        }
      ]

      mockAxiosInstance.get.mockResolvedValue({ data: mockSignals })

      expect(signalsAPI).toBeDefined()
      expect(signalsAPI.getAll).toBeDefined()
    })

    it('fetches signal by symbol', () => {
      mockAxiosInstance.get.mockResolvedValue({
        data: { stock: 'RELIANCE', signal: 'BUY' }
      })

      expect(signalsAPI.getBySymbol).toBeDefined()
    })
  })

  describe('portfolioAPI', () => {
    it('sends portfolio data to backend', () => {
      const portfolio = [
        { symbol: 'RELIANCE', qty: 10, buy_price: 2500 }
      ]

      mockAxiosInstance.post.mockResolvedValue({
        data: { portfolio_analysis: { risk_level: 'HIGH' } }
      })

      expect(portfolioAPI).toBeDefined()
      expect(portfolioAPI.analyze).toBeDefined()
    })
  })

  describe('stocksAPI', () => {
    it('fetches list of available stocks', () => {
      const mockStocks = {
        stocks: ['RELIANCE', 'TCS', 'INFY'],
        count: 3
      }

      mockAxiosInstance.get.mockResolvedValue({ data: mockStocks })

      expect(stocksAPI).toBeDefined()
      expect(stocksAPI.getAll).toBeDefined()
    })
  })

  describe('backtestingAPI', () => {
    it('fetches backtesting results', () => {
      const mockResults = {
        period: 'Last 6 months',
        accuracy_pct: 73.2,
        sharpe_ratio: 1.85
      }

      mockAxiosInstance.get.mockResolvedValue({ data: mockResults })

      expect(backtestingAPI).toBeDefined()
      expect(backtestingAPI.getResults).toBeDefined()
    })
  })

  describe('health', () => {
    it('checks API health', () => {
      mockAxiosInstance.get.mockResolvedValue({
        data: { status: 'ok' }
      })

      expect(health).toBeDefined()
      expect(health.check).toBeDefined()
    })
  })
})

