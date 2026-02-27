"use client";
import React, { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

const ResetPasswordPage: React.FC = () => {
  const [password, setPassword] = useState("");
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token")
    ? decodeURIComponent(searchParams.get("token") as string)
    : "";

  const handleReset = async () => {
    try {
      const response = await axios.post("/api/users/resetpassword", {
        token,
        password,
      });
      toast.success(response.data.message);
      router.push("/login");
    } catch (error: any) {
      console.error("Reset password error:", error.message);
      toast.error(error.response?.data?.error || "Failed to reset password");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Reset Password</h1>
      <form
        className="bg-white p-6 rounded shadow-md w-full max-w-sm"
        onSubmit={(e) => {
          e.preventDefault();
          handleReset();
        }}
      >
        <div className="mb-4">
          <label htmlFor="password" className="block text-gray-700 mb-2">
            New Password
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-300"
            placeholder="Enter your new password"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition duration-200"
        >
          Reset Password
        </button>
      </form>
    </div>
  );
};
export default ResetPasswordPage;
