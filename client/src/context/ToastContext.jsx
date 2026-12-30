import { createContext, useCallback, useContext, useState } from 'react';
import Toast from '../components/Toast.jsx';
const ToastContext = createContext(() => {});
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const notify = useCallback((message, type = 'success') => setToast({ message, type, id: Date.now() }), []);
  return <ToastContext.Provider value={notify}>{children}<Toast toast={toast} dismiss={() => setToast(null)}/></ToastContext.Provider>;
}
export function useToast() { return useContext(ToastContext); }
