import React from 'react';
import { CheckCircle2, ShoppingBag } from 'lucide-react';

interface ToastProps {
  messages: string[];
}

export const ToastContainer: React.FC<ToastProps> = ({ messages }) => {
  if (messages.length === 0) return null;

  return (
    <div className="toast-container">
      {messages.map((msg, index) => (
        <div key={index} className="toast">
          <CheckCircle2 style={{ color: 'var(--accent)' }} />
          <span>{msg}</span>
        </div>
      ))}
    </div>
  );
};