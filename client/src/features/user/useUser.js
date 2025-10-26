import { useSelector } from "react-redux"
import { jwtDecode } from "jwt-decode"

const useUser = () => {
    const token = useSelector((state) => state.user.token)
    let obj = null;
    if (token) {
        try {
            obj = jwtDecode(token);
        } catch (e) {
            console.error("Error decoding token:", e);
        }
    }
    const _id = obj?._id
    const userCode = obj?.userCode;
    const userName = obj?.userName;
    const email = obj?.email;
    const phone = obj?.phone;
    const roles = obj?.roles;
    const basket1 = obj?.basket;
    return { _id, userCode, userName, email, phone, roles, basket1, isLoggedIn: !!token };
}

export default useUser;