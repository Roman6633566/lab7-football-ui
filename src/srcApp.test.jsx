import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from './App'

describe('App', () => {
  it('renders header', () => {
    render(<App />)
    expect(screen.getByText(/Football Match UI/i)).toBeInTheDocument()
  })

  it('has server url input', () => {
    render(<App />)
    expect(screen.getByPlaceholderText(/Адрес сервера/i)).toBeInTheDocument()
  })
})