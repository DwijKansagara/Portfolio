import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'

beforeEach(() => {
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      observe() {}
      disconnect() {}
      unobserve() {}
    },
  )
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
      unobserve() {}
    },
  )
  vi.stubGlobal(
    'matchMedia',
    vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  )
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute('open', '')
  }
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute('open')
  }
  HTMLElement.prototype.scrollTo = vi.fn()
  window.scrollTo = vi.fn()
  HTMLCanvasElement.prototype.getContext = vi.fn().mockReturnValue(null)
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('Portfolio redesign integrity', () => {
  it('renders all 4 real projects without automatic GitHub API requests or stale copy', () => {
    const fetchSpy = vi.fn()
    vi.stubGlobal('fetch', fetchSpy)

    const { container } = render(<App />)

    expect(screen.getByRole('heading', { name: 'KARBS' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'LUMINA AI' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'J.A.R.V.I.S.' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'CINEMATIC FAN INTERFACE' }),
    ).toBeInTheDocument()
    expect(container.textContent).not.toContain('repoProjects')
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('filters project categories cleanly and updates result counts', () => {
    render(<App />)

    expect(screen.getByText('04 projects')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Creative web' }))
    expect(screen.getByText('01 project')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'CINEMATIC FAN INTERFACE' }),
    ).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { name: 'KARBS' }),
    ).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /All work/i }))
    expect(screen.getByText('04 projects')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'KARBS' })).toBeInTheDocument()
  })

  it('runs local terminal projects and locked obsidian theme commands cleanly', () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'projects' }))
    expect(screen.getByRole('log', { name: 'Terminal output' })).toHaveTextContent(
      'KARBS: A Windows desktop assistant connecting Codex and Gemini',
    )

    fireEvent.click(screen.getByRole('button', { name: 'theme' }))
    expect(screen.getByRole('log', { name: 'Terminal output' })).toHaveTextContent(
      'Obsidian studio dark mode (#050506) is locked in across this build.',
    )
  })
})
