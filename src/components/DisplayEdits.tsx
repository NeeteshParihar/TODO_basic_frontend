import type { EditableFieldType } from "../pages/Profile";
import ProfileEdit from "./ProfileEdit";
import { useNavigate } from "react-router";

interface DisplayEditsProps {
  editableField: EditableFieldType;
} 

export default function DisplayEdits({ editableField}: DisplayEditsProps) {
  const navigate = useNavigate();

  if (editableField === null) return null;

  if (editableField === "password") {
    return (
      <div className="w-full max-w-sm mt-4 p-6 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col items-center gap-4">
        <p className="text-sm text-gray-600 text-center">
          For security reasons, resetting your password requires email verification.
        </p>
        <button 
          onClick={() => navigate("/recover")}
          className="w-full py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
        > 
          Reset Password 
        </button>
      </div>
    );   
  }

  if (editableField === "personalData") {
    return <ProfileEdit />;
  }

  return null;
}
