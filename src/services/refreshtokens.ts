import api from "./axios";

const refreshAccessToken = async () =>{
    const res = await api.post("http://localhost:3000/api/user/auth/refreshToken", {}, {
        withCredentials: true
    })
    return res;
}

export default refreshAccessToken;