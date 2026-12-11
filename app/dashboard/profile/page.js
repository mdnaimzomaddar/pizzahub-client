"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api-client";
import { uploadImage } from "@/lib/imgbb";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    apiFetch("/api/profile")
      .then((data) => {
        setProfile(data);
        setName(data.name || "");
        setBusinessName(data.businessName || "");
      })
      .catch((error) => toast.error(error.message));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      let image = profile.image;
      if (file) image = await uploadImage(file);

      await apiFetch("/api/profile", {
        method: "PUT",
        body: JSON.stringify({ name, image, businessName }),
      });

      toast.success("Profile updated successfully");
      // Navbar এর নাম/ছবি নতুন করে আনতে পুরো পেজ রিলোড
      window.location.reload();
    } catch (error) {
      toast.error(error.message);
      setSaving(false);
    }
  }

  if (!profile) return <p className="animate-pulse text-gray-500">Loading profile...</p>;

  return (
    <Card className="mx-auto max-w-xl">
      <CardHeader>
        <CardTitle className="text-2xl text-red-700">Profile Settings</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-6 flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={profile.image || undefined} alt={profile.name} />
            <AvatarFallback className="text-xl">{profile.name?.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{profile.name}</p>
            <p className="text-sm capitalize text-gray-500">{profile.role}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" required value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email (cannot be changed)</Label>
            <Input id="email" value={profile.email} disabled />
          </div>

          {profile.role === "vendor" && (
            <div className="space-y-2">
              <Label htmlFor="businessName">Restaurant / Business Name</Label>
              <Input
                id="businessName"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="image">Profile Image (optional)</Label>
            <Input
              id="image"
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files[0] || null)}
            />
          </div>

          <Button type="submit" disabled={saving} className="w-full bg-red-600 hover:bg-red-700">
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}