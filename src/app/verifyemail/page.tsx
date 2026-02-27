"use client";

import axios from "axios";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

export default function VerifyEmailPage() {
  const [token, setToken] = useState<string>("");
  const [verified, setVerified] = useState<string>("");
  const [error, setError] = useState<string>("");

  const verifyEmail = async () => {
    try {
      const response = await axios.post("/api/users/verifyemail", { token });
      setVerified(response.data.message);
      setError("");
    } catch (err: any) {
      setError(err.response?.data?.error || "Verification failed");
      setVerified("");
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tokenFromUrl = params.get("token");

    if (tokenFromUrl) {
      setToken(decodeURIComponent(tokenFromUrl));
    }
  }, []);

  useEffect(() => {
    if (token.length > 0) {
      verifyEmail();
    }
  }, [token]);

  return (
    <div className="flex flex-col items-start justify-center min-h-screen mx-auto max-w-1/2 py-2">
      <h1 className="text-4xl font-bold mb-4">Email Verification</h1>
      <h2 className="text-lg mb-4">
        {token ? `Verifying token: ${token}` : "No token found"}
      </h2>
      {verified && <p className="text-green-500">{verified}</p>}
      {error && <p className="text-red-500">{error}</p>}
      <Link href="/login" className="text-blue-500 mt-4">
        Go to Login
      </Link>
    </div>
  );
}
