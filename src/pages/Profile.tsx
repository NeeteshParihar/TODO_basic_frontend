import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../Features/store";
import DisplayProfile from "../components/DisplayProfile";
import ProfileManager from "../components/ProfileManager";
import DisplayEdits from "../components/DisplayEdits";
import getUser from "../services/getUser";

import { useDispatch } from "react-redux";
import { loginSuccess } from "../Features/loginSlice";

export type EditableFieldType = "password" | "personalData" | null;

export default function Profile() {

  const dispatch = useDispatch();

  const authUser = useSelector((state: RootState) => state.auth.user);
  const [user, setUser] = useState(authUser);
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
          const fetchedUser = res?.data?.user;
          setUser(fetchedUser);
          setLoading(false);
          dispatch(loginSuccess({user: fetchedUser}));
        })
        .catch((err) => {
          setError(err?.response?.data?.message || err.message || "Failed to fetch profile");
          setLoading(false);
        });
    }
  }, []);

  useEffect(() => {
    if (toggleEdit) {
      setEditableField("personalData");
    } else {
      setEditableField(null);
    }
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
          <DisplayEdits editableField={editableField} user={user} setUser={setUser} />
        </div>
      </div>
    </div>
  );
}
