"use client";

import { FormEvent, useState } from "react";

const API_URL = "http://127.0.0.1:8000";

export default function Home() {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setMessage("");

    const endpoint = isRegistering
      ? `${API_URL}/auth/register`
      : `${API_URL}/auth/login`;

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(
          data.detail || data.message || "Something went wrong."
        );
        return;
      }

      if (isRegistering) {
        setMessage("Account created successfully. You can now sign in.");
        setIsRegistering(false);
        setPassword("");
      } else {
        localStorage.setItem("token", data.token);
        setLoggedIn(true);
        setMessage("");
      }
    } catch {
      setMessage(
        "Unable to connect to the server. Make sure FastAPI is running."
      );
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setLoggedIn(false);
    setEmail("");
    setPassword("");
    setMessage("");
  }

  if (loggedIn) {
    return (
      <main className="min-h-screen bg-[#0c0b0f] px-6 text-white">
        <div className="flex min-h-screen items-center justify-center">
          <div className="w-full max-w-md rounded-2xl border border-[#2b2731] bg-[#151319] p-8 shadow-2xl">

            <div className="mb-7 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-[#9074bd]" />

              <span className="text-sm text-gray-400">
                Session active
              </span>
            </div>

            <p className="mb-2 text-sm text-gray-500">
              Signed in as
            </p>

            <h1 className="mb-8 break-all text-xl font-medium">
              {email}
            </h1>

            <button
              onClick={handleLogout}
              className="w-full rounded-xl border border-[#3a3442] bg-[#1b1820] px-4 py-3 text-sm font-medium text-gray-200 transition duration-200 hover:bg-[#24202a] active:scale-[0.98]"
            >
              Sign out
            </button>

          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0c0b0f] px-6 text-white">

      <div className="flex min-h-screen items-center justify-center">

        <div className="w-full max-w-[430px]">

          {/* Logo */}

          <div className="mb-8 flex items-center justify-center gap-3">

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#72599c]">

              <div className="grid grid-cols-2 gap-1">

                <div className="h-3 w-3 rounded-[3px] bg-white" />
                <div className="h-3 w-3 rounded-[3px] bg-white/60" />
                <div className="h-3 w-3 rounded-[3px] bg-white/60" />
                <div className="h-3 w-3 rounded-[3px] bg-white" />

              </div>

            </div>

            <span className="text-lg font-semibold tracking-tight">
              YourApp
            </span>

          </div>


          {/* Login Card */}

          <div
            key={isRegistering ? "register" : "login"}
            className="rounded-2xl border border-[#2b2731] bg-[#151319] shadow-2xl"
          >

            {/* Header */}

            <div className="border-b border-[#29252f] px-8 py-8">

              <p className="mb-3 text-xs font-medium uppercase tracking-[0.14em] text-[#8c789f]">
                {isRegistering
                  ? "Create account"
                  : "Authentication"}
              </p>

              <h1 className="text-3xl font-semibold tracking-tight">
                {isRegistering
                  ? "Create your account"
                  : "Welcome back"}
              </h1>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                {isRegistering
                  ? "Create an account to get started."
                  : "Please enter your details to continue."}
              </p>

            </div>


            {/* Form */}

            <form
              onSubmit={handleSubmit}
              className="space-y-5 px-8 py-8"
            >

              {/* Email */}

              <div>

                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Email address
                </label>

                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  placeholder="you@example.com"
                  className="h-12 w-full rounded-xl border border-[#302c35] bg-[#0f0e12] px-4 text-sm text-white outline-none placeholder:text-gray-600 transition duration-200 focus:border-[#705b91] focus:ring-2 focus:ring-[#72599c]/10"
                />

              </div>


              {/* Password */}

              <div>

                <div className="mb-2 flex items-center justify-between">

                  <label className="text-sm font-medium text-gray-300">
                    Password
                  </label>

                  {!isRegistering && (
                    <button
                      type="button"
                      className="text-xs text-[#9279b5] transition hover:text-[#b09aca]"
                    >
                      Forgot password?
                    </button>
                  )}

                </div>

                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  placeholder="••••••••"
                  className="h-12 w-full rounded-xl border border-[#302c35] bg-[#0f0e12] px-4 text-sm text-white outline-none placeholder:text-gray-600 transition duration-200 focus:border-[#705b91] focus:ring-2 focus:ring-[#72599c]/10"
                />

              </div>


              {/* Remember me */}

              {!isRegistering && (
                <div className="flex items-center gap-2 pt-1">

                  <input
                    id="remember"
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-700 bg-[#151319] accent-[#72599c]"
                  />

                  <label
                    htmlFor="remember"
                    className="text-sm text-gray-500"
                  >
                    Remember me
                  </label>

                </div>
              )}


              {/* Submit */}

              <button
                type="submit"
                disabled={loading}
                className="h-12 w-full rounded-xl bg-[#72599c] px-4 text-sm font-medium text-white shadow-lg shadow-[#72599c]/10 transition duration-200 hover:bg-[#7e65aa] hover:shadow-xl hover:shadow-[#72599c]/10 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading
                  ? "Please wait..."
                  : isRegistering
                    ? "Create account"
                    : "Sign in"}
              </button>


              {/* Message */}

              {message && (
                <div className="rounded-xl border border-[#302c35] bg-[#100f13] px-4 py-3 text-sm leading-5 text-gray-400">
                  {message}
                </div>
              )}

            </form>


            {/* Bottom */}

            <div className="border-t border-[#29252f] px-8 py-6 text-center">

              <span className="text-sm text-gray-500">
                {isRegistering
                  ? "Already have an account? "
                  : "Don't have an account? "}
              </span>

              <button
                type="button"
                onClick={() => {
                  setIsRegistering(!isRegistering);
                  setMessage("");
                }}
                className="text-sm font-medium text-[#9279b5] transition hover:text-[#b09aca]"
              >
                {isRegistering
                  ? "Sign in"
                  : "Sign up"}
              </button>

            </div>

          </div>


          {/* Footer */}

          <div className="mt-6 flex items-center justify-center gap-2">

            <div className="h-1.5 w-1.5 rounded-full bg-[#6e8f7d]" />

            <span className="text-xs text-gray-600">
              Secure authentication
            </span>

          </div>

        </div>

      </div>

    </main>
  );
}