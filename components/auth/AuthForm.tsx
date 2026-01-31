"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

interface AuthFormProps {
  onSubmit: (email: string) => void;
  isLoading?: boolean;
}

export function AuthForm({ onSubmit, isLoading }: AuthFormProps) {
  const [mode, setMode] = useState<"signin" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic email validation
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setError("");
    onSubmit(email);
  };

  return (
    <div className="space-y-6">
      {/* Mode Toggle */}
      <div className="flex gap-2 p-1 bg-gray-100 rounded-lg">
        <button
          type="button"
          onClick={() => {
            setMode("signup");
            setError("");
            setEmail("");
          }}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            mode === "signup"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Sign Up
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("signin");
            setError("");
            setEmail("");
          }}
          className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
            mode === "signin"
              ? "bg-white text-gray-900 shadow-sm"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Sign In
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          type="email"
          label="Email Address"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={error}
          disabled={isLoading}
          required
        />
        <Button
          type="submit"
          className="w-full"
          disabled={isLoading}
        >
          {isLoading
            ? "Sending..."
            : mode === "signup"
            ? "Create Account"
            : "Sign In"}
        </Button>
        <p className="text-sm text-gray-500 text-center">
          {mode === "signup"
            ? "We'll send you a verification code to create your account"
            : "We'll send you a verification code to sign in"}
        </p>
      </form>
    </div>
  );
}
