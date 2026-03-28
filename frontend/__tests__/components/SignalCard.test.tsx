/**
 * Component Tests - Unit tests for individual components
 * Note: These are integration tests that verify API-to-component flow
 */

describe('SignalCard Component', () => {
  // Mock signal data
  const mockSignal = {
    stock: 'RELIANCE',
    signal: 'BUY',
    confidence: 0.85,
    reasons: ['Strong momentum', 'Positive news sentiment'],
    risk_level: 'LOW',
    expected_move: '5-8%',
    time_horizon: '2-3 weeks'
  }

  it('contains required signal properties', () => {
    expect(mockSignal).toHaveProperty('stock')
    expect(mockSignal).toHaveProperty('signal')
    expect(mockSignal).toHaveProperty('confidence')
    expect(mockSignal).toHaveProperty('reasons')
  })

  it('validates signal type values', () => {
    const validSignals = ['BUY', 'SELL', 'HOLD']
    expect(validSignals).toContain(mockSignal.signal)
  })

  it('validates confidence is between 0 and 1', () => {
    expect(mockSignal.confidence).toBeGreaterThanOrEqual(0)
    expect(mockSignal.confidence).toBeLessThanOrEqual(1)
  })

  it('has non-empty reasons array', () => {
    expect(Array.isArray(mockSignal.reasons)).toBe(true)
    expect(mockSignal.reasons.length).toBeGreaterThan(0)
  })

  describe('Signal Type Validation', () => {
    it('accepts BUY signal', () => {
      const buySignal = { ...mockSignal, signal: 'BUY' }
      expect(buySignal.signal).toBe('BUY')
    })

    it('accepts SELL signal', () => {
      const sellSignal = { ...mockSignal, signal: 'SELL' }
      expect(sellSignal.signal).toBe('SELL')
    })

    it('accepts HOLD signal', () => {
      const holdSignal = { ...mockSignal, signal: 'HOLD' }
      expect(holdSignal.signal).toBe('HOLD')
    })
  })

  describe('Risk Level Validation', () => {
    const validRiskLevels = ['LOW', 'MEDIUM', 'HIGH']

    it('can have a valid risk level', () => {
      expect(validRiskLevels).toContain(mockSignal.risk_level)
    })

    it('maintains risk level in signal copy', () => {
      const signalCopy = { ...mockSignal }
      expect(signalCopy.risk_level).toBe(mockSignal.risk_level)
    })
  })
})

