"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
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

export default function EditItemPage() {
  const { id } = useParams();
  const router = useRouter();
  const [item, setItem] = useState(null);
  const [category, setCategory] = useState("");
  const [files, setFiles] = useState([]);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ itemName: "", description: "", price: "", location: "" });

  useEffect(() => {
    apiFetch(`/api/vendor/items/${id}`)
      .then((data) => {
        setItem(data);
        setCategory(data.category);
        setForm({
          itemName: data.itemName,
          description: data.description,
          price: data.price,
          location: data.location,
        });
      })
      .catch((error) => {
        toast.error(error.message);
        router.push("/dashboard/vendor/items");
      });
  }, [id, router]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    try {
      let images = item.images;
      if (files.length > 0) {
        images = await Promise.all(files.map((f) => uploadImage(f)));
      }

      const res = await apiFetch(`/api/vendor/items/${id}`, {
        method: "PUT",
        body: JSON.stringify({ ...form, category, images }),
      });

      toast.success(res.message);
      router.push("/dashboard/vendor/items");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  }

  if (!item) return <p className="animate-pulse text-gray-500">Loading item...</p>;

  return (
    <Card className="mx-auto max-w-2xl">
      <CardHeader>
        <CardTitle className="text-2xl text-red-700">Update Menu Item</CardTitle>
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
                <SelectValue />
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
              <Label htmlFor="location">Location</Label>
              <Input id="location" name="location" required value={form.location} onChange={handleChange} />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Current Images</Label>
            <div className="flex gap-2 overflow-x-auto">
              {item.images.map((img) => (
                <img key={img} src={img} alt="" className="h-16 w-20 rounded object-cover" />
              ))}
            </div>
            <Label htmlFor="images">Replace Images (optional)</Label>
            <Input
              id="images"
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => setFiles(Array.from(e.target.files))}
            />
            <p className="text-xs text-gray-500">Leave empty to keep the current images.</p>
          </div>

          <p className="rounded-md bg-orange-100 p-3 text-sm text-orange-800">
            After updating, the item goes back to Pending and needs admin approval again.
          </p>

          <Button type="submit" disabled={saving} className="w-full bg-red-600 hover:bg-red-700">
            {saving ? "Saving..." : "Update Item"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}