import React from 'react';

interface DisplayProfileProps {
  user: any;
  loading: boolean;
  error: string | null;
}

export default function DisplayProfile({ user, loading, error }: DisplayProfileProps) {
  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-64 gap-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-black"></div>
        <p className="text-gray-500">Loading user profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-red-500 font-semibold">{error}</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-gray-500">No profile data available.</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 transition-all hover:shadow-2xl">
      {/* Header Banner */}
      <div className="h-32 bg-gradient-to-r from-gray-900 to-black w-full"></div>
      
      <div className="px-8 pb-8 flex flex-col items-center -mt-16 relative">
        {/* Avatar */}
        <div className="w-32 h-32 bg-white p-2 rounded-full shadow-lg mb-4">
          <div className="w-full h-full bg-gradient-to-tr from-gray-200 to-gray-300 rounded-full flex items-center justify-center text-4xl font-bold text-gray-700 shadow-inner overflow-hidden">
            {user.avatar ? (
              <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />
            ) : (
              user.username?.charAt(0).toUpperCase() || "?"
            )}
          </div>
        </div>
        
        {/* User Info */}
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">{user.username}</h2>
        <p className="text-gray-500 font-medium mt-1 mb-8">{user.email}</p>

        {/* Details Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-50 p-5 rounded-xl border border-gray-100 hover:bg-gray-100 transition-colors">
            <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">User ID</span>
            <span className="text-gray-800 font-mono text-sm break-all">{user._id}</span>
          </div>
          
          <div className="bg-gray-50 p-5 rounded-xl border border-gray-100 hover:bg-gray-100 transition-colors">
            <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Date of Birth</span>
            <span className="text-gray-800 font-medium">
              {user.dob ? new Date(user.dob).toLocaleDateString() : "Not provided"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
