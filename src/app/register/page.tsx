"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { User, Phone, Lock, Eye, EyeOff, Loader2 } from "lucide-react";
import NavBar from "./NavBar";
import Footer from "@/app/components/Footer";
import { authApi } from "@/lib/api/auth";
import { toast } from "@/hooks/use-toast";

export default function SignupPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePasswordConfirmation = (value: string) => {
    setConfirmPassword(value);
    if (value.trim() !== password) {
      setError("Passwords do not match");
    } else {
      setError("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (password !== confirmPassword) {
      toast({
        title: "Password Error",
        description: "Passwords do not match!",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append("fullName", fullName);
    formData.append("phoneNumber", phoneNumber);
    formData.append("password", password);

    try {
      await authApi.register(formData);

      toast({
        title: "Registration Successful!",
        description: "Redirecting to login page...",
        variant: "default",
      });

      setLoading(false);
      router.push("/login");
    } catch (error: any) {
      setLoading(false);
      toast({
        title: "Registration Failed",
        description: error.response?.data?.message || "Something went wrong.",
        variant: "destructive",
      });
    }
  };

  return (
    <>
      <NavBar />

      <div className="flex justify-center items-center min-h-screen bg-gray-50">
        <div className="bg-white shadow-lg rounded-2xl p-8 w-96">
          <h1 className="text-2xl font-semibold text-center mb-2">
            Are you new to this?
          </h1>
          <p className="text-center text-gray-600 mb-6">
            Are you new to the platform? Please register here
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Full Name */}
            <div className="relative">
              <User className="absolute top-3 left-3 text-gray-500 w-5 h-5" />
              <input
                type="text"
                placeholder="Full Name"
                className="w-full border rounded-lg pl-10 pr-3 py-2"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            {/* Phone Number */}
            <div className="relative">
              <Phone className="absolute top-3 left-3 text-gray-500 w-5 h-5" />
              <input
                type="tel"
                placeholder="+251 9XXXXXXXX"
                className="w-full border rounded-lg pl-10 pr-3 py-2"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                required
              />
            </div>

            {/* Password */}
            <div className="relative">
              <Lock className="absolute top-3 left-3 text-gray-500 w-5 h-5" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full border rounded-lg pl-10 pr-10 py-2"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-3 right-3"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <Lock className="absolute top-3 left-3 text-gray-500 w-5 h-5" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                className="w-full border rounded-lg pl-10 pr-10 py-2"
                value={confirmPassword}
                onChange={(e) => handlePasswordConfirmation(e.target.value)}
                required
              />
              {error && <p className="text-red-700 text-sm">{error}</p>}
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute top-3 right-3"
              >
                {showConfirmPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>

            {/* Signup Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2"
            >
              {loading && <Loader2 className="animate-spin w-4 h-4" />}
              {loading ? "Signing Up..." : "Signup"}
            </button>
          </form>

          <p className="text-sm text-center mt-4">
            Already have an account?{" "}
            <a href="/login" className="text-orange-500 hover:underline">
              Login
            </a>
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}
