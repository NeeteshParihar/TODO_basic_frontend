import React from "react";
import { Pencil } from "lucide-react";

interface DisplayProfileProps {
  user: any;
  loading: boolean;
  error: string | null;
  setToggleEdit: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function DisplayProfile({
  user,
  loading,
  error,
  setToggleEdit,
}: DisplayProfileProps) {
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
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gray-900 flex items-center justify-center text-white text-2xl font-bold">
            {user.username?.[0]?.toUpperCase() || "U"}
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">{user.username}</h2>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
        </div>
        <button
          onClick={() => setToggleEdit((prev) => !prev)}
          className="p-2 text-gray-400 hover:text-black hover:bg-gray-100 rounded-full transition-colors"
          title="Edit profile"
        >
          <Pencil size={20} />
        </button>
      </div>
    </div>
  );
}
