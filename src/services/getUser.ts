import axios from "axios";

const getUser = async () => {
    const res = await axios.get(`http://localhost:3000/api/user/profile`, {
        withCredentials: true
    });
    return res.data;
}

export default getUser;