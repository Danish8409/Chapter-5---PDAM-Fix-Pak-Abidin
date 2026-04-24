"use client";
import Link from "next/link";
import { BASE_API_URL } from "@/global";
import { storeCookie } from "@/lib/client-cookies";
import axios from "axios";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { ToastContainer, toast } from "react-toastify";

type responseLogin = {
  success: boolean
  message: string
  token: string
  role: string
}

const LoginPage = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const router = useRouter();

  const handleSubmit = async (e: FormEvent) => {
    try {
      e.preventDefault();
      const url = `${BASE_API_URL}/auth`;
      const payload = JSON.stringify({ username: email, password });
      const response = await axios.post(url, payload, {
        headers: {
          "Content-Type": "application/json",
          "app-key": "795238084a0e12953ea6b23023a64702fd224e77"
        },
      });
      const data: responseLogin = response.data;
      if (data.success == true) {
        toast(data.message, {
          hideProgressBar: true,
          containerId: `toastLogin`,
          type: "success",
          autoClose: 2000,
        });
        storeCookie("token", data.token);
        storeCookie("role", data.role);
        const role = data.role;
        
        if (role === `CUSTOMER`)
          setTimeout(() => router.replace(`/customer/dashboard`), 1000);
      } else {
        toast("Anda bukan Customer", {
          hideProgressBar: true,
          containerId: `toastLogin`,
          type: "success",
          autoClose: 2000,
        });
      }
    } catch (error) {
      console.log(error);
      toast(`Something wrong`, {
        hideProgressBar: true,
        containerId: `toastLogin`,
        type: "error",
      });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <ToastContainer containerId={`toastLogin`} />
      <div className="w-3/6 p-8 bg-white rounded shadow-md">
        <h1 className="text-2xl font-bold mb-4 text-black">Customer Login</h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2" htmlFor="password">
              Username
            </label>
            <input
              className="w-full p-2 border border-gray-300 rounded text-black"
              type="text"
              id="text"
              name="text"
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2" htmlFor="password">
              Password
            </label>
            <input
              className="w-full p-2 border border-gray-300 rounded text-black"
              type="password"
              id="password"
              name="password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button
            className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
            type="submit"
          >
            Login
          </button>
          <p className="text-black">
            Don't have an account?{" "}
            <Link className="text-blue-500 hover:underline" href={"/customer/register"}>
              Register here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};
export default LoginPage;