import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCcw, Home } from 'lucide-react';
import { motion } from 'motion/react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  private handleGoHome = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  public render() {
    if (this.state.hasError) {
      let errorMessage = '예상치 못한 오류가 발생했습니다.';
      let isPermissionError = false;

      try {
        if (this.state.error?.message) {
          const errorData = JSON.parse(this.state.error.message);
          if (errorData.error && errorData.error.includes('permissions')) {
            errorMessage = '접근 권한이 없거나 보안 규칙에 위배되었습니다.';
            isPermissionError = true;
          }
        }
      } catch (e) {
        // Not a JSON error message
        if (this.state.error?.message.includes('permission')) {
          errorMessage = '접근 권한이 없습니다.';
          isPermissionError = true;
        }
      }

      return (
        <div className="min-h-screen bg-bg flex items-center justify-center p-6 text-text-main">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md w-full bg-surface border border-white/10 rounded-[2rem] p-10 text-center shadow-2xl shadow-primary-brand/10"
          >
            <div className="w-20 h-20 bg-primary-brand/10 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-inner">
              <AlertTriangle className="text-primary-brand w-10 h-10" />
            </div>
            
            <h2 className="text-2xl font-black mb-4 tracking-tighter">오류가 발생했습니다</h2>
            <p className="text-text-dim text-sm leading-relaxed mb-8">
              {errorMessage}
              <br/>
              {isPermissionError ? '관리자에게 문의하거나 권한을 확인해주세요.' : '잠시 후 다시 시도해주세요.'}
            </p>

            <div className="bg-bg rounded-2xl p-4 border border-white/5 mb-8 text-left">
              <div className="text-[10px] font-black text-text-dim uppercase tracking-widest mb-1 opacity-50">Error Detail</div>
              <div className="text-xs font-mono text-primary-brand/80 break-all overflow-hidden line-clamp-3">
                {this.state.error?.message || 'Unknown Error'}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={this.handleReset}
                className="bg-white/5 hover:bg-white/10 text-white font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                <RefreshCcw size={18} />
                새로고침
              </button>
              <button
                onClick={this.handleGoHome}
                className="bg-primary-brand text-white font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all hover:brightness-110 active:scale-95 shadow-lg shadow-primary-brand/20"
              >
                <Home size={18} />
                홈으로
              </button>
            </div>
          </motion.div>
        </div>
      );
    }

    return this.props.children;
  }
}
