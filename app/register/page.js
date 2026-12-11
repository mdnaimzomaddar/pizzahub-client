"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "customer",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    // Password এর নিয়ম: কমপক্ষে ৬ অক্ষর, একটা বড় হাতের, একটা ছোট হাতের
    if (form.password.length < 6) {
      return toast.error("Password must be at least 6 characters");
    }
    if (!/[A-Z]/.test(form.password)) {
      return toast.error("Password must have one uppercase letter");
    }
    if (!/[a-z]/.test(form.password)) {
      return toast.error("Password must have one lowercase letter");
    }

    setLoading(true);
    const { error } = await authClient.signUp.email({
      name: form.name,
      email: form.email,
      password: form.password,
      role: form.role,
    });
    setLoading(false);

    if (error) {
      return toast.error(error.message || "Sign up failed");
    }

    toast.success("Account created successfully!");
    router.push("/");
    router.refresh();
  }

  const inputStyle =
    "h-10 w-full rounded-md border border-gray-300 bg-white px-3 text-sm outline-none focus:border-red-500";

  return (
    <main className="bg-orange-50 px-4 py-12">
      <div className="mx-auto max-w-md rounded-xl border bg-white p-6 shadow-sm">
        <h1 className="mb-1 text-2xl font-bold text-red-700">Create your account</h1>
        <p className="mb-6 text-sm text-gray-500">Join PizzaHub today 🍕</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Full Name</label>
            <input
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              className={inputStyle}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              className={inputStyle}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Password</label>
            <input
              type="password"
              name="password"
              required
              value={form.password}
              onChange={handleChange}
              className={inputStyle}
            />
            <p className="mt-1 text-xs text-gray-500">
              Min 6 characters, with one uppercase and one lowercase letter.
            </p>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Account Role</label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className={inputStyle}
            >
              <option value="customer">Customer</option>
              <option value="vendor">Vendor (Restaurant Owner)</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="h-10 w-full rounded-md bg-red-600 font-medium text-white hover:bg-red-700 disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-red-600 hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </main>
  );
}