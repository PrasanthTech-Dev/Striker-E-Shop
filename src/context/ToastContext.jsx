import React, { createContext, useContext, useState, useCallback } from 'react';
import { X, CheckCircle, AlertTriangle, AlertCircle, Info } from 'lucide-react';

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts((prevToasts) => [...prevToasts, { id, message, type }]);

    // Auto dismiss after 3 seconds
    setTimeout(() => {
      removeToast(id);
    }, 3000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast, removeToast, toasts }}>
      {children}
      <ToastContainer />
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

// Internal Toast Container Component
const ToastContainer = () => {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        let icon;
        let borderClass;
        let bgClass;
        let textClass;

        switch (toast.type) {
          case 'error':
            icon = <AlertCircle className="text-red-500 shrink-0" size={20} />;
            borderClass = 'border-red-500/20';
            bgClass = 'bg-red-500/10';
            textClass = 'text-red-400';
            break;
          case 'warning':
            icon = <AlertTriangle className="text-amber-500 shrink-0" size={20} />;
            borderClass = 'border-amber-500/20';
            bgClass = 'bg-amber-500/10';
            textClass = 'text-amber-400';
            break;
          case 'info':
            icon = <Info className="text-blue-500 shrink-0" size={20} />;
            borderClass = 'border-blue-500/20';
            bgClass = 'bg-blue-500/10';
            textClass = 'text-blue-400';
            break;
          case 'success':
          default:
            icon = <CheckCircle className="text-emerald-500 shrink-0" size={20} />;
            borderClass = 'border-emerald-500/20';
            bgClass = 'bg-emerald-500/10';
            textClass = 'text-emerald-400';
            break;
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-3 p-4 rounded-xl border ${borderClass} ${bgClass} shadow-xl backdrop-blur-md animate-fade-in transition-all duration-300 transform translate-y-0`}
          >
            {icon}
            <div className={`text-xs font-semibold flex-grow ${textClass}`}>
              {toast.message}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-text-muted hover:text-text-main transition-colors duration-200 shrink-0"
              aria-label="Dismiss notification"
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
};
