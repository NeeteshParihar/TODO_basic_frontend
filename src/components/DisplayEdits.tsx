import type { EditableFieldType } from "../pages/Profile";
import ProfileEdit from "./ProfileEdit";

interface DisplayEditsProps {
  editableField: EditableFieldType;
  user: any;
  setUser: React.Dispatch<React.SetStateAction<any>>;
}

export default function DisplayEdits({ editableField, user, setUser }: DisplayEditsProps) {

  if (editableField === null) return null;

  if (editableField === "password") {
    return (
      <div>
        Password edit component
      </div>
    );   
  }

  if (editableField === "personalData") {
    return <ProfileEdit user={user} setUser={setUser} />;
  }

  return null;
}
