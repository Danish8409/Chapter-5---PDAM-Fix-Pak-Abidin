import { APP_KEY, BASE_API_URL } from "@/global"
import { getCookie } from "@/lib/client-cookies"
import { getServerCookie } from "@/lib/server-cookie"
import { Data } from "@/types/getMe"
import axios from "axios"
type ResponseData = {
    status: boolean
    message: string
    data?: Data
}


const GetMeApi = async (): Promise<ResponseData> => {
    try {
        const token = await getServerCookie("token")
        console.log(token);
        const response = await axios.get(`${BASE_API_URL}/customers/me`, {
            headers: {
                "Content-Type": "application/json",
                'app-key' : APP_KEY,
                'authorization' : `Bearer ${token}`
            },
        });
        const data = response.data;
        return {
            status: true,
            message: "User data fetched successfully",
            data: data.data
        }; 
     } catch(error) {
        console.error("Error fetching user data:", error);
            return {
                status: false,
                message: "Failed to fetch user data"
        };
    }
        }
export default GetMeApi;