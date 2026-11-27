"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Check, Eye, EyeOff, Info, Lock, Mail, ShieldCheck } from "lucide-react";

const field =
  "flex h-12 items-center gap-2.5 rounded-xl border border-line bg-white px-3.5 focus-within:border-forest focus-within:ring-2 focus-within:ring-forest/15";

export function SignInForm({ storeUrl }: { storeUrl: string }) {
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // The staff auth API is still being built, so the form validates and stops here.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNotice("Staff sign-in isn't connected yet. The admin API is still in development.");
  };

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-[400px] flex-col gap-[22px]" noValidate={false}>
      <div className="flex flex-col gap-2">
        <h2 className="text-[28px] font-bold tracking-[-0.02em]">Sign in</h2>
        <span className="text-[14.5px] text-muted">Use your Chuan Hong Seng staff account.</span>
      </div>

      <label className="flex flex-col gap-2">
        <span className="text-[13.5px] font-semibold">Work email</span>
        <span className={field}>
          <Mail className="h-[17px] w-[17px] shrink-0 text-muted" strokeWidth={2} aria-hidden />
          <input
            type="email"
            name="email"
            required
            autoComplete="username"
            placeholder="name@chuangrp.com"
            className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted"
          />
        </span>
      </label>

      <div className="flex flex-col gap-2">
        <span className="flex items-baseline justify-between">
          <label htmlFor="password" className="text-[13.5px] font-semibold">
            Password
          </label>
          <Link href="/forgot-password" className="text-[13px] font-semibold text-forest hover:underline">
            Forgot password?
          </Link>
        </span>
        <span className={field}>
          <Lock className="h-[17px] w-[17px] shrink-0 text-muted" strokeWidth={2} aria-hidden />
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            name="password"
            required
            autoComplete="current-password"
            placeholder="Enter your password"
            className="min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="-mr-1.5 flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-surface hover:text-ink"
          >
            {showPassword ? (
              <EyeOff className="h-[17px] w-[17px]" strokeWidth={2} aria-hidden />
            ) : (
              <Eye className="h-[17px] w-[17px]" strokeWidth={2} aria-hidden />
            )}
          </button>
        </span>
      </div>

      <label className="flex cursor-pointer items-center gap-2.5 text-sm text-ink-soft">
        <input type="checkbox" name="remember" defaultChecked className="peer sr-only" />
        <span className="flex h-[18px] w-[18px] items-center justify-center rounded-[5px] border border-line bg-white text-transparent peer-checked:border-forest peer-checked:bg-forest peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-forest/30">
          <Check className="h-[13px] w-[13px]" strokeWidth={3} aria-hidden />
        </span>
        Keep me signed in on this computer
      </label>

      <button
        type="submit"
        className="press h-[50px] rounded-xl bg-forest text-[15.5px] font-semibold text-white shadow-[0_10px_24px_rgba(31,92,70,.25)] hover:bg-forest-deep"
      >
        Sign in
      </button>

      {notice && (
        <p role="status" className="flex gap-2.5 rounded-xl border border-honey/60 bg-honey/15 px-4 py-3 text-[13px] leading-normal text-ink">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
          {notice}
        </p>
      )}

      <div className="flex gap-2.5 rounded-xl bg-surface px-4 py-3.5 text-[13px] leading-normal text-ink-soft">
        <ShieldCheck className="mt-px h-4 w-4 shrink-0 text-forest" strokeWidth={2} aria-hidden />
        <span>
          This page is for Chuan Hong Seng staff. Customers and sales agents sign in on the{" "}
          <a href={storeUrl} className="font-semibold text-forest hover:underline">
            main website
          </a>
          .
        </span>
      </div>
    </form>
  );
}
