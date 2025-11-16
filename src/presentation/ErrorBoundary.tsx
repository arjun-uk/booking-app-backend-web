import React from 'react'

type State = { error: Error | null }

export default class ErrorBoundary extends React.Component<React.PropsWithChildren<{}>, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  componentDidCatch(error: Error, info: any) {
    // keep it simple: log to console
    console.error('ErrorBoundary caught error', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{padding:20,fontFamily:'sans-serif'}}>
          <h1>Something went wrong</h1>
          <pre style={{whiteSpace:'pre-wrap',color:'#b91c1c'}}>{String(this.state.error && this.state.error.stack || this.state.error?.message)}</pre>
        </div>
      )
    }
    return this.props.children as any
  }
}
