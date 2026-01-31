"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { db } from "@/lib/instantdb";
import { AuthForm } from "@/components/auth/AuthForm";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function HomePage() {
  const router = useRouter();
  const { isLoading, user, error } = db.useAuth();
  const [sentEmail, setSentEmail] = useState(false);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifyError, setVerifyError] = useState("");

  // Redirect to dashboard if already logged in
  useEffect(() => {
    if (user) {
      router.push("/dashboard");
    }
  }, [user, router]);

  const handleSignIn = (emailAddress: string) => {
    setEmail(emailAddress);
    db.auth.sendMagicCode({ email: emailAddress }).catch((err) => {
      console.error("Error sending magic code:", err);
    });
    setSentEmail(true);
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setVerifyError("");
    setIsVerifying(true);

    try {
      await db.auth.signInWithMagicCode({ email, code });
      // Auth state will update automatically and redirect via useEffect
    } catch (err: any) {
      console.error("Error verifying code:", err);
      setVerifyError(err.message || "Invalid code. Please try again.");
      setIsVerifying(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Campaign Tracker
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Track and analyze your music campaign performance in one place
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-left max-w-2xl mx-auto">
              <div className="flex items-start">
                <svg
                  className="w-6 h-6 text-blue-600 mr-2 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Track Performance
                  </h3>
                  <p className="text-gray-600">
                    Monitor views, engagement, and reach
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <svg
                  className="w-6 h-6 text-blue-600 mr-2 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Analyze Campaigns
                  </h3>
                  <p className="text-gray-600">
                    Get insights on engagement rates
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Auth Card */}
          <div className="bg-white rounded-xl shadow-xl p-8 max-w-md mx-auto">
            {!sentEmail ? (
              <>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                  Get Started
                </h2>
                <AuthForm onSubmit={handleSignIn} isLoading={isLoading} />
                {error && (
                  <p className="mt-4 text-sm text-red-600 text-center">
                    {error.message}
                  </p>
                )}
              </>
            ) : (
              <div className="py-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 19v-8.93a2 2 0 01.89-1.664l7-4.666a2 2 0 012.22 0l7 4.666A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-1.14.76a2 2 0 01-2.22 0l-1.14-.76"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">
                  Check your email
                </h3>
                <p className="text-gray-600 text-center mb-6">
                  We sent a verification code to <strong>{email}</strong>
                </p>

                <form onSubmit={handleVerifyCode} className="space-y-4">
                  <Input
                    type="text"
                    label="Verification Code"
                    placeholder="Enter 6-digit code"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    error={verifyError}
                    disabled={isVerifying}
                    required
                    maxLength={6}
                    className="text-center text-2xl tracking-widest"
                  />
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={isVerifying || code.length !== 6}
                  >
                    {isVerifying ? "Verifying..." : "Verify Code"}
                  </Button>
                </form>

                <button
                  onClick={() => {
                    setSentEmail(false);
                    setCode("");
                    setVerifyError("");
                  }}
                  className="mt-4 text-blue-600 hover:text-blue-700 font-medium w-full text-center"
                >
                  Try another email
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
