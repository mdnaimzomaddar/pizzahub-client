"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/lib/imgbb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FcGoogle } from "react-icons/fc";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function RegisterPage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    if (!isPending && session?.user) router.replace("/dashboard");
  }, [isPending, session, router]);
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState("customer");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [profileImage, setProfileImage] = useState(null);
  const [passwordError, setPasswordError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validatePassword(password) {
    if (password.length < 6) return "Password must be at least 6 characters";
    if (!/[A-Z]/.test(password)) return "Password must have one uppercase letter";
    if (!/[a-z]/.test(password)) return "Password must have one lowercase letter";
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const pwError = validatePassword(form.password);
    if (pwError) {
      setPasswordError(pwError);
      return toast.error(pwError);
    }

    setLoading(true);
    setPasswordError("");
    try {
      // Optional profile image: upload to ImgBB first, pass the URL to sign-up
      let image = "";
      if (profileImage) image = await uploadImage(profileImage);

      const { error } = await authClient.signUp.email({
        name: form.name,
        email: form.email,
        password: form.password,
        image,
        role,
      });
      setLoading(false);

      if (error) {
        return toast.error(error.message || "Sign up failed");
      }

      toast.success("Account created successfully!");
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setLoading(false);
      toast.error(err?.message || "Sign up failed");
    }
  }

    async function handleGoogle() {
    await authClient.signIn.social({ provider: "google", callbackURL: "/dashboard" });
  }

  return (
    <main className="bg-orange-50 px-4 py-12 dark:bg-gray-950">
      <Card className="mx-auto max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-red-700">Create your account</CardTitle>
          <CardDescription>Join PizzaHub today 🍕</CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" name="name" required value={form.name} onChange={handleChange} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" name="email" required value={form.email} onChange={handleChange} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                name="password"
                required
                value={form.password}
                onChange={(e) => {
                  handleChange(e);
                  if (passwordError) setPasswordError("");
                }}
              />
              <p className="text-xs text-gray-500">
                Min 6 characters, with one uppercase and one lowercase letter.
              </p>
              {passwordError && <p className="text-xs font-medium text-red-600">{passwordError}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="profileImage">Profile Image (optional)</Label>
              <Input
                id="profileImage"
                type="file"
                accept="image/*"
                onChange={(e) => setProfileImage(e.target.files[0] || null)}
              />
              {profileImage && <p className="text-xs text-gray-500">{profileImage.name} selected</p>}
            </div>

            <div className="space-y-2">
              <Label>Account Role</Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="customer">Customer</SelectItem>
                  <SelectItem value="vendor">Vendor (Restaurant Owner)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button type="submit" disabled={loading} className="w-full bg-red-600 hover:bg-red-700">
              {loading ? "Creating account..." : "Sign Up"}
            </Button>
          </form>
          
          <div className="my-4 flex items-center gap-3">
            <Separator className="flex-1" />
            <span className="text-xs text-gray-500">OR</span>
            <Separator className="flex-1" />
          </div>

          <Button type="button" variant="outline" onClick={handleGoogle} className="w-full">
            <FcGoogle className="mr-2 text-xl" />
            Continue with Google
          </Button>

          <p className="mt-4 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-red-600 hover:underline">
              Sign In
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}