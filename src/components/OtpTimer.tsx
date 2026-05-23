import React, { useState, useEffect } from 'react';

interface OtpTimerProps {
  expiresAt: string | null;
  onExpire: () => void;
}

const OtpTimer: React.FC<OtpTimerProps> = ({ expiresAt, onExpire }) => {
  const [ttl, setTtl] = useState(0);

  useEffect(() => {
    if (!expiresAt) {
      setTtl(0);
      return;
    }

    // Initialize ttl immediately
    const initialRemaining = Math.max(0, Math.floor((new Date(expiresAt).getTime() - Date.now()) / 1000));
    setTtl(initialRemaining);
    
    if (initialRemaining === 0) {
      onExpire();
      return;
    }

    const interval = setInterval(() => {
      
      const remaining = Math.max(0, Math.floor((new Date(expiresAt).getTime() - Date.now()) / 1000));
      setTtl(remaining);

      if (remaining === 0) {
        onExpire();
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [expiresAt, onExpire]);

  if (!expiresAt) return null;

  return (
    <div className="py-2 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white flex items-center justify-center min-w-[100px]">
      {Math.floor(ttl / 60).toString().padStart(2, '0')}:{(ttl % 60).toString().padStart(2, '0')}
    </div>
  );
};

export default OtpTimer;
