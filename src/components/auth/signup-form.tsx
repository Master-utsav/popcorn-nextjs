"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ROUTES } from "@/constants/routes";
import { toast, useAuthStore } from "@/store";
import { USER_CONSTRAINTS, type ApiError, type SignupRequestDTO } from "@/types";

type FormState = SignupRequestDTO & { confirmPassword: string };
type Errors = Partial<Record<keyof FormState | "form", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SignupForm() {
  const router = useRouter();
  const signup = useAuthStore((s) => s.signup);
  const isLoading = useAuthStore((s) => s.isLoading);

  const [form, setForm] = useState<FormState>({
    userName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Errors>({});

  const update = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  function validate(): boolean {
    const next: Errors = {};
    const { userName, email, password } = USER_CONSTRAINTS;
    if (form.userName.trim().length < userName.minLength)
      next.userName = `Username must be at least ${userName.minLength} characters.`;
    else if (form.userName.length > userName.maxLength)
      next.userName = `Username must be at most ${userName.maxLength} characters.`;
    if (!EMAIL_RE.test(form.email)) next.email = "Please enter a valid email address.";
    else if (form.email.length > email.maxLength) next.email = "Email is too long.";
    if (form.password.length < password.minLength)
      next.password = `Password must be at least ${password.minLength} characters.`;
    if (form.confirmPassword !== form.password) next.confirmPassword = "Passwords do not match.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    try {
      const message = await signup({
        userName: form.userName.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      toast.success(message || "Account created! Please sign in.");
      router.push(ROUTES.login);
    } catch (err) {
      setErrors({ form: (err as ApiError).message });
    }
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      noValidate
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full space-y-4"
    >
      <h1 className="mb-6 text-3xl font-bold">Create Account</h1>

      {errors.form && <p className="rounded bg-[#e87c03] px-4 py-3 text-sm">{errors.form}</p>}

      <Input
        label="Username"
        autoComplete="username"
        value={form.userName}
        onChange={update("userName")}
        error={errors.userName}
      />
      <Input
        label="Email address"
        type="email"
        autoComplete="email"
        value={form.email}
        onChange={update("email")}
        error={errors.email}
      />
      <Input
        label="Password"
        type="password"
        autoComplete="new-password"
        value={form.password}
        onChange={update("password")}
        error={errors.password}
      />
      <Input
        label="Confirm password"
        type="password"
        autoComplete="new-password"
        value={form.confirmPassword}
        onChange={update("confirmPassword")}
        error={errors.confirmPassword}
      />

      <Button type="submit" size="lg" className="mt-4 w-full" isLoading={isLoading}>
        Sign Up
      </Button>

      <p className="pt-6 text-muted">
        Already have an account?{" "}
        <Link href={ROUTES.login} className="font-medium text-white hover:underline">
          Sign in.
        </Link>
      </p>
    </motion.form>
  );
}
