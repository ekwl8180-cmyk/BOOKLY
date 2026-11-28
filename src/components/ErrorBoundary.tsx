import { Component, type ErrorInfo, type ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { hasError: boolean };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Ошибка при запуске BOOKLY:', error, info.componentStack);
  }

  private retry = () => this.setState({ hasError: false });

  render() {
    if (this.state.hasError) {
      return (
        <main className="app-error-screen" role="alert">
          <div className="app-error-card">
            <span className="app-error-mark">B<span>.</span></span>
            <p className="eyebrow">BOOKLY · BARBER HOUSE</p>
            <h1>Не удалось открыть BOOKLY</h1>
            <p className="app-error-description">Попробуйте открыть приложение ещё раз.</p>
            <button className="button button-gold button-full" onClick={this.retry}>Попробовать снова</button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}
