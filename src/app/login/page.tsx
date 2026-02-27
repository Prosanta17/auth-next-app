"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

const SignupPage: React.FC = () => {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });
  const [buttonDisabled, setButtonDisabled] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();

  const onLogin = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/users/login", user);
      console.log("Login response:", response);
      toast.success("Login successful!");
      router.push("/profile");
    } catch (error: any) {
      console.error("Login error:", error.response?.data || error.message);
      toast.error(error.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user.email.length > 0 && user.password.length > 0) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);

  return (
    <div className="flex flex-col items-start justify-center min-h-screen mx-auto max-w-1/2 py-2">
      <h1 className="text-4xl font-bold mb-4">
        {loading ? "Logging in..." : "Login"}
      </h1>
      <label className="mb-2">Email</label>
      <input
        type="text"
        value={user.email}
        onChange={(e) => setUser({ ...user, email: e.target.value })}
        className="border border-gray-300 rounded-md p-2 mb-4 w-full"
        placeholder="Enter email"
      />
      <label className="mb-2">Password</label>
      <input
        type="password"
        value={user.password}
        onChange={(e) => setUser({ ...user, password: e.target.value })}
        className="border border-gray-300 rounded-md p-2 mb-2 w-full"
        placeholder="Enter password"
      />
      <p className="mb-4 text-sm">
        Have you forgotten your password?{" "}
        <Link href="/forgotpassword" className="text-blue-500 hover:underline">
          Reset it here
        </Link>
      </p>
      <button
        onClick={onLogin}
        disabled={buttonDisabled}
        className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 cursor-pointer disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        Login
      </button>
      <Toaster />
      <p className="mt-4">
        Already have an account?{" "}
        <Link href="/signup" className="text-blue-500 hover:underline">
          Signup here
        </Link>
      </p>
    </div>
  );
};

export default SignupPage;
