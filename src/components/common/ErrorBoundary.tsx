import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
}
interface State {
  hasError: boolean
  error?: Error
}

/** App-level error boundary with a branded fallback screen. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Hook a real logging service in here (Sentry, LogRocket…) if desired.
    console.error('[Mehta Jewellers] Uncaught error:', error, info)
  }

  handleReload = () => {
    this.setState({ hasError: false, error: undefined })
    window.location.assign('/')
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-ink px-6 text-center text-ivory">
        <div className="flex flex-col items-center leading-none">
          <span className="font-serif text-3xl font-semibold text-ivory">
            Mehta Jewellers
          </span>
          <span className="mt-1 text-[0.6rem] uppercase tracking-[0.4em] text-gold">
            Jewellers
          </span>
        </div>
        <h1 className="mt-10 font-serif text-3xl text-ivory">
          Something went wrong
        </h1>
        <p className="mt-3 max-w-md text-ivory/60">
          An unexpected error occurred. Please refresh the page — if the problem
          persists, contact us directly.
        </p>
        <button
          onClick={this.handleReload}
          className="btn-shimmer mt-8 inline-flex h-12 items-center justify-center rounded-full px-8 font-medium text-ink"
        >
          Back to Home
        </button>
        {import.meta.env.DEV && this.state.error && (
          <pre className="mt-8 max-w-lg overflow-auto rounded-lg bg-white/5 p-4 text-left text-xs text-rose">
            {this.state.error.message}
          </pre>
        )}
      </div>
    )
  }
}
