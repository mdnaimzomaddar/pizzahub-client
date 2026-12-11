"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api-client";
import { uploadImage } from "@/lib/imgbb";
import { categories } from "@/components/MenuFilters";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function AddMenuItemPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState("");
  const [files, setFiles] = useState([]);
  const [form, setForm] = useState({
    itemName: "",
    description: "",
    price: "",
    location: "",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!category) return toast.error("Please select a category");
    if (files.length === 0) return toast.error("Please upload at least one image");

    setLoading(true);
    try {
      // ১. ছবিগুলো ImgBB তে আপলোড
      const images = await Promise.all(files.map((f) => uploadImage(f)));

      // ২. Server এ item সেভ
      await apiFetch("/api/vendor/items", {
        method: "POST",
        body: JSON.stringify({ ...form, category, images }),
      });

      toast.success("Item submitted! Waiting for admin approval.");
      router.push("/dashboard/vendor/items");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="mx-auto max-w-2xl">
      <CardHeader>
        <CardTitle className="text-2xl text-red-700">Add Menu Item</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="itemName">Item Name</Label>
            <Input id="itemName" name="itemName" required value={form.itemName} onChange={handleChange} />
          </div>

          <div className="space-y-2">
            <Label>Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" required rows={4} value={form.description} onChange={handleChange} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="price">Price ($)</Label>
              <Input id="price" type="number" step="0.01" min="0" name="price" required value={form.price} onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location (Area / City)</Label>
              <Input id="location" name="location" required value={form.location} onChange={handleChange} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="images">Item Images (you can select multiple)</Label>
            <Input
              id="images"
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => setFiles(Array.from(e.target.files))}
            />
            <p className="text-xs text-gray-500">{files.length} image(s) selected</p>
          </div>

          <Button type="submit" disabled={loading} className="w-full bg-red-600 hover:bg-red-700">
            {loading ? "Uploading & saving..." : "Submit Item"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}