import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../Features/store";
import DisplayProfile from "../components/DisplayProfile";
import getUser from "../services/getUser";

export default function Profile() {

  const authUser = useSelector((state: RootState) => state.auth.user);
  const [user, setUser] = useState(authUser);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  console.log("inside the profile page");
  console.log(user);

  useEffect(() => {
    if (!user) {
      setLoading(true);
      setError(null);
      getUser()
        .then((res) => {
          // Handle various response structures (e.g. res.data.user, res.user, or res)
          const fetchedUser = res?.data?.data?.user;
          setUser(fetchedUser);
          setLoading(false);
        })
        .catch((err) => {
          setError(err?.response?.data?.message || err.message || "Failed to fetch profile");
          setLoading(false);
        });
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex items-start justify-center">
      <DisplayProfile user={user} loading={loading} error={error} />
    </div>
  );
}
