"use client"
import { BASE_API_URL } from "@/global";
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation"
import { use, useState } from "react"
import { toast, ToastContainer } from "react-toastify";


type responseRegister = {
  success: boolean;
  message: string;
  token?: string;
  role?: string;
}

const RegisterPage = () => {
  const [username, setUsername] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = `${BASE_API_URL}/admins`
    const payload = JSON.stringify({ username, name, phone, password }) 
    try {
      const response = await axios.post(url, payload, {
        headers: {
          "Content-Type": "application/json",
          "app-key": "17a24ca5129ed12cb206d8fa9e4ddd55b41c3252"
        }
      });
      const data = response.data as responseRegister;
      if (data.success == true) {
        toast(data.message, { hideProgressBar: true, containerId: `toastLogin`, type: "success", autoClose: 2000 })
        setTimeout(() => router.replace(`/admin/login`), 1000)
      } 
      else toast(data.message, { hideProgressBar: true, containerId: `toastLogin`, type: "warning" })

    } catch (error) {
      toast(`Something Nigga`, { hideProgressBar: true, containerId: `toastLogin`, type: "error" })
      console.log(error);
    }

  };

    return (
      <div className="flex items-center justify-center h-screen bg-gray-200">
        <ToastContainer containerId={`toastLogin`} />
        <div className=" w-96 p-12 bg-white rounded-3xl shadow-md">
          <h1 className="text-3xl font-bold mb-8 text-center text-black">Admin Register</h1>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <div className="text-gray-700 text-sm font-bold mb-2">
                Username
              </div>
              <input
                className="border rounded w-full py-2 px-3 text-gray-700"
                onChange={(e)=>setUsername(e.target.value)}
                id="username"
                type="text"
                placeholder="Enter your username"
              />
            </div>
            <div className="mb-3">
              <div className="text-gray-700 text-sm font-bold mb-2">
                Name
              </div>
              <input
                className="border rounded w-full py-2 px-3 text-gray-700"
                onChange={(e)=>setName(e.target.value)}
                id="name"
                type="text"
                placeholder="Enter your name"
              />
            </div>
            <div className="mb-3">
              <div className="text-gray-700 text-sm font-bold mb-2">
                Phone
              </div>
              <input
                className="border rounded w-full py-2 px-3 text-gray-700"
                onChange={(e)=>setPhone(e.target.value)}
                id="phone"
                type="text"
                placeholder="Enter your phone number"
              />
            </div>
            <div className="mb-5">
              <div className="text-gray-700 text-sm font-bold mb-2">
                Password
              </div>
              <input
                className="border rounded w-full py-2 px-3 text-gray-700 mb-3"
                onChange={(e)=>setPassword(e.target.value)}
                id="password"
                type="password"
                placeholder="Enter your password"
              />
            </div>
            <div className="flex items-center justify-center">
              <button
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-28 rounded"
                type="submit"
              >
                Register
              </button>
            </div>
          </form>
        </div>
      </div>
    )
  }

  export default RegisterPage;