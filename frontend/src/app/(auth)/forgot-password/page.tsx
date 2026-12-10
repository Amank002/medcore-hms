"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  HeartPulse,
  Mail,
  ArrowLeft,
  Send,
  CheckCircle2,
  LockKeyhole,
} from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(false);

    // Connect this form to your backend password-reset API.
    // This frontend-only version does not send an email.
    setSubmitted(true);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-12 dark:bg-slate-950">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link
          href="/login"
          className="mb-10 flex items-center justify-center gap-3"
        >
          <div className="flex size-12 items-center justify-center rounded-xl bg-blue-600 text-white">
            <HeartPulse size={27} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              MedCore
            </h1>
            <p className="text-xs text-slate-500">Hospital Management System</p>
          </div>
        </Link>

        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-9">
          {!submitted ? (
            <>
              <div className="mb-6 flex size-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                <LockKeyhole size={27} />
              </div>

              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Forgot password?
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                Enter your registered email address to request instructions for
                resetting your password.
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="admin@medcore.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full rounded-xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <Send size={17} />
                  Request Password Reset
                </button>
              </form>
            </>
          ) : (
            <div className="py-4 text-center">
              <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full bg-green-50 text-green-600 dark:bg-green-500/10">
                <CheckCircle2 size={29} />
              </div>

              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Request received
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                Your password reset request has been prepared for{" "}
                <span className="font-medium text-slate-800 dark:text-white">
                  {email}
                </span>
                . Email delivery will work once the backend reset API is
                connected.
              </p>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                Try another email
              </button>
            </div>
          )}

          <div className="mt-7 border-t border-slate-100 pt-6 text-center dark:border-slate-800">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
            >
              <ArrowLeft size={16} />
              Back to Login
            </Link>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} MedCore HMS. All rights reserved.
        </p>
      </div>
    </main>
  );
}
