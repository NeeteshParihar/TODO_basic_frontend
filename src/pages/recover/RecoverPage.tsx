import React, { useState } from 'react';
import { Outlet, Navigate, useLocation } from 'react-router';

const RecoverPage: React.FC = () => {
  
  const [isVerified, setIsVerified] = useState(false);
  const [resetToken, setResetToken] = useState<string | null>(null);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <Outlet context={{ isVerified, setIsVerified, resetToken, setResetToken }} />
      </div>
    </div>
  );
};

export default RecoverPage;
