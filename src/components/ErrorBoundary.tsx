import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    let readable = 'Terjadi gangguan teknis saat memuat halaman atau menyinkronkan data.';
    try {
      const parsed = JSON.parse(error.message);
      if (parsed && typeof parsed.error === 'string') {
        if (parsed.error.toLowerCase().includes('permission')) {
          readable =
            'Akses ditolak oleh aturan keamanan database. Pastikan Anda masuk dengan akun admin yang terotorisasi.';
        } else {
          readable = parsed.error;
        }
      }
    } catch {
      if (error.message) {
        readable = error.message;
      }
    }
    return {
      hasError: true,
      errorMessage: readable,
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught ErrorBoundary error:', error, errorInfo);
  }

  private handleReload = () => {
    this.setState({ hasError: false, errorMessage: '' });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FBF9F5] text-[#121A29] flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-white border border-[#E7E0D3] p-8">
            <div className="flex items-center gap-3 text-[#163A5F] mb-4">
              <AlertTriangle className="w-6 h-6 text-[#9C8152] shrink-0" />
              <h2 className="text-2xl font-semibold">Kendala Sistem Terdeteksi</h2>
            </div>
            <p className="text-sm text-[#4B5563] leading-relaxed mb-6">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#163A5F] text-white text-sm font-medium hover:bg-[#204D7D] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
