import { toast, type ToastOptions } from 'react-toastify';

type ToastType = 'success' | 'error' | 'info' | 'warn';

const defaultOptions: ToastOptions = {
  position: 'top-right',
  autoClose: 2000,
  pauseOnHover: true,

};

export const showToast = (type: ToastType, message: string, options: ToastOptions = {}) => {
  toast[type](message, { ...defaultOptions, ...options });
};


export const showSuccess = (message: string, options?: ToastOptions) =>
  showToast('success', message, options);

export const showError = (message: string, options?: ToastOptions) =>
  showToast('error', message, options);

export const showWarning = (message: string, options?: ToastOptions) =>
  showToast('warn', message, options);

export const showInfo = (message: string, options?: ToastOptions) =>
  showToast('info', message, options);
