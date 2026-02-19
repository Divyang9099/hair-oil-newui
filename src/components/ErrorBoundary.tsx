/**
 * components/ErrorBoundary.tsx
 * React class-based error boundary — catches rendering errors in the subtree.
 * Displays a premium fallback UI and logs the error.
 */
import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
    children: ReactNode;
    fallback?: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error): State {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, info: ErrorInfo) {
        // In production, send to error tracking (e.g. Sentry)
        console.error('[ErrorBoundary] Caught rendering error:', error, info.componentStack);
    }

    handleReset = () => {
        this.setState({ hasError: false, error: null });
        window.location.href = '/';
    };

    render() {
        if (this.state.hasError) {
            if (this.props.fallback) return this.props.fallback;

            return (
                <div className="min-h-screen bg-heritage-cream/20 flex items-center justify-center px-6">
                    <div className="max-w-md w-full text-center">
                        <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-8">
                            <AlertTriangle className="w-10 h-10 text-red-400" />
                        </div>
                        <h1 className="text-3xl font-serif text-heritage-green mb-4">
                            Something Went Wrong
                        </h1>
                        <p className="text-gray-500 italic mb-2 text-sm">
                            An unexpected error occurred. Our team has been notified.
                        </p>
                        {import.meta.env.DEV && this.state.error && (
                            <pre className="mt-4 mb-6 text-left text-xs bg-red-50 border border-red-100 rounded-xl p-4 text-red-600 overflow-auto max-h-32">
                                {this.state.error.message}
                            </pre>
                        )}
                        <button
                            onClick={this.handleReset}
                            className="inline-flex items-center gap-2 bg-heritage-green text-white px-8 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-black transition shadow-xl shadow-heritage-green/20 mt-4"
                        >
                            <RefreshCw className="w-4 h-4" />
                            Return to Home
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
