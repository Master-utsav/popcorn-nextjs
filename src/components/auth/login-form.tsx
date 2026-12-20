"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ROUTES } from "@/constants/routes";
import { toast, useAuthStore } from "@/store";
import type { ApiError, UserLoginDTO } from "@/types";

export function LoginForm() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);
  const isLoading = useAuthStore((s) => s.isLoading);

  const [form, setForm] = useState<UserLoginDTO>({ userNameOrEmail: "", password: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof UserLoginDTO | "form", string>>>({});

  function validate(): boolean {
    const next: typeof errors = {};
    if (!form.userNameOrEmail.trim()) next.userNameOrEmail = "Please enter a username or email.";
    if (form.password.length < 4)
      next.password = "Your password must contain at least 4 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    try {
      const user = await login({ ...form, userNameOrEmail: form.userNameOrEmail.trim() });
      toast.success(`Welcome back, ${user.userName}!`);
      router.replace(ROUTES.browse);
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
      <h1 className="mb-6 text-3xl font-bold">Sign In</h1>

      {errors.form && (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="rounded bg-[#e87c03] px-4 py-3 text-sm"
        >
          {errors.form}
        </motion.p>
      )}

      <Input
        label="Username or email"
        autoComplete="username"
        value={form.userNameOrEmail}
        onChange={(e) => setForm({ ...form, userNameOrEmail: e.target.value })}
        error={errors.userNameOrEmail}
      />
      <Input
        label="Password"
        type="password"
        autoComplete="current-password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        error={errors.password}
      />

      <Button type="submit" size="lg" className="mt-4 w-full" isLoading={isLoading}>
        Sign In
      </Button>

      <p className="pt-6 text-muted">
        New to PopCorn?{" "}
        <Link href={ROUTES.signup} className="font-medium text-white hover:underline">
          Sign up now.
        </Link>
      </p>
    </motion.form>
  );
}
