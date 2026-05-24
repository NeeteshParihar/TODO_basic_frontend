import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { loginSuccess, logout } from "../Features/loginSlice"
import { refreshAccessToken } from "../services/user"

const useTokenRefresh = () => {

    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();
    useEffect(() => {
        const tokenRefresh = async () => {
            setLoading(true);
            try {
                // If this succeeds, the user is authenticated (e.g. cookie was valid)
                await refreshAccessToken();               
                // You can pass the user object if refreshAccessToken returns it, 
                // or just trigger loginSuccess to mark isAuthenticated = true
                dispatch(loginSuccess({ user: null }));
                console.log("Token refreshed successfully");
            } catch (err) {
                dispatch(logout());   
                console.log("Token refresh failed");       
            } finally {
                setLoading(false);
            }
        }
        tokenRefresh();
        
    }, []);

    return loading;

}

export default useTokenRefresh;