import { CircleCheck, CircleX, Info, X } from 'lucide-react';
import { useEffect } from 'react';

export default function Toast({ toast, dismiss }) {
  useEffect(() => { if (!toast) return; const timer = setTimeout(dismiss, 4200); return () => clearTimeout(timer); }, [toast, dismiss]);
  if (!toast) return null;
  const Icon = toast.type === 'error' ? CircleX : toast.type === 'success' ? CircleCheck : Info;
  return <div className={`toast toast-${toast.type || 'success'}`} role="status"><Icon size={19}/><span>{toast.message}</span><button aria-label="Dismiss" onClick={dismiss}><X size={16}/></button></div>;
}
