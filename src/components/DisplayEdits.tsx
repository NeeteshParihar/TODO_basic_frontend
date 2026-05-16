import { useState } from "react";
import type { EditableFieldType } from "../pages/Profile";

interface DisplayEditsProps {
  editableField: EditableFieldType;
  user: any;
}

export default function DisplayEdits({ editableField, user }: DisplayEditsProps) {
  // Password states
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Personal data states
  const [username, setUsername] = useState(user?.username || "");
  const [dob, setDob] = useState(user?.dob ? new Date(user.dob).toISOString().split("T")[0] : "");

  if (editableField === null) return null;

  if (editableField === "password") {
    return (
      <div className="w-full max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100 mt-4 transition-all animate-in fade-in slide-in-from-top-4 duration-300">
        <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-2">Change Password</h3>
        <form className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-gray-700">Current Password</label>
            <input 
              type="password" 
              value={oldPassword} 
              onChange={(e) => setOldPassword(e.target.value)} 
              className="border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all" 
              placeholder="••••••••"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-gray-700">New Password</label>
            <input 
              type="password" 
              value={newPassword} 
              onChange={(e) => setNewPassword(e.target.value)} 
              className="border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all" 
              placeholder="••••••••"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-gray-700">Confirm Password</label>
            <input 
              type="password" 
              value={confirmPassword} 
              onChange={(e) => setConfirmPassword(e.target.value)} 
              className="border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all" 
              placeholder="••••••••"
            />
          </div>
          <div className="mt-4 flex justify-end">
            <button 
              type="button" 
              className="bg-black text-white px-6 py-2.5 rounded-lg font-semibold shadow-md hover:bg-gray-800 hover:shadow-lg transition-all"
            >
              Update Password
            </button>
          </div>
        </form>
      </div>
    );
  }

  if (editableField === "personalData") {
    return (
      <div className="w-full max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100 mt-4 transition-all animate-in fade-in slide-in-from-top-4 duration-300">
        <h3 className="text-xl font-bold text-gray-900 mb-6 border-b pb-2">Edit Profile Details</h3>
        <form className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-gray-700 flex justify-between items-center">
              Avatar Image
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded border border-gray-200">Disabled</span>
            </label>
            <input 
              type="file" 
              disabled 
              className="border border-gray-300 rounded-lg px-4 py-2 outline-none bg-gray-50 text-gray-400 cursor-not-allowed border-dashed file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gray-200 file:text-gray-600" 
            />
          </div>
          
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-gray-700">Username</label>
            <input 
              type="text" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              className="border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all" 
            />
          </div>
          
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-gray-700">Date of Birth</label>
            <input 
              type="date" 
              value={dob} 
              onChange={(e) => setDob(e.target.value)} 
              className="border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all" 
            />
          </div>
          
          <div className="mt-4 flex justify-end">
            <button 
              type="button" 
              className="bg-black text-white px-6 py-2.5 rounded-lg font-semibold shadow-md hover:bg-gray-800 hover:shadow-lg transition-all"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    );
  }

  return null;
}
