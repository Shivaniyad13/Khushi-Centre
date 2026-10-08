import { promises as fs } from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import type { GalleryData, GalleryImage } from "@/types/gallery";

const JSON_FILE = path.join(process.cwd(), "data", "gallery.json");

export const runtime = "nodejs";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const file = form.get("file") as File | null;
    const caption = (form.get("caption") as string) || "";

    if (!file) {
      return NextResponse.json({ error: "No file" }, { status: 400 });
    }

    const bytes = Buffer.from(await file.arrayBuffer());

    // Upload to Cloudinary
    const uploaded = await new Promise<{
      secure_url: string;
      public_id: string;
    }>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          { folder: "khushi-centre/gallery", resource_type: "image" },
          (err, result) => {
            if (err || !result) return reject(err || new Error("Upload failed"));
            resolve(result as { secure_url: string; public_id: string });
          }
        )
        .end(bytes);
    });

    // Read existing JSON (create if missing)
    let data: GalleryData = { images: [] };
    try {
      data = JSON.parse(await fs.readFile(JSON_FILE, "utf8")) as GalleryData;
    } catch {
      // file doesn't exist yet
    }

    const newImage: GalleryImage = {
      id: uploaded.public_id,
      url: uploaded.secure_url,
      caption,
    };

    data.images.unshift(newImage);

    await fs.mkdir(path.dirname(JSON_FILE), { recursive: true });
    await fs.writeFile(JSON_FILE, JSON.stringify(data, null, 2));

    return NextResponse.json({ ok: true, image: newImage });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    console.error("Upload error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { id } = (await req.json()) as { id: string };

    const data = JSON.parse(await fs.readFile(JSON_FILE, "utf8")) as GalleryData;
    const target = data.images.find((i) => i.id === id);

    if (target && target.id) {
      // Delete from Cloudinary (public_id stored in `id`)
      await cloudinary.uploader.destroy(target.id).catch(() => { });
    }

    data.images = data.images.filter((i) => i.id !== id);
    await fs.writeFile(JSON_FILE, JSON.stringify(data, null, 2));

    return NextResponse.json({ ok: true });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}