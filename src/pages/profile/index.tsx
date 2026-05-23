import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../Features/store";
import { loginSuccess } from "../../Features/loginSlice";
import { getUser } from "../../services/user";
import { getApiError } from "../../utils/apiError";
import DisplayProfile from "./DisplayProfile";
import ProfileManager from "./ProfileManager";
import DisplayEdits from "./DisplayEdits";

export type EditableFieldType = "password" | "personalData" | null;

export default function Profile() {

  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [toggleEdit, setToggleEdit] = useState<boolean>(false);
  const [editableField, setEditableField] = useState<EditableFieldType>(null);

  useEffect(() => {
    if (!user) {
      setLoading(true);
      setError(null);
      getUser()
        .then((res) => {
          dispatch(loginSuccess({ user: res?.data?.user }));
        })
        .catch((err) => {
          setError(getApiError(err, "Failed to fetch profile"));
        })
        .finally(() => setLoading(false));
    }
  }, []);

  useEffect(() => {
    setEditableField(toggleEdit ? "personalData" : null);
  }, [toggleEdit]);

  return (
    <div className="min-h-screen py-12 px-2 sm:px-6 lg:px-8 flex flex-col items-center gap-6 overflow-x-hidden">
      
      <DisplayProfile user={user} loading={loading} error={error} setToggleEdit={setToggleEdit} />

      <div
        className={`w-full grid transition-all duration-500 ease-in-out ${
          toggleEdit
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden min-h-0 w-full flex flex-col items-center gap-2">
          <ProfileManager
            setToggleEdit={setToggleEdit}
            setEditableField={setEditableField}
            editableField={editableField}
          />
          <DisplayEdits editableField={editableField} />
        </div>
      </div>
    </div>
  );
}
