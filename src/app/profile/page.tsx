"use client";
import React, { useEffect } from "react";
import axios from "axios";
import Link from "next/link";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";

const ProfilePage: React.FC = () => {
  const [userData, setUserData] = React.useState<any>(null);
  const router = useRouter();
  const logout = async () => {
    try {
      const response = await axios.get("/api/users/logout");
      console.log("Logout response:", response);
      toast.success("Logout successful!");
      router.push("/login");
    } catch (error: any) {
      console.error("Logout failed:", error.message);
      toast.error("Logout failed", error.message);
    }
  };
  const getUserData = async () => {
    try {
      const response = await axios.get("/api/users/me");
      console.log("User data:", response.data);
      setUserData(response.data.user._id);
    } catch (error: any) {
      console.error("Failed to fetch user data:", error.message);
      toast.error("Failed to fetch user data", error.message);
    }
  };
  useEffect(() => {
    getUserData();
  }, []);

  return (
    <>
      <div>This is Profile Page</div>
      <div>
        User ID:{" "}
        {userData === "nothing" ? (
          "Nothing"
        ) : (
          <Link href={`/profile/${userData}`}>{userData}</Link>
        )}
      </div>
      <button
        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        onClick={logout}
      >
        Logout
      </button>
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        onClick={getUserData}
      >
        Get User Data
      </button>
      <Toaster />
    </>
  );
};

export default ProfilePage;
