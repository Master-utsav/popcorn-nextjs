"use client";

import { motion } from "motion/react";
import { CalendarDays, Mail, ShieldCheck, Trash2, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { ROUTES } from "@/constants/routes";
import { formatDate } from "@/lib/utils";
import { toast, useAuthStore } from "@/store";
import { USER_CONSTRAINTS, type ApiError, type UserUpdateDTO } from "@/types";

export function ProfileView() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const deleteAccount = useAuthStore((s) => s.deleteAccount);
  const isLoading = useAuthStore((s) => s.isLoading);

  const [form, setForm] = useState({
    userName: user?.userName ?? "",
    email: user?.email ?? "",
    password: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  if (!user) return null;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!user) return;
    setError(null);

    const payload: UserUpdateDTO = {};
    if (form.userName.trim() && form.userName.trim() !== user.userName)
      payload.userName = form.userName.trim();
    if (form.email.trim() && form.email.trim() !== user.email) payload.email = form.email.trim();
    if (form.password) {
      if (form.password.length < USER_CONSTRAINTS.password.minLength) {
        setError(`Password must be at least ${USER_CONSTRAINTS.password.minLength} characters.`);
        return;
      }
      payload.password = form.password;
    }
    if (!Object.keys(payload).length) {
      toast.info("Nothing to update.");
      return;
    }

    try {
      const message = await updateProfile(payload);
      setForm((f) => ({ ...f, password: "" }));
      toast.success(message || "Profile updated");
    } catch (err) {
      setError((err as ApiError).message);
    }
  }

  async function handleDelete() {
    setDeleting(true);
    try {
      const message = await deleteAccount();
      toast.success(message || "Account deleted");
      router.replace(ROUTES.home);
    } catch (err) {
      toast.error((err as ApiError).message);
    } finally {
      setDeleting(false);
      setConfirmDelete(false);
    }
  }

  const details = [
    { icon: UserRound, label: "Username", value: user.userName },
    { icon: Mail, label: "Email", value: user.email },
    { icon: ShieldCheck, label: "Role", value: user.role },
    { icon: CalendarDays, label: "Member since", value: formatDate(user.createdAt) },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 pt-28 md:px-8">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 border-b border-border pb-4 text-4xl font-bold"
      >
        Account
      </motion.h1>

      <div className="grid gap-8 md:grid-cols-[260px_1fr]">
        <motion.aside
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col items-center gap-4 rounded-lg bg-surface p-6 text-center"
        >
          <span className="grid size-24 place-items-center rounded-md bg-brand text-5xl font-black uppercase shadow-glow">
            {user.userName[0]}
          </span>
          <div>
            <p className="text-xl font-semibold">{user.userName}</p>
            <p className="text-sm text-muted">{user.email}</p>
          </div>
          <dl className="w-full space-y-3 pt-4 text-left text-sm">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3">
                <Icon className="size-4 text-subtle" />
                <dt className="text-subtle">{label}</dt>
                <dd className="ml-auto truncate">{value}</dd>
              </div>
            ))}
          </dl>
        </motion.aside>

        <motion.section
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <form onSubmit={handleSubmit} className="space-y-4 rounded-lg bg-surface p-6">
            <h2 className="text-xl font-semibold">Edit profile</h2>
            {error && <p className="rounded bg-[#e87c03] px-4 py-3 text-sm">{error}</p>}
            <Input
              label="Username"
              value={form.userName}
              onChange={(e) => setForm({ ...form, userName: e.target.value })}
            />
            <Input
              label="Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <Input
              label="New password (leave blank to keep)"
              type="password"
              autoComplete="new-password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <div className="flex justify-end">
              <Button type="submit" isLoading={isLoading}>
                Save changes
              </Button>
            </div>
          </form>

          <div className="rounded-lg border border-brand/40 bg-brand/5 p-6">
            <h2 className="text-xl font-semibold text-brand">Danger zone</h2>
            <p className="mt-1 mb-4 text-sm text-muted">
              Deleting your account is permanent and cannot be undone.
            </p>
            <Button variant="danger" onClick={() => setConfirmDelete(true)}>
              <Trash2 className="size-4" /> Delete account
            </Button>
          </div>
        </motion.section>
      </div>

      <Modal
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        className="max-w-md"
        ariaLabel="Confirm account deletion"
      >
        <div className="space-y-4 p-8">
          <h2 className="text-2xl font-bold">Delete your account?</h2>
          <p className="text-muted">
            This will permanently remove <strong className="text-white">{user.userName}</strong> and
            sign you out.
          </p>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" onClick={() => setConfirmDelete(false)}>
              Cancel
            </Button>
            <Button onClick={handleDelete} isLoading={deleting}>
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
